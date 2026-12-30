(function(){
  var input=document.getElementById('doc-search');
  if(input){
    var root=document.getElementById('doc'),count=document.getElementById('doc-count');
    var items=root.querySelectorAll('tbody tr, li');
    input.addEventListener('input',function(){
      var q=input.value.trim().toLowerCase(),shown=0,total=0;
      items.forEach(function(el){
        total++;
        var hit=!q||el.textContent.toLowerCase().indexOf(q)!==-1;
        el.classList.toggle('hidden-by-filter',!hit);
        if(hit)shown++;
      });
      count.textContent=q?(shown+' of '+total+' rows and bullets match'):'';
    });
  }
  document.querySelectorAll('[data-copy]').forEach(function(btn){
    btn.addEventListener('click',function(){
      var el=document.getElementById(btn.getAttribute('data-copy'));
      var text=el.textContent;
      var done=function(){var old=btn.textContent;btn.textContent='Copied';setTimeout(function(){btn.textContent=old;},1500);};
      if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(text).then(done);}
      else{var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r);document.execCommand('copy');done();}
    });
  });
})();
