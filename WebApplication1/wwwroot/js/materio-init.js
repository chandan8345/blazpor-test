window.initMaterio = () => {
  const menu = document.getElementById("layout-menu");
  if (!menu) return;

  console.log(menu);

  // Perfect Scrollbar Fix
  if (window.PerfectScrollbar && !menu._ps) {
    menu._ps = new PerfectScrollbar(menu);
  }

  // Materio Menu Init
  if (window.Helpers && window.Helpers.initMenu) {
    Helpers.initMenu();
  }

  // Waves Effect
  if (window.Waves) {
    Waves.init();
  }
};
