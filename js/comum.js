// geoCaminho - código comum a todas as páginas: línguas e menu

const LINGUAS = { pt: 'Português', en: 'English', es: 'Español' };

// Páginas do grupo Geologia no menu (para acrescentar uma página, juntar uma linha aqui)
const PAGINAS_GEOLOGIA = [
  { url: 'eras.html', titulo: { pt: 'Eras Geológicas', en: 'Geological Eras', es: 'Eras Geológicas' } }
];

const TEXTOS = {
  pt: {
    menu: 'Menu',
    mapa: 'Mapa',
    sobre: 'Sobre o projeto',
    geologia: 'Geologia',
    lingua: 'Língua',
    verFotos: 'Ver fotografias',
    voltar: 'Voltar ao mapa',
    carregar: 'A carregar...',
    naoEncontrado: 'Local não encontrado',
    semFotos: 'Ainda sem fotografias.',
    sobreTitulo: 'Sobre o geoCaminho',
    sobreTexto: 'O geoCaminho dá a conhecer aos peregrinos do Caminho Português de Santiago os aspetos geológicos que encontram pelo caminho: rochas, paisagens e materiais de construção. Toque num ponto do mapa para ver fotografias e uma breve explicação.'
  },
  en: {
    menu: 'Menu',
    mapa: 'Map',
    sobre: 'About the project',
    geologia: 'Geology',
    lingua: 'Language',
    verFotos: 'View photos',
    voltar: 'Back to the map',
    carregar: 'Loading...',
    naoEncontrado: 'Place not found',
    semFotos: 'No photos yet.',
    sobreTitulo: 'About geoCaminho',
    sobreTexto: 'geoCaminho shows pilgrims on the Portuguese Way of St. James the geology they meet along the route: rocks, landscapes and building materials. Tap a point on the map to see photos and a short explanation.'
  },
  es: {
    menu: 'Menú',
    mapa: 'Mapa',
    sobre: 'Sobre el proyecto',
    geologia: 'Geología',
    lingua: 'Idioma',
    verFotos: 'Ver fotografías',
    voltar: 'Volver al mapa',
    carregar: 'Cargando...',
    naoEncontrado: 'Lugar no encontrado',
    semFotos: 'Todavía no hay fotografías.',
    sobreTitulo: 'Sobre geoCaminho',
    sobreTexto: 'geoCaminho da a conocer a los peregrinos del Camino Portugués de Santiago los aspectos geológicos que encuentran por el camino: rocas, paisajes y materiales de construcción. Toque un punto del mapa para ver fotografías y una breve explicación.'
  }
};

// Ordem de escolha: ?lang= no endereço, depois a escolha guardada, depois a língua do browser, senão português
function linguaAtual() {
  let l = new URLSearchParams(location.search).get('lang');
  if (!TEXTOS[l]) {
    try { l = localStorage.getItem('lingua'); } catch (e) { l = null; }
  }
  if (!TEXTOS[l]) {
    const n = (navigator.language || 'pt').slice(0, 2).toLowerCase();
    l = TEXTOS[n] ? n : 'pt';
  }
  try { localStorage.setItem('lingua', l); } catch (e) {}
  return l;
}

const LINGUA = linguaAtual();
document.documentElement.lang = LINGUA;

// Texto fixo da interface
function t(chave) {
  return TEXTOS[LINGUA][chave] || TEXTOS.pt[chave] || chave;
}

// Texto dos dados: aceita "texto" ou { "pt": "...", "en": "...", "es": "..." }
function traduz(valor) {
  if (valor && typeof valor === 'object') return valor[LINGUA] || valor.pt || '';
  return valor || '';
}

function mudaLingua(l) {
  try { localStorage.setItem('lingua', l); } catch (e) {}
  const u = new URL(location.href);
  u.searchParams.set('lang', l);
  location.href = u.toString();
}

function criaMenu() {
  const botoes = Object.keys(LINGUAS).map(l =>
    '<button type="button" data-lingua="' + l + '"' + (l === LINGUA ? ' class="ativa"' : '') + '>' + LINGUAS[l] + '</button>'
  ).join('');

  const geologia = PAGINAS_GEOLOGIA.map(p =>
    '<a href="' + p.url + '">' + traduz(p.titulo) + '</a>'
  ).join('');

  document.body.insertAdjacentHTML('afterbegin',
    '<header class="barra">' +
      '<button type="button" class="botao-menu" id="botaoMenu" aria-label="' + t('menu') + '" aria-expanded="false">&#9776;</button>' +
      '<span class="titulo-app">geoCaminho</span>' +
    '</header>' +
    '<div class="fundo" id="fundoMenu"></div>' +
    '<nav class="gaveta" id="gaveta">' +
      '<a href="index.html">' + t('mapa') + '</a>' +
      '<a href="sobre.html">' + t('sobre') + '</a>' +
      '<h2>' + t('geologia') + '</h2>' +
      geologia +
      '<h2>' + t('lingua') + '</h2>' +
      '<div class="linguas">' + botoes + '</div>' +
    '</nav>');

  const botao = document.getElementById('botaoMenu');
  const gaveta = document.getElementById('gaveta');
  const fundo = document.getElementById('fundoMenu');

  function abre(sim) {
    gaveta.classList.toggle('aberta', sim);
    fundo.classList.toggle('aberto', sim);
    botao.setAttribute('aria-expanded', sim ? 'true' : 'false');
  }

  botao.addEventListener('click', () => abre(!gaveta.classList.contains('aberta')));
  fundo.addEventListener('click', () => abre(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') abre(false); });
  gaveta.querySelectorAll('[data-lingua]').forEach(b =>
    b.addEventListener('click', () => mudaLingua(b.dataset.lingua)));
}

criaMenu();
