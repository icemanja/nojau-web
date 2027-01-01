document.querySelectorAll('button[data-copy]').forEach(function(b){
  b.addEventListener('click',function(){
    var id=b.getAttribute('data-copy'),el=document.getElementById(id),ok=document.getElementById('ok-'+id);
    try{
      var r=document.createRange();r.selectNodeContents(el);var s=window.getSelection();s.removeAllRanges();s.addRange(r);
      var done=document.execCommand('copy');s.removeAllRanges();
      ok.textContent=done?'Copiada':'Selecciónala y cópiala a mano';
    }catch(e){ok.textContent='Selecciónala y cópiala a mano';}
  });
});
