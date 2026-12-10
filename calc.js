(function (global) {
  function checkPotentialDoubling(basePot, enhanceLevel, grantsPlus2At10) {
    const pot = Number(basePot) || 0;
    const lvl = Number(enhanceLevel) || 0;
    const bonusApplied = Boolean(grantsPlus2At10) && lvl >= 10 ? 2 : 0;
    const effectivePot = pot + bonusApplied;
    return {
      basePot: pot,
      bonusApplied,
      effectivePot,
      cleared: effectivePot > 15
    };
  }

  function calcEffectiveAtk({ role, level, atk, brk, regen }) {
    const numLevel = Number(level) || 65;
    const numAtk = Number(atk) || 0;
    const numBrk = Number(brk) || 0;
    const numRegen = Number(regen) || 0;
    const normalizedRole = String(role || "DPS").toLowerCase();

    if (normalizedRole === "break") {
      const breakScaled = +(0.42 * Math.max(0, Math.min(numBrk, 2.2 * numAtk) - numAtk / 2)).toFixed(1);
      return {
        effectiveAtk: numAtk + breakScaled,
        breakScaled,
        breakTriggered: breakScaled > 0,
        supportScaled: null,
        formulaUsed: "ATK + 0.42 * (BREAK - ATK/2), BREAK capped at 2.2 * ATK"
      };
    }

    if (["support", "heal", "regen", "supportatk", "regenscaler"].includes(normalizedRole)) {
      const supportScaled = +(7 * Math.min(numLevel, 60) + 0.3 * numAtk).toFixed(1);
      return {
        effectiveAtk: Math.max(numAtk, supportScaled),
        breakScaled: null,
        breakTriggered: false,
        supportScaled,
        formulaUsed: numAtk > supportScaled ? "ATK (above 7 * Level + 0.3 * ATK)" : "7 * Level (max 60) + 0.3 * ATK"
      };
    }

    return {
      effectiveAtk: numAtk,
      breakScaled: null,
      breakTriggered: false,
      supportScaled: null,
      formulaUsed: "ATK (DPS)"
    };
  }

  function getBaseLegendaryAmpByLevel(enhanceLevel) {
    const lvl = Number(enhanceLevel) || 0;
    if (lvl >= 15) return 20;
    if (lvl >= 10) return 15;
    if (lvl >= 5) return 12;
    return 10;
  }

  function calcHeldItemContribution(itemId, opts = {}) {
    const lvl = Number(opts.enhanceLevel ?? 15);
    const role = String(opts.role || "DPS").toLowerCase();
    const currentEp = Math.max(0, Number(opts.currentEp ?? 100));
    const targetHpPct = Math.max(0, Math.min(100, Number(opts.targetHpPct ?? 100)));
    const hpLost = Math.max(0, Number(opts.hpLost ?? 0));
    const defStat = Math.max(0, Number(opts.defStat ?? 0));
    const activeClones = Math.max(0, Math.min(3, Number(opts.activeClones ?? 3)));
    const critStacks = Math.max(0, Math.min(6, Number(opts.critStacks ?? 6)));
    const luckStacks = Math.max(0, Math.min(5, Number(opts.luckStacks ?? 5)));
    const aniimoLevel = Math.max(1, Number(opts.level ?? 65));
    const counterMarkActive = Boolean(opts.counterMarkActive ?? false);

    const res = {
      itemId,
      enhanceLevel: lvl,
      additiveAmpPct: 0,
      finalDmgPct: 0,
      critDmgBonusPct: 0,
      critRateBonusPct: 0,
      cdrPct: 0,
      breakPct: 0,
      drPhysPct: 0,
      drMagPct: 0,
      flatAtkBonus: 0,
      flatBreakBonus: 0,
      flatRegenBonus: 0,
      doublingCheck: null,
      notes: []
    };

    switch (itemId) {
      case "explosive-gloves": {
        const baseAmp = getBaseLegendaryAmpByLevel(lvl);
        const ratePer10 = lvl >= 10 ? 7.5 : 5;
        const epAmp = (currentEp / 10) * ratePer10;
        res.additiveAmpPct = baseAmp + epAmp;
        res.notes.push(`Base +${baseAmp}% + ${ratePer10}% per 10 EP (${currentEp} EP = +${epAmp.toFixed(1)}%).`);
        if (lvl >= 15) res.notes.push("+15 active: 10% chance for 0 EP skill cast.");
        break;
      }

      case "supreme-elixir": {
        if (role === "support" || role === "supportatk") {
          res.notes.push("Excluded: Supreme Elixir does not apply to Support Aniimo.");
          break;
        }
        let finalDmg = 50;
        if (lvl >= 10) {
          const hpBonus = Math.min(15, Math.floor(hpLost / 500));
          finalDmg += hpBonus;
          res.notes.push(`+10 HP-lost conversion: +${hpBonus}% Final DMG (${hpLost} HP lost).`);
        }
        if (lvl >= 15) {
          const defBonus = Math.min(15, Math.floor(defStat / 25));
          finalDmg += defBonus;
          res.notes.push(`+15 DEF conversion: +${defBonus}% Final DMG (${defStat} DEF).`);
        }
        res.finalDmgPct = finalDmg;
        res.notes.push("Max HP capped at 1.");
        break;
      }

      case "finisher-bell": {
        res.additiveAmpPct = getBaseLegendaryAmpByLevel(lvl);
        if (targetHpPct <= 30) {
          let finalDmg = 30;
          if (lvl >= 10) {
            const lostSince30 = Math.max(0, 30 - targetHpPct);
            const steps = Math.floor(lostSince30 / 5);
            const extra = Math.min(20, steps * 5);
            finalDmg += extra;
            res.notes.push(`+10 low-HP ramp: +${extra}% extra Final DMG.`);
          }
          res.finalDmgPct = finalDmg;
          if (lvl >= 15 && targetHpPct < 10) {
            res.critRateBonusPct = 100;
            res.notes.push("+15 <10% HP: Instant execute (non-Omega) or guaranteed Crit (Omega).");
          }
        } else {
          res.notes.push("Target above 30% HP: Finisher Final DMG inactive.");
        }
        break;
      }

      case "vanguards-whistle": {
        res.additiveAmpPct = getBaseLegendaryAmpByLevel(lvl);
        const threshold = lvl >= 10 ? 60 : 70;
        if (targetHpPct >= threshold) {
          if (lvl >= 15 && targetHpPct > 90) {
            res.finalDmgPct = 30;
            res.critRateBonusPct = 100;
            res.notes.push("+15 >90% HP: +30% Final DMG + Guaranteed Crit.");
          } else {
            res.finalDmgPct = 25;
            res.notes.push(`Target >= ${threshold}% HP: +25% Final DMG active.`);
          }
        } else {
          res.notes.push(`Target below ${threshold}% HP: Whistle Final DMG inactive.`);
        }
        break;
      }

      case "ferocious-fang": {
        const baseAmp = getBaseLegendaryAmpByLevel(lvl);
        res.flatAtkBonus = +(0.7 * aniimoLevel).toFixed(1);
        const potCheck = checkPotentialDoubling(opts.atkPot ?? 0, lvl, true);
        res.doublingCheck = potCheck;
        let t2Amp = 0;
        if (lvl >= 15) {
          t2Amp = potCheck.cleared ? 20 : 10;
        }
        res.additiveAmpPct = baseAmp + t2Amp;
        res.notes.push(
          `+0.7 ATK/lvl (+${res.flatAtkBonus} ATK). ATK Pot ${potCheck.basePot} + ${potCheck.bonusApplied} = ${potCheck.effectivePot} (${potCheck.cleared ? ">15 DOUBLED +20%" : "<=15 standard +10%"
          }).`
        );
        break;
      }

      case "heartseeker-pendant": {
        res.additiveAmpPct = getBaseLegendaryAmpByLevel(lvl);
        if (lvl >= 15) {
          res.critDmgBonusPct = critStacks * 5;
          res.notes.push(`+15 active: ${critStacks} crit stacks = +${res.critDmgBonusPct}% Crit DMG + Infinite Crit Pity.`);
        }
        if (lvl >= 10) {
          res.notes.push("+10 active: 100% chance for bonus 10-Might proc on crit.");
        } else {
          res.notes.push("Core: 50% chance for bonus 10-Might proc on crit.");
        }
        break;
      }

      case "floral-rainbow-feather": {
        let amp = getBaseLegendaryAmpByLevel(lvl);
        if (lvl >= 15) {
          amp += activeClones * 8;
          res.critRateBonusPct = activeClones * 8;
          res.notes.push(`+15 active (${activeClones} clones): +${activeClones * 8}% Amp & Crit Rate.`);
        }
        res.additiveAmpPct = amp;
        res.notes.push("Clones deal +30% additional damage.");
        if (lvl >= 10) res.notes.push("+10 active: +5 EP & +5 Ult per clone summon.");
        break;
      }

      case "spirited-feather": {
        res.flatRegenBonus = +(0.7 * aniimoLevel).toFixed(1);
        const potCheck = checkPotentialDoubling(opts.regenPot ?? 0, lvl, true);
        res.doublingCheck = potCheck;
        if (lvl >= 15) {
          res.cdrPct = potCheck.cleared ? 20 : 10;
        }
        res.notes.push(
          `+0.7 REGEN/lvl (+${res.flatRegenBonus}). REGEN Pot ${potCheck.basePot} + ${potCheck.bonusApplied} = ${potCheck.effectivePot} (${potCheck.cleared ? ">15 DOUBLED 20% CDR" : "<=15 standard 10% CDR"
          }).`
        );
        break;
      }

      case "gargantuan-horn": {
        res.flatBreakBonus = +(0.7 * aniimoLevel).toFixed(1);
        const potCheck = checkPotentialDoubling(opts.breakPot ?? 0, lvl, true);
        res.doublingCheck = potCheck;
        if (lvl >= 15) {
          res.breakPct = potCheck.cleared ? 20 : 10;
        }
        res.notes.push(
          `+0.7 BREAK/lvl (+${res.flatBreakBonus}). BREAK Pot ${potCheck.basePot} + ${potCheck.bonusApplied} = ${potCheck.effectivePot} (${potCheck.cleared ? ">15 DOUBLED +20% BREAK" : "<=15 standard +10% BREAK"
          }).`
        );
        break;
      }

      case "giant-tortoise-shell": {
        const pdefCheck = checkPotentialDoubling(opts.pdefPot ?? 0, lvl, true);
        const mdefCheck = checkPotentialDoubling(opts.mdefPot ?? 0, lvl, true);
        res.doublingCheck = {
          effectivePot: `${pdefCheck.effectivePot} P / ${mdefCheck.effectivePot} M`,
          cleared: pdefCheck.cleared && mdefCheck.cleared,
          pdefCleared: pdefCheck.cleared,
          mdefCleared: mdefCheck.cleared
        };
        if (lvl >= 15) {
          res.drPhysPct = 10 + (pdefCheck.cleared ? 5 : 0);
          res.drMagPct = 10 + (mdefCheck.cleared ? 5 : 0);
        }
        res.notes.push(
          `+0.7 P.DEF/M.DEF per lvl. Phys DR: ${res.drPhysPct}%, Mag DR: ${res.drMagPct}%.`
        );
        break;
      }

      case "auspicious-bell": {
        if (lvl >= 15) {
          res.critRateBonusPct = luckStacks * 2;
          res.notes.push(`+15 Luck (${luckStacks} stacks): +${res.critRateBonusPct}% Team Crit Rate + 10 EP on proc.`);
        }
        if (lvl >= 10) {
          res.notes.push("+10 active: 5-cast pity guarantees proc on 6th cast.");
        }
        break;
      }

      case "omenbone-flute": {
        res.additiveAmpPct = getBaseLegendaryAmpByLevel(lvl);
        const maxStacks = lvl >= 10 ? 5 : 3;
        const elemBoost = maxStacks * 10;
        const debuffBonus = lvl >= 15 ? 15 : 0; // conservative 10 target debuff stacks * 1.5%
        res.finalDmgPct = elemBoost + debuffBonus;
        res.notes.push(
          `${maxStacks} Elem stacks = +${elemBoost}% Elemental Boost${lvl >= 15 ? " + +15% debuff bonus (up to +30% at 20 stacks)." : "."
          }`
        );
        break;
      }

      case "breathbinder-sash": {
        const baseCrit = lvl >= 15 ? 10 : lvl >= 10 ? 5 : 3;
        const perStack = lvl >= 15 ? 33 : 15;
        const totalCrit = baseCrit + perStack * 3;
        if (lvl >= 15 && totalCrit > 100) {
          res.critRateBonusPct = 100;
          res.critDmgBonusPct = totalCrit - 100;
          res.notes.push(`+15 3x Momentum: +99% Crit Rate (overcap +${res.critDmgBonusPct}% converted to Crit DMG).`);
        } else {
          res.critRateBonusPct = totalCrit;
          res.notes.push(`3x Momentum active (3s): +${totalCrit}% Crit Rate.`);
        }
        break;
      }

      case "destinys-dice": {
        res.additiveAmpPct = getBaseLegendaryAmpByLevel(lvl);
        res.finalDmgPct = lvl >= 15 ? 22 : lvl >= 10 ? 15 : 10;
        res.notes.push(
          lvl >= 15
            ? "+15 pity + guaranteed 150% every 6th hit (~1.22x average roll)."
            : "70%-150% damage variance roll."
        );
        break;
      }

      case "fission-needles": {
        res.additiveAmpPct = getBaseLegendaryAmpByLevel(lvl);
        if (lvl >= 15 && currentEp >= 100) {
          res.notes.push("+15 at full EP: +30% Basic Attack Damage Amp + 50% 2x basic proc (+1 EP at +10).");
        } else {
          res.notes.push("50% chance on basic attacks for 2x damage (does not buff active skills).");
        }
        break;
      }

      case "riftbreaker-goggles": {
        res.breakPct = lvl >= 15 ? 30 : 10;
        if (role === "break" && lvl >= 15) {
          res.critRateBonusPct = 20;
          res.notes.push("+15 [BREAK] role: +20% Crit Rate + Break-state Final DMG boost.");
        } else {
          res.notes.push("Restores 30% BREAK on crit (or +30% BREAK DMG if bar full).");
        }
        break;
      }

      case "marching-flask": {
        const potCheck = checkPotentialDoubling(opts.regenPot ?? 0, lvl, true);
        res.doublingCheck = potCheck;
        if (lvl >= 15) {
          const procChance = potCheck.cleared ? 40 : 20;
          res.notes.push(
            `+15 active: ${procChance}% chance for +10 EP on HP recovery (REGEN Pot ${potCheck.basePot} + ${potCheck.bonusApplied} = ${potCheck.effectivePot}).`
          );
        } else {
          res.notes.push("Restores 1.4% HP per 10m moved.");
        }
        break;
      }

      case "echoing-grimoire": {
        const baseAmp = getBaseLegendaryAmpByLevel(lvl);
        const stackAmp = 25 + (lvl >= 10 ? 15 : 0);
        res.additiveAmpPct = baseAmp + stackAmp;
        if (lvl >= 15) res.critRateBonusPct = 10;
        res.notes.push(
          `5x same-skill stacks (+25%${lvl >= 10 ? " + 15% 3-cast bonus" : ""}) + ${baseAmp}% base = +${res.additiveAmpPct}% Additive Amp.`
        );
        break;
      }

      case "avenging-gear": {
        res.breakPct = counterMarkActive ? 30 : 0;
        res.notes.push("Counter Mark on taking damage: +30% next BREAK DMG" + (lvl >= 15 ? " + 50% chance for +10 EP." : "."));
        if (!counterMarkActive) res.notes.push("Counter Mark not active: no bonus.");
        break;
      }

      case "capacitous-battery": {
        res.additiveAmpPct = getBaseLegendaryAmpByLevel(lvl);
        res.notes.push("+30% Ultimate Damage" + (lvl >= 15 ? " + 10% Ult refund + 30% UP gain efficiency." : "."));
        break;
      }

      case "miraculous-fleece":
      case "rekindling-feather":
      case "heritage-amulet":
      case "seeds-of-spring": {
        res.notes.push("Utility / survival effect (0% direct hit multiplier; see Scanner for team/HP rules).");
        break;
      }

      case "lightning-needle": {
        if (lvl >= 15) res.drPhysPct = 10;
        res.notes.push("2% Max HP Lightning AoE pulse within 3m (scales with Max HP, not ATK).");
        break;
      }

      case "natures-breath": {
        res.drPhysPct = 25;
        res.drMagPct = 25;
        res.notes.push("Stationary 3s root: 25% Damage Reduction + skill-cast HP heal.");
        break;
      }

      default:
        res.notes.push("Custom/unrecognized item ID — using 0% modifier fallback.");
    }

    return res;
  }

  function calcCombatOutput(config = {}) {
    const level = Math.max(1, Number(config.level ?? 65));
    const role = String(config.role || "DPS");
    const baseAtk = Number(config.baseAtk ?? 900);
    const baseBreak = Number(config.baseBreak ?? 350);
    const baseRegen = Number(config.baseRegen ?? 680);
    const targetDef = Math.max(0, Number(config.targetDef ?? 200));
    const skillMight = Math.max(1, Number(config.skillMight ?? 60));
    const teamAmpPct = Number(config.teamAmpPct ?? 0);
    const traitSkillBoostPct = Number(config.traitSkillBoostPct ?? 0);
    const resShredPct = Number(config.resShredPct ?? 0);
    const rvParkActive = Boolean(config.rvParkActive ?? true);
    const hasStab = Boolean(config.hasStab ?? true);
    const elementMult = Number(config.elementMult ?? 1.0);
    const targetBroken = Boolean(config.targetBroken ?? false);
    const baseCritRatePct = Number(config.baseCritRatePct ?? 10);
    const baseCritDmgBonusPct = Number(config.baseCritDmgBonusPct ?? 0);

    const itemRes = config.itemId
      ? calcHeldItemContribution(config.itemId, {
        enhanceLevel: config.enhanceLevel ?? 15,
        role,
        level,
        atkPot: config.atkPot ?? 15,
        regenPot: config.regenPot ?? 15,
        breakPot: config.breakPot ?? 10,
        pdefPot: config.pdefPot ?? 12,
        mdefPot: config.mdefPot ?? 12,
        currentEp: config.currentEp ?? 100,
        targetHpPct: config.targetHpPct ?? 100,
        hpLost: config.hpLost ?? 7500,
        defStat: config.defStat ?? 375,
        activeClones: config.activeClones ?? 3,
        critStacks: config.critStacks ?? 6,
        luckStacks: config.luckStacks ?? 5,
        counterMarkActive: config.counterMarkActive ?? false
      })
      : calcHeldItemContribution("none", {});

    const effectiveBreak = (baseBreak + itemRes.flatBreakBonus) * (1 + itemRes.breakPct / 100);
    const effectiveRawAtk = baseAtk + itemRes.flatAtkBonus;
    const effectiveRegen = baseRegen + itemRes.flatRegenBonus;

    const atkCheck = calcEffectiveAtk({
      role,
      level,
      atk: effectiveRawAtk,
      brk: effectiveBreak,
      regen: effectiveRegen
    });

    const minFloor = atkCheck.effectiveAtk * 0.1;
    const afterDef = Math.max(minFloor, atkCheck.effectiveAtk - targetDef);
    const defFloorHit = atkCheck.effectiveAtk - targetDef < minFloor;

    const totalAdditivePct = teamAmpPct + itemRes.additiveAmpPct;
    const additiveBucket = 1 + totalAdditivePct / 100;
    const finalDmgBucket = 1 + itemRes.finalDmgPct / 100;
    const traitSkillBucket = 1 + traitSkillBoostPct / 100;
    const effectiveElemMult = Math.max(0.1, elementMult + resShredPct / 100);
    const rvParkMult = rvParkActive ? 1.07 : 1.0;
    const stabMult = hasStab ? 1.1 : 1.0;
    const breakMult = targetBroken ? 2.5 : 1.0;

    const rawCritMult = 1.5 + (baseCritDmgBonusPct + itemRes.critDmgBonusPct) / 100;
    const critMult = Math.min(3.0, rawCritMult);
    const critCapped = rawCritMult > 3.0;

    const effectiveCritRate = Math.max(
      0,
      Math.min(1, (baseCritRatePct + itemRes.critRateBonusPct) / 100)
    );

    const mightMult = skillMight / 100;
    const nonCritDamage =
      afterDef *
      mightMult *
      additiveBucket *
      finalDmgBucket *
      traitSkillBucket *
      rvParkMult *
      stabMult *
      effectiveElemMult *
      breakMult;

    const critDamage = nonCritDamage * critMult;
    const expectedDamage = nonCritDamage * (1 - effectiveCritRate) + critDamage * effectiveCritRate;
    const totalEffectiveMult =
      additiveBucket *
      finalDmgBucket *
      traitSkillBucket *
      rvParkMult *
      stabMult *
      effectiveElemMult *
      breakMult;

    return {
      atkCheck,
      afterDef,
      defFloorHit,
      itemRes,
      totalAdditivePct,
      additiveBucket,
      finalDmgBucket,
      traitSkillBucket,
      effectiveElemMult,
      rvParkMult,
      stabMult,
      elementMult,
      breakMult,
      rawCritMult,
      critMult,
      critCapped,
      effectiveCritRatePct: +(effectiveCritRate * 100).toFixed(1),
      totalEffectiveMult,
      nonCritDamage,
      critDamage,
      expectedDamage
    };
  }

  function rankAllItemsAt15(baseConfig = {}, itemsList = []) {
    const baseline = calcCombatOutput(
      Object.assign({}, baseConfig, { itemId: "", enhanceLevel: 15 })
    );
    const roleLower = String(baseConfig.role || "DPS").toLowerCase();

    return itemsList
      .map((item) => {
        const out = calcCombatOutput(
          Object.assign({}, baseConfig, { itemId: item.id, enhanceLevel: 15 })
        );
        const gainPct =
          baseline.expectedDamage > 0
            ? ((out.expectedDamage - baseline.expectedDamage) / baseline.expectedDamage) * 100
            : 0;

        let trapReason = "";
        if (item.id === "supreme-elixir" && (roleLower === "support" || roleLower === "supportatk")) {
          trapReason = "0% Trap: Supreme Elixir excludes Support Aniimo";
        } else if (out.critCapped) {
          trapReason = "Crit 300% Cap Hit (excess Crit DMG wasted)";
        }

        return {
          id: item.id,
          name: item.name,
          bucket: item.bucket,
          expectedDamage: out.expectedDamage,
          critDamage: out.critDamage,
          gainVsEmptyPct: gainPct,
          cdrPct: out.itemRes.cdrPct,
          breakPct: out.itemRes.breakPct,
          drPhysPct: out.itemRes.drPhysPct,
          doublingCleared: out.itemRes.doublingCheck ? out.itemRes.doublingCheck.cleared : null,
          trapReason
        };
      })
      .sort((a, b) => b.expectedDamage - a.expectedDamage);
  }

  function calcTenacityBudget({ probabilityPct, oneInN, plannedAttempts }) {
    let p = 0;
    if (oneInN && Number(oneInN) > 0) {
      p = 1 / Number(oneInN);
    } else if (probabilityPct !== undefined && probabilityPct !== null) {
      p = Math.max(0, Math.min(100, Number(probabilityPct))) / 100;
    }
    const attempts = Math.max(0, Math.floor(Number(plannedAttempts) || 0));

    if (p <= 0) {
      return {
        probabilityPct: 0,
        isZero: true,
        expectedAttempts: Infinity,
        attempts50Pct: Infinity,
        attempts90Pct: Infinity,
        attempts99Pct: Infinity,
        chanceAtPlannedPct: 0
      };
    }

    if (p >= 1) {
      return {
        probabilityPct: 100,
        isZero: false,
        expectedAttempts: 1,
        attempts50Pct: 1,
        attempts90Pct: 1,
        attempts99Pct: 1,
        chanceAtPlannedPct: attempts > 0 ? 100 : 0
      };
    }

    const logOneMinusP = Math.log(1 - p);
    return {
      probabilityPct: p * 100,
      isZero: false,
      expectedAttempts: Math.round(1 / p),
      attempts50Pct: Math.ceil(Math.log(0.5) / logOneMinusP),
      attempts90Pct: Math.ceil(Math.log(0.1) / logOneMinusP),
      attempts99Pct: Math.ceil(Math.log(0.01) / logOneMinusP),
      chanceAtPlannedPct: (1 - Math.pow(1 - p, attempts)) * 100
    };
  }

  function analyzeBuildSynergiesAndConflicts(config = {}, out = null) {
    const res = out || calcCombatOutput(config);
    const roleLower = String(config.role || "DPS").toLowerCase();
    const itemId = String(config.itemId || "");
    const lvl = Number(config.enhanceLevel ?? 15);
    const currentEp = Number(config.currentEp ?? 100);
    const targetHpPct = Number(config.targetHpPct ?? 100);
    const baseCritRatePct = Number(config.baseCritRatePct ?? 10);
    const rosterId = String(config.rosterId || "");

    const increases = [];
    const synergies = [];
    const conflicts = [];

    if (res.itemRes.flatAtkBonus > 0) increases.push(`+${res.itemRes.flatAtkBonus} Base ATK`);
    if (res.itemRes.flatBreakBonus > 0) increases.push(`+${res.itemRes.flatBreakBonus} Base BREAK`);
    if (res.itemRes.flatRegenBonus > 0) increases.push(`+${res.itemRes.flatRegenBonus} Base REGEN`);
    if (res.itemRes.additiveAmpPct > 0) increases.push(`+${res.itemRes.additiveAmpPct.toFixed(1)}% Additive Amp`);
    if (res.itemRes.finalDmgPct > 0) increases.push(`+${res.itemRes.finalDmgPct.toFixed(1)}% Final DMG`);
    if (res.itemRes.critRateBonusPct > 0) increases.push(`+${res.itemRes.critRateBonusPct}% Crit Rate`);
    if (res.itemRes.critDmgBonusPct > 0) increases.push(`+${res.itemRes.critDmgBonusPct}% Crit DMG`);
    if (res.itemRes.cdrPct > 0) increases.push(`${res.itemRes.cdrPct}% CDR`);
    if (res.itemRes.breakPct > 0) increases.push(`+${res.itemRes.breakPct}% BREAK`);
    if (res.itemRes.drPhysPct > 0) increases.push(`${res.itemRes.drPhysPct}% Phys / ${res.itemRes.drMagPct}% Mag DR`);

    // Hidden Synergies
    if (res.itemRes.doublingCheck && res.itemRes.doublingCheck.cleared) {
      synergies.push(
        `>15 Potential Doubling unlocked (${res.itemRes.doublingCheck.effectivePot}) — +15 Tier 2 bonus doubled.`
      );
    }
    if (roleLower === "break" && (itemId === "gargantuan-horn" || itemId === "riftbreaker-goggles")) {
      synergies.push(
        "Break-ATK Synergy: +BREAK% increases both gauge shred AND Effective ATK (until BREAK reaches 2.2 * ATK)."
      );
    }
    if (rosterId === "umbral-glynsera" && itemId === "omenbone-flute") {
      synergies.push(
        "Glynsera +15 Pact Synergy: Frost Tail Strike consumes 5 Ice stacks instead of 10, keeping high debuff stacks alive for Omenbone Flute."
      );
    }
    if (rosterId === "umbral-glynsera" && (itemId === "spirited-feather" || itemId === "marching-flask")) {
      synergies.push(
        "Off-Role Breakpoint: Glynsera's 15 REGEN hits 17 > 15 with +10 REGEN items, unlocking doubled 20% CDR or 40% EP-on-heal."
      );
    }
    if (rosterId === "umbral-thunderstorm-sherro" && itemId === "ferocious-fang") {
      synergies.push(
        "Off-Stat Breakpoint: Sherro's 15 ATK hits 17 > 15 with Fang +10, unlocking doubled +40% total Damage Amp."
      );
    }

    // Conflicts & Overcaps
    if (itemId === "supreme-elixir" && (roleLower === "support" || roleLower === "supportatk")) {
      conflicts.push("0% Conflict: Supreme Elixir explicitly excludes Support Aniimo (zero Final DMG gained).");
    }
    if (res.critCapped) {
      conflicts.push(
        `300% Crit Cap Conflict: Raw Crit Mult (${res.rawCritMult.toFixed(2)}x) exceeds 3.00x hard cap; excess Crit DMG is wasted.`
      );
    }
    const rawCritRate = baseCritRatePct + res.itemRes.critRateBonusPct;
    if (rawCritRate > 100 && itemId !== "breathbinder-sash") {
      conflicts.push(
        `Crit Rate Overcap (${rawCritRate}%): Without Breathbinder Sash (+15), Crit Rate past 100% is wasted.`
      );
    }
    if (itemId === "explosive-gloves" && currentEp < 50) {
      conflicts.push(
        `Low-EP Conflict (${currentEp} EP): Dumping EP drops Gloves scaling to +${((currentEp / 10) * (lvl >= 10 ? 7.5 : 5)).toFixed(1)}%.`
      );
    }
    if (itemId === "vanguards-whistle" && targetHpPct < (lvl >= 10 ? 60 : 70)) {
      conflicts.push(`HP Window Conflict: Target HP (${targetHpPct}%) is below Whistle threshold — 0% Final DMG active.`);
    }
    if (itemId === "finisher-bell" && targetHpPct > 30) {
      conflicts.push(`HP Window Conflict: Target HP (${targetHpPct}%) is above 30% — 0% Final DMG active.`);
    }
    if (itemId === "echoing-grimoire" && rosterId === "umbral-glynsera") {
      conflicts.push("Rotation Conflict: Casting Boomerang Blade/Ice Tornado before Frost Tail Strike resets Grimoire stacks.");
    }
    if (res.totalAdditivePct >= 90 && (itemId === "ferocious-fang" || itemId === "explosive-gloves" || itemId === "echoing-grimoire")) {
      conflicts.push(
        `Additive Saturation (${res.totalAdditivePct.toFixed(0)}% total): Heavy Additive Amp suffers diminishing returns vs Multiplicative Final DMG.`
      );
    }
    if (res.defFloorHit) {
      conflicts.push("90% DEF Mitigation Cap Hit: Target DEF exceeds 90% of Effective ATK — clamped to 10% damage floor.");
    }
    if (itemId === "natures-breath" && (rosterId === "umbral-thunderstorm-sherro" || rosterId === "umbral-glynsera")) {
      conflicts.push("Mobility Conflict: Nature's Breath requires standing still 3s to root — dashes/rolls break the 25% DR buff.");
    }
    if (itemId === "rekindling-feather") {
      synergies.push("Chaos Egg Heist Insurance: Prevents backpack/gear loss on faint after your first 3 protected runs.");
    }

    return { increases, synergies, conflicts };
  }

  function analyzeTeamSetup(teamConfig = {}, unitsList = [], itemsList = [], mode = "overworld", ehOptions = {}) {
    const isEggHeist = mode === "egg-heist";
    const partnerRules = (global.ANIIMO_DB && global.ANIIMO_DB.eggHeistPartnerRules) || {};
    const slots = Array.isArray(teamConfig.slots) ? teamConfig.slots : [];
    const activeSlot = isEggHeist ? 0 : Math.max(0, Math.min(3, Number(teamConfig.activeSlot ?? 0)));
    const unitMap = new Map(unitsList.map((u) => [u.id, u]));
    const itemMap = new Map(itemsList.map((i) => [i.id, i]));

    let totalTeamAmpPct = 0;
    const elemBoosts = {};
    const resShred = {};
    let teamCritRatePct = 0;
    let teamCritDmgPct = 0;
    let critResShredPct = 0;
    let basicAtkDmgPct = 0;
    let breakEffPct = 0;
    let epRecoveryPct = 0;
    let sleepVulnPct = 0;
    let movementCount = 0;
    const allTags = new Set();
    const slotSummaries = [];
    const synergies = [];
    const conflicts = [];

    slots.forEach((slot, idx) => {
      const unit = unitMap.get(slot.unitId);
      const item = itemMap.get(slot.itemId);
      const isActive = idx === activeSlot;
      const slotWarnings = [];
      let coreSkill = "";
      let coreEffect = "";
      let blockedUlt = "";

      if (unit) {
        const roleLower = String(unit.role || "DPS").toLowerCase();

        if (!isEggHeist || idx === 0) {
          (unit.tags || []).forEach((t) => allTags.add(t));
          const b = unit.teamBuffs || {};
          if (b.teamAmpPct) totalTeamAmpPct += b.teamAmpPct;
          if (b.elemBoostElement && b.elemBoostPct) {
            elemBoosts[b.elemBoostElement] = (elemBoosts[b.elemBoostElement] || 0) + b.elemBoostPct;
          }
          if (b.resShredElement && b.resShredPct) {
            resShred[b.resShredElement] = (resShred[b.resShredElement] || 0) + b.resShredPct;
          }
          if (b.critRatePct) teamCritRatePct += b.critRatePct;
          if (b.critDmgPct) teamCritDmgPct += b.critDmgPct;
          if (b.critResShredPct) critResShredPct += b.critResShredPct;
          if (b.basicAtkDmgPct) basicAtkDmgPct += b.basicAtkDmgPct;
          if (b.breakEffPct) breakEffPct += b.breakEffPct;
          if (b.epRecoveryPct) epRecoveryPct += b.epRecoveryPct;
          if (b.sleepVulnPct) sleepVulnPct += b.sleepVulnPct;
          if (b.movementBuff) movementCount += 1;
        } else {
          const pRule = partnerRules[unit.id] || {
            coreSkill: "Selfish Carry / Breaker Core",
            coreEffect: "No off-field party assist — cannot pilot sub-skills or Ultimates from Slots 2-4.",
            partnerBuffs: {},
            blockedUlt: "Sub-skills & Ultimates disabled in Partner Slots 2-4!",
            isPartnerFit: false,
            isHealer: false
          };
          coreSkill = pRule.coreSkill;
          coreEffect = pRule.coreEffect;
          blockedUlt = pRule.blockedUlt || "";

          const pb = pRule.partnerBuffs || {};
          if (pb.teamAmpPct) totalTeamAmpPct += pb.teamAmpPct;
          if (pb.elemBoostElement && pb.elemBoostPct) {
            elemBoosts[pb.elemBoostElement] = (elemBoosts[pb.elemBoostElement] || 0) + pb.elemBoostPct;
          }
          if (pb.resShredElement && pb.resShredPct) {
            resShred[pb.resShredElement] = (resShred[pb.resShredElement] || 0) + pb.resShredPct;
          }
          if (pb.critRatePct) teamCritRatePct += pb.critRatePct;
          if (pb.critDmgPct) teamCritDmgPct += pb.critDmgPct;
          if (pb.critResShredPct) critResShredPct += pb.critResShredPct;
          if (pb.basicAtkDmgPct) basicAtkDmgPct += pb.basicAtkDmgPct;
          if (pb.breakEffPct) breakEffPct += pb.breakEffPct;
          if (pb.epRecoveryPct) epRecoveryPct += pb.epRecoveryPct;
          if (pb.sleepVulnPct) sleepVulnPct += pb.sleepVulnPct;
          if (pb.movementBuff) movementCount += 1;

          ["OffFieldCleanse", "PuddleAbsorber", "BasicBuffer", "SkillEcho05s"].forEach((keepTag) => {
            if ((unit.tags || []).includes(keepTag)) allTags.add(keepTag);
          });

          if (!pRule.isPartnerFit) {
            const msg = `${unit.name} (Assist Slot ${idx + 1}): Selfish carry/breaker cannot be piloted or cast Ultimates from Slots 2-4 — swap for a Core-Skill Partner.`;
            slotWarnings.push(msg);
            conflicts.push(msg);
          }
        }

        if (item) {
          if (!isEggHeist) {
            if (item.id === "auspicious-bell") {
              teamCritRatePct += 10;
            }
            if (item.id === "supreme-elixir" && (roleLower === "support" || roleLower === "supportatk")) {
              const msg = `${unit.name}: Supreme Elixir excludes Support Aniimo (0% Final DMG).`;
              slotWarnings.push(msg);
              conflicts.push(msg);
            }
            if (!isActive && (item.id === "spirited-feather" || item.id === "marching-flask")) {
              const msg = `${unit.name} is benched with ${item.name}: only the Active On-Field Aniimo's REGEN generates party EP.`;
              slotWarnings.push(msg);
              conflicts.push(msg);
            }
          } else if (idx === 0) {
            if (item.id === "auspicious-bell") {
              teamCritRatePct += 10;
            }
            if (item.id === "supreme-elixir") {
              const msg = `Chaos Wipe Liability (Slot 1 ${unit.name}): Supreme Elixir forces 1 Max HP — fainting forfeits your BINI #9 Amplifier, Protective Unit, Chips & Backpack!`;
              slotWarnings.push(msg);
              conflicts.push(msg);
            }
            if (item.id === "rekindling-feather") {
              synergies.push(
                `Chaos Extraction Insurance (${unit.name}): Auto-revive protects your BINI #9 Amplifier, Protective Unit, Chips & Backpack past beginner protection.`
              );
            }
            if ((roleLower === "break" && unit.id !== "hexxin") || item.id === "gargantuan-horn") {
              const msg = `Egg Heist Break-Resistance Trap (${unit.name}): Sanctum mobs have heavily inflated Break thresholds to offset Attack Amplifiers — pure Break investment underperforms vs DPS/CC carries.`;
              slotWarnings.push(msg);
              conflicts.push(msg);
            }
            if (
              (unit.tags || []).includes("BasicTagOverride") ||
              (unit.tags || []).includes("CloneUser") ||
              item.id === "capacitous-battery"
            ) {
              synergies.push(
                `BINI #9 Amplifier Durability Saver (${unit.name}): Basic Attacks, Clones & Ultimates drain 0 Amplifier durability (only active skill spam depletes your 100/120 bar).`
              );
            }
            if (item.id === "ferocious-fang" && (roleLower === "support" || roleLower === "regenscaler")) {
              const msg = `${unit.name}: Lv.60 Heist disables flat ATK.`;
              slotWarnings.push(msg);
              conflicts.push(msg);
            }
          } else {
            const pRule = partnerRules[unit.id] || {};
            if (item.id === "spirited-feather") {
              const shortSkill = (pRule.coreSkill || "Core Skill").split(" (")[0];
              synergies.push(
                `Partner 20% CDR (${unit.name}): Spirited Feather +15 cuts ${shortSkill} cooldown by 20% (REGEN > 15) for faster Sanctum assists.`
              );
            } else if (item.id === "miraculous-fleece" && pRule.isHealer) {
              synergies.push(
                `Partner Overheal Triage (${unit.name}): Miraculous Fleece redistributes excess Core-Skill healing to low-HP teammates.`
              );
            } else if (item.id === "auspicious-bell") {
              const msg = `${unit.name} (Assist Slot ${idx + 1}): Auspicious Bell Trap — 15s-30s Core Skill CD takes 90s-180s per 6-cast pity, so 20s Team Luck stacks expire before stacking! Use Spirited Feather (20% CDR).`;
              slotWarnings.push(msg);
              conflicts.push(msg);
            } else if (
              [
                "supreme-elixir",
                "ferocious-fang",
                "explosive-gloves",
                "fission-needles",
                "vanguards-whistle",
                "finisher-bell",
                "heartseeker-pendant",
                "omenbone-flute",
                "breathbinder-sash",
                "echoing-grimoire",
                "gargantuan-horn",
                "avenging-gear",
                "natures-breath"
              ].includes(item.id)
            ) {
              const msg = `${unit.name} (Assist Slot ${idx + 1}): ${item.name} is wasted on an off-field 1-button Core-Skill Partner — equip Spirited Feather or Miraculous Fleece.`;
              slotWarnings.push(msg);
              conflicts.push(msg);
            }
          }
        }
      }

      slotSummaries.push({
        slotIndex: idx,
        isActive,
        unit,
        item,
        coreSkill,
        coreEffect,
        blockedUlt,
        warnings: slotWarnings
      });
    });

    // 3-Movement Resonance (+30% Movement buff scaling)
    if (movementCount >= 3) {
      teamCritDmgPct = +(teamCritDmgPct * 1.3).toFixed(1);
      synergies.push(
        `3-Movement Resonance (${movementCount} active): All Movement buffs (March/Waltz/Cornet) boosted by +30% (Crit DMG scaled to +${teamCritDmgPct}%).`
      );
    }

    // Crit DMG 300% Hard Cap Check (Base 150% + teamCritDmgPct + max item Crit DMG)
    const hasHeartseeker = slots.some((s) => s.itemId === "heartseeker-pendant");
    const hasBreathbinder = slots.some((s) => s.itemId === "breathbinder-sash");
    const peakCritDmgMult = +(1.5 + (teamCritDmgPct + (hasHeartseeker ? 30 : 0) + (hasBreathbinder ? 30 : 0)) / 100).toFixed(2);
    const critDmgCapped = peakCritDmgMult > 3.0;
    if (critDmgCapped) {
      conflicts.push(
        `300% Crit DMG Hard Cap Exceeded: Team + Item Crit DMG reaches ${Math.round(peakCritDmgMult * 100)}% (> 300% cap) — swap extra Crit DMG for Elemental or Final DMG.`
      );
    }

    // Crit Rate Overcap Check
    if (teamCritRatePct > 100 && !hasBreathbinder) {
      conflicts.push(
        `Team Crit Rate >100% (+${teamCritRatePct}%): Overcapped without Breathbinder Sash (+15 converts excess Crit Rate into Crit DMG).`
      );
    }

    // Cross-Unit Synergies & Terrain/Kit Conflicts
    if (allTags.has("PuddleKeeperPact") && allTags.has("PuddleAbsorber")) {
      synergies.push("Infinite Puddle Loop: Sherro +15 Pact prevents consuming puddles while Erlath (+10 EP) or Piopiota (doubled Surge heal) absorbs puddles safely.");
    }
    if (allTags.has("Ice") && (allTags.has("PuddleMaker") || allTags.has("Water"))) {
      conflicts.push(
        "Water Terrain vs Ice Setup Warning: Water puddles/terrain continuously apply Water Debuff, which can interfere with Glynsera's Ice stacks—keep Glynsera on dry ground."
      );
    }
    if (allTags.has("BasicTagOverride") && (allTags.has("BasicBuffer") || slots.some((s) => s.itemId === "fission-needles"))) {
      synergies.push(
        "Basic-Attack Tag Hijack: Gachapus/Jaguaraun active skills count as Basic Attack Damage and inherit Fission Needles + Luminelle/Fragrancier Basic buffs."
      );
    }
    if (allTags.has("ThunderField") && allTags.has("MultiHitLightning")) {
      synergies.push(
        "0.2s Thunder Field Overload: Dazmand's 12-hit Lightning Storm triggers Fenmane's Thunder Field every 0.2s (+2 Thunderbond w/ Pact) and feeds 8s Thunder Imprint."
      );
    }
    if (allTags.has("CoralSpike") && allTags.has("EarthPulse")) {
      synergies.push(
        "Earth Pulse EP Battery: Minespine's 1s Seismic Wave triggers Coraliz's Coral Spike Growth for bonus hits + up to 36 EP."
      );
    }
    if (allTags.has("FireRemoverWithoutPact") && allTags.has("DebuffStacker")) {
      synergies.push(
        "Fire Stack Preservation (Needs Magmarex +15 Pact): With Pact, Magmarex keeps Infergon/Flamerion's 12 Fire stacks intact for +24% Burning Sun & Overflowing Orbs."
      );
    }
    if (allTags.has("CloneCancelRisk")) {
      conflicts.push(
        "Stellarys Clone-Cancel Warning: Casting active skills too rapidly deletes Stellarys' active Shadow clones before they attack."
      );
    }
    if (allTags.has("CloneUser") && slots.some((s) => s.itemId === "floral-rainbow-feather")) {
      synergies.push(
        "Clone Summon Loop: Floral Rainbow Feather +15 grants +5 EP & +5 Ult per clone summon + +24% Amp/Crit at 3 clones."
      );
    }
    if (allTags.has("AntiHeal") && allTags.has("ShieldBreaker")) {
      synergies.push(
        "Anti-Heal + 5x Shield-Break Lock: Cuts enemy healing/shields by 44%-78% while Waleetle's Darkwheel Slash shreds shields at +400% damage."
      );
    }
    if (allTags.has("OffFieldCleanse")) {
      synergies.push(
        "Off-Field Auto-Cleanse: Gracewing triggers Phantom Dance automatically from the bench and adds +20% EP recovery after cleanse."
      );
    }
    if (allTags.has("StationaryTurret") && slots.some((s) => s.itemId === "natures-breath")) {
      synergies.push(
        "Stationary Fortress Loop: Bailite (Cannon Mode) & Tuckin (Draw Nourishment) intentionally root themselves in place—triggering Nature's Breath's 3s stationary 25% DMG Reduction & skill-cast healing effortlessly."
      );
    }
    if (
      allTags.has("Turf") &&
      slots.some((s) => s.itemId === "seeds-of-spring") &&
      slots.some((s) => s.itemId === "marching-flask")
    ) {
      synergies.push(
        "Turf Seeds + Marching Flask Battery: Leafy plants Grass Turf (12s-20s) so Seeds of Spring ticks 0.5% HP/s, feeding extra HP-recovery triggers into Marching Flask's +10 EP proc (doubles 20% -> 40% when REGEN Pot > 15)."
      );
    }
    if (allTags.has("LeafTornado") && (allTags.has("PuddleMaker") || allTags.has("PuddleKeeperPact"))) {
      synergies.push(
        "Cross-Element Puddle Theft: Wind Leaf Tornado (Cornet/Tromber/Chirpi) absorbs Sherro/Panpanta/Piopiota puddles for +100% extra damage (infinite puddles w/ Sherro +15 Pact)."
      );
    }
    if (allTags.has("HealBounce") && slots.some((s) => s.itemId === "marching-flask")) {
      synergies.push(
        "5-Bounce Marching Flask Loop: Mesmerowl's Wind Bomb Therapy bounces up to 5 times for 5% team heals—rolling Marching Flask's +10 EP proc (40% @ REGEN > 15) repeatedly off one 10-EP cast."
      );
    }
    if (allTags.has("SkillEcho05s")) {
      synergies.push(
        "0.5s Splash Shield Echo: Panpanta deals 1 additional skill-damage hit every 0.5s while Water Shield holds—on top of 150% BREAK basics."
      );
    }
    if (allTags.has("SelfDebuffConsumer") && (allTags.has("PuddleMaker") || allTags.has("Water"))) {
      synergies.push(
        "Self-Debuff Wet Loop: Dewple's Current Jet consumes 2 stacks of its OWN [Water Debuff] per hit for +50% Might while Piopiota/Tide Resonance keep Water stacks ticking."
      );
    }
    if (allTags.has("AllyRicochet") && allTags.has("LaserArray03s")) {
      synergies.push(
        "Ally-Bounce + 0.2s Counter + 0.3s Web: Rookey's Bouncy Sling ricochets off allies & Ballistic Guard fires 0.2s shockwaves (Avenging Gear), while Hypnyto teleports a 0.3s 3-feather laser web underneath targets."
      );
    }
    const chaosDrainCount = slotSummaries.filter((s) => s.unit && (s.unit.tags || []).includes("ChaosEPDrain")).length;
    if (chaosDrainCount >= 2) {
      synergies.push(
        `Chaos EP Starvation Prison (${chaosDrainCount} drainers): Royalby (-10 EP switch tax & 5-target siphon), Dewple (-60 EP Rapids Dewdrop), & Mesmerowl (-36% EP recovery) lock down enemy casts in Chaos Egg Heist.`
      );
    }
    if (allTags.has("ActOrMoveTax") && allTags.has("PullUser")) {
      synergies.push(
        "Forced-Movement Dual Tax: Whirlbite taxes both enemy attacks (Bone-Splitting Bite) & every 5m moved (Serrated Bite) while Hexxin's Black Hole Domain pulls targets continuously."
      );
    }

    const activeSlotObj = slotSummaries[activeSlot];
    const activeUnit = activeSlotObj && activeSlotObj.unit;
    const activeItem = activeSlotObj && activeSlotObj.item;
    const activeNote = activeUnit
      ? `${activeUnit.name} (${activeUnit.role})${activeItem ? " w/ " + activeItem.name : ""}`
      : "Empty";

    return {
      mode: isEggHeist ? "egg-heist" : "overworld",
      biniTier: ehOptions.biniTier || "epic",
      slotSummaries,
      totalTeamAmpPct,
      elemBoosts,
      resShred,
      teamCritRatePct,
      teamCritDmgPct,
      critResShredPct,
      basicAtkDmgPct,
      breakEffPct,
      epRecoveryPct,
      sleepVulnPct,
      movementCount,
      peakCritDmgMult,
      critDmgCapped,
      activeNote,
      synergies,
      conflicts
    };
  }

  const api = {
    checkPotentialDoubling,
    calcEffectiveAtk,
    calcHeldItemContribution,
    calcCombatOutput,
    rankAllItemsAt15,
    calcTenacityBudget,
    analyzeBuildSynergiesAndConflicts,
    analyzeTeamSetup
  };

  if (typeof window !== "undefined") {
    window.ANIIMO_CALC = api;
  }
  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  }
})(typeof window !== "undefined" ? window : globalThis);