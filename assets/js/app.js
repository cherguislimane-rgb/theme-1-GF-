(function(){
  const dlg = document.getElementById('viewer');
  const img = document.getElementById('viewerImg');
  const titleEl = document.getElementById('viewerTitle');
  const openNewTab = document.getElementById('openNewTab');

  function openViewer(src, title){
    img.src = src;
    img.alt = title;
    titleEl.textContent = title;
    openNewTab.href = src;
    if (typeof dlg.showModal === 'function') dlg.showModal();
    else window.open(src, '_blank', 'noopener');
  }

  document.querySelectorAll('.zone').forEach(a=>{
    a.addEventListener('click', (e)=>{
      e.preventDefault();
      openViewer(a.dataset.img, a.dataset.title);
    });
    a.setAttribute('tabindex','0');
    a.addEventListener('keydown', (e)=>{
      if(e.key==='Enter' || e.key===' '){
        e.preventDefault();
        openViewer(a.dataset.img, a.dataset.title);
      }
    });
  });
})();