(function(){
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if(window.AOS)AOS.init({duration:reduce?0:700,once:true,offset:60});
  var y=document.getElementById('yr');if(y)y.textContent=new Date().getFullYear();
  var form=document.getElementById('quoteForm');
  if(form)form.addEventListener('submit',function(e){
    e.preventDefault();form.classList.add('was-validated');
    if(!form.checkValidity())return;
    var v=function(i){return document.getElementById(i).value};
    var body='Name: '+v('name')+'\nEmail: '+v('email')+'\nProduct: '+v('product')+'\n\n'+v('msg');
    window.location.href='mailto:info@lovezamtrading.com?subject='+encodeURIComponent('Quote request: '+v('product'))+'&body='+encodeURIComponent(body);
  });
})();
