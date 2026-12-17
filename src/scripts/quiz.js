document.querySelectorAll('.q').forEach(q=>{
  const bs=q.querySelectorAll('button'),why=q.querySelector('.why');
  why.setAttribute('role','status');
  bs.forEach(b=>b.onclick=()=>{
    bs.forEach(x=>{x.disabled=true;if('ok' in x.dataset)x.classList.add('ok')});
    if(!('ok' in b.dataset))b.classList.add('no');
    why.hidden=false;
  });
});