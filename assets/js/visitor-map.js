(function () {
  var TOKEN = 'ODsJSDqrMuBBBs2go2GbQluWhRsVzW4oiihWtY5q3kg';
  var CONTAINER_ID = 'visitor-map-frame';
  var SCRIPT_ID = 'mapmyvisitors';
  var currentRenderedTheme = null;

  var PALETTES = {
    light: {
      cl: 'adc2d4',
      co: 'f4f8fb',
      cmo: '2f7d66',
      cmn: 'd65a31',
      ct: '506172'
    },
    dark: {
      cl: '334b60',
      co: '142029',
      cmo: '80cfb5',
      cmn: 'f08a5d',
      ct: '9eacba'
    }
  };

  function getTheme() {
    return document.documentElement.getAttribute('data-theme') === 'dark' ? 'dark' : 'light';
  }

  function buildSrc(theme) {
    var p = PALETTES[theme] || PALETTES.light;
    return (
      'https://mapmyvisitors.com/map.js' +
      '?d=' + TOKEN +
      '&cl=' + p.cl +
      '&co=' + p.co +
      '&cmo=' + p.cmo +
      '&cmn=' + p.cmn +
      '&ct=' + p.ct +
      '&w=a&t=n'
    );
  }

  function mountMap(theme) {
    var container = document.getElementById(CONTAINER_ID);
    if (!container || currentRenderedTheme === theme) {
      return;
    }

    currentRenderedTheme = theme;
    container.innerHTML = '';

    var script = document.createElement('script');
    script.type = 'text/javascript';
    script.id = SCRIPT_ID;
    script.src = buildSrc(theme);
    container.appendChild(script);
  }

  function init() {
    mountMap(getTheme());

    if (window.MutationObserver) {
      var observer = new MutationObserver(function (mutations) {
        for (var i = 0; i < mutations.length; i++) {
          if (mutations[i].attributeName === 'data-theme') {
            mountMap(getTheme());
            break;
          }
        }
      });

      observer.observe(document.documentElement, {
        attributes: true,
        attributeFilter: ['data-theme']
      });
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
