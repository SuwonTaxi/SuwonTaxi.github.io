// Part of the existing help dialog, so the same pause and focus rules apply.
(() => {
  const element = id => document.getElementById(id);
  const dialog = element('info37');
  const tabs = Array.from(dialog.querySelectorAll('[role="tab"]'));
  function select(index, focus) {
    tabs.forEach((tab,i) => {
      const active = i === index;
      tab.setAttribute('aria-selected',String(active));
      tab.tabIndex = active ? 0 : -1;
      element(tab.getAttribute('aria-controls')).hidden = !active;
    });
    dialog.scrollTop = 0;
    if (focus) tabs[index].focus({preventScroll:true});
  }
  tabs.forEach((tab,i) => {
    tab.addEventListener('click',()=>select(i,true));
    tab.addEventListener('keydown',e=>{
      if (!['ArrowRight','ArrowLeft','Home','End'].includes(e.key)) return;
      e.preventDefault();
      e.stopPropagation();
      select(e.key==='Home'?0:e.key==='End'?1:1-i,true);
    });
  });
  function credits() {
    if (!dialog.open) element('help37').click();
    select(1,true);
  }
  for (const b of document.querySelectorAll('[data-credits]')) b.addEventListener('click',credits);
  dialog.addEventListener('close',()=>select(0,false));
})();
