// geoCaminho - código comum a todas as páginas: línguas e menu

// Línguas: código mostrado, nome completo e bandeira (código do país na biblioteca flag-icons)
const LINGUAS = {
  pt: { codigo: 'PT', nome: 'Português', bandeira: 'pt' },
  en: { codigo: 'EN', nome: 'English', bandeira: 'gb' },
  es: { codigo: 'ES', nome: 'Español', bandeira: 'es' }
};

// Bandeiras: https://github.com/lipis/flag-icons
document.head.insertAdjacentHTML('beforeend',
  '<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/flag-icons@7.9.0/css/flag-icons.min.css">');

// Endereço público do site (mudar aqui se o site passar para outro endereço)
const SITE_URL = 'https://geocaminho.pt/';

// Contagem de visitas com o GoatCounter (sem cookies, sem dados pessoais)
// Painel: https://geocaminho.goatcounter.com
// As visitas feitas a partir do próprio computador (localhost) não são contadas.
window.goatcounter = {
  // Conta cada página com o seu ?id=, mas sem o ?lang= (a mesma página em várias línguas conta como uma)
  path: function () {
    const u = new URL(location.href);
    u.searchParams.delete('lang');
    return u.pathname + u.search;
  }
};
(function () {
  const s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://geocaminho.goatcounter.com/count');
  document.head.appendChild(s);
})();

// Aviso de site em construção: aparece ao abrir o site e volta a aparecer
// só depois de passarem MINUTOS minutos. Para desligar, pôr ativo: false.
const AVISO_CONSTRUCAO = { ativo: true, minutos: 30 };

// Ficheiro PDF para descarregar (na raiz do repositório)
const PDF_URL = 'geoCaminho.pdf';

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
    fichaGeo: 'Ficha geológica',
    classificacao: 'Classificação',
    localizacao: 'Localização',
    area: 'Área',
    rochas: 'Rochas',
    minerais: 'Minerais',
    idade: 'Idade',
    formas: 'Formas de relevo',
    distancia: 'Distância ao caminho',
    distanciaTexto: '{d} km em linha reta (cerca de {a} km a pé), perto do km {k} do caminho, contado a partir da Sé do Porto',
    juntoCaminhoTexto: 'Junto ao próprio caminho, perto do km {k}, contado a partir da Sé do Porto',
    coordenadas: 'Coordenadas',
    oQueVer: 'O que ver',
    conselhos: 'Conselhos',
    fotografias: 'Fotografias',
    fontes: 'Fontes',
    comoChegar: 'Como chegar a pé',
    verOSM: 'Ver no OpenStreetMap',
    legendaCaminho: 'Caminho',
    legendaDesvio: 'Desvio',
    partilhar: 'Partilhar',
    partilharSite: 'Partilhar o geoCaminho',
    partilharLocal: 'Partilhar este local',
    partilhaTexto: 'Descobre a geologia do Caminho Português de Santiago com o geoCaminho',
    copiarLink: 'Copiar link',
    linkCopiado: 'Link copiado!',
    fechar: 'Fechar',
    descarregarPdf: 'Descarregar o guia (PDF)',
    opiniao: 'Dê a sua opinião',
    opiniaoIntro: 'Obrigado por usar o geoCaminho! Leva menos de um minuto e as respostas são anónimas.',
    pergInteresse: 'Achou o geoCaminho interessante?',
    nada: 'Nada',
    muito: 'Muito',
    enviar: 'Enviar',
    aEnviar: 'A enviar...',
    obrigado: 'Obrigado pela sua opinião! Bom Caminho!',
    erroEnvio: 'Não foi possível enviar. Verifique a ligação à Internet e tente de novo.',
    escolhaResposta: 'Escolha uma resposta antes de enviar.',
    minhaPosicao: 'A minha posição',
    estaAqui: 'Está aqui',
    foraDaZona: 'Está fora da zona do caminho apresentada no mapa.',
    semLocalizacao: 'Não foi possível obter a sua localização. Verifique se a localização está ativa e autorizada para este site.',
    proximoLocal: 'Próximo local',
    pelocaminho: '{d} km pelo caminho',
    maisDesvio: '+ {a} km de desvio',
    semMaisLocais: 'Não há mais locais de geologia até ao fim do caminho.',
    construcaoTitulo: 'Site em construção',
    construcaoTexto: 'O geoCaminho ainda está em construção. Data prevista de lançamento: 1 de abril de 2027.',
    entendi: 'Entendi',
    sobreTitulo: 'Sobre o geoCaminho',
    privacidade: 'Para saber quantas pessoas visitam o site, o geoCaminho usa o GoatCounter, um contador de visitas que não usa cookies nem recolhe dados pessoais.',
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
    fichaGeo: 'Geological data',
    classificacao: 'Status',
    localizacao: 'Location',
    area: 'Area',
    rochas: 'Rocks',
    minerais: 'Minerals',
    idade: 'Age',
    formas: 'Landforms',
    distancia: 'Distance from the Way',
    distanciaTexto: '{d} km in a straight line (about {a} km on foot), near km {k} of the Way, counted from Porto Cathedral',
    juntoCaminhoTexto: 'Right on the Way, near km {k}, counted from Porto Cathedral',
    coordenadas: 'Coordinates',
    oQueVer: 'What to see',
    conselhos: 'Tips',
    fotografias: 'Photos',
    fontes: 'Sources',
    comoChegar: 'Walking directions',
    verOSM: 'View on OpenStreetMap',
    legendaCaminho: 'Way',
    legendaDesvio: 'Detour',
    partilhar: 'Share',
    partilharSite: 'Share geoCaminho',
    partilharLocal: 'Share this place',
    partilhaTexto: 'Discover the geology of the Portuguese Way of St. James with geoCaminho',
    copiarLink: 'Copy link',
    linkCopiado: 'Link copied!',
    fechar: 'Close',
    descarregarPdf: 'Download the guide (PDF)',
    opiniao: 'Give your opinion',
    opiniaoIntro: 'Thank you for using geoCaminho! It takes less than a minute and answers are anonymous.',
    pergInteresse: 'Did you find geoCaminho interesting?',
    nada: 'Not at all',
    muito: 'Very much',
    enviar: 'Send',
    aEnviar: 'Sending...',
    obrigado: 'Thank you for your opinion! Buen Camino!',
    erroEnvio: 'Could not send. Check your Internet connection and try again.',
    escolhaResposta: 'Choose an answer before sending.',
    minhaPosicao: 'My location',
    estaAqui: 'You are here',
    foraDaZona: 'You are outside the area of the Way shown on the map.',
    semLocalizacao: 'Could not get your location. Check that location is on and allowed for this site.',
    proximoLocal: 'Next place',
    pelocaminho: '{d} km along the Way',
    maisDesvio: '+ {a} km detour',
    semMaisLocais: 'There are no more geology places before the end of the Way.',
    construcaoTitulo: 'Site under construction',
    construcaoTexto: 'geoCaminho is still under construction. Planned release date: 1 April 2027.',
    entendi: 'Got it',
    sobreTitulo: 'About geoCaminho',
    privacidade: 'To know how many people visit the site, geoCaminho uses GoatCounter, a visit counter that uses no cookies and collects no personal data.',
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
    fichaGeo: 'Ficha geológica',
    classificacao: 'Clasificación',
    localizacao: 'Ubicación',
    area: 'Superficie',
    rochas: 'Rocas',
    minerais: 'Minerales',
    idade: 'Edad',
    formas: 'Formas de relieve',
    distancia: 'Distancia al Camino',
    distanciaTexto: '{d} km en línea recta (unos {a} km a pie), cerca del km {k} del Camino, contado desde la Catedral de Oporto',
    juntoCaminhoTexto: 'Junto al propio Camino, cerca del km {k}, contado desde la Catedral de Oporto',
    coordenadas: 'Coordenadas',
    oQueVer: 'Qué ver',
    conselhos: 'Consejos',
    fotografias: 'Fotografías',
    fontes: 'Fuentes',
    comoChegar: 'Cómo llegar a pie',
    verOSM: 'Ver en OpenStreetMap',
    legendaCaminho: 'Camino',
    legendaDesvio: 'Desvío',
    partilhar: 'Compartir',
    partilharSite: 'Compartir geoCaminho',
    partilharLocal: 'Compartir este lugar',
    partilhaTexto: 'Descubre la geología del Camino Portugués de Santiago con geoCaminho',
    copiarLink: 'Copiar enlace',
    linkCopiado: '¡Enlace copiado!',
    fechar: 'Cerrar',
    descarregarPdf: 'Descargar la guía (PDF)',
    opiniao: 'Dé su opinión',
    opiniaoIntro: '¡Gracias por usar geoCaminho! Lleva menos de un minuto y las respuestas son anónimas.',
    pergInteresse: '¿Le ha parecido interesante geoCaminho?',
    nada: 'Nada',
    muito: 'Mucho',
    enviar: 'Enviar',
    aEnviar: 'Enviando...',
    obrigado: '¡Gracias por su opinión! ¡Buen Camino!',
    erroEnvio: 'No se ha podido enviar. Compruebe la conexión a Internet e inténtelo de nuevo.',
    escolhaResposta: 'Elija una respuesta antes de enviar.',
    minhaPosicao: 'Mi ubicación',
    estaAqui: 'Está aquí',
    foraDaZona: 'Está fuera de la zona del Camino que muestra el mapa.',
    semLocalizacao: 'No se ha podido obtener su ubicación. Compruebe que la ubicación está activada y permitida para este sitio.',
    proximoLocal: 'Próximo lugar',
    pelocaminho: '{d} km por el Camino',
    maisDesvio: '+ {a} km de desvío',
    semMaisLocais: 'No hay más lugares de geología hasta el final del Camino.',
    construcaoTitulo: 'Sitio en construcción',
    construcaoTexto: 'geoCaminho todavía está en construcción. Fecha prevista de lanzamiento: 1 de abril de 2027.',
    entendi: 'Entendido',
    sobreTitulo: 'Sobre geoCaminho',
    privacidade: 'Para saber cuántas personas visitan el sitio, geoCaminho usa GoatCounter, un contador de visitas que no usa cookies ni recoge datos personales.',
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

// Marcador próprio para os locais de interesse geológico (img/marcador-geo.svg)
function marcadorGeo() {
  return L.icon({ iconUrl: 'img/marcador-geo.svg', iconSize: [36, 48], iconAnchor: [18, 47], tooltipAnchor: [0, 0] });
}

// Mensagem curta que aparece por cima do mapa e desaparece sozinha
function aviso(texto) {
  const antigo = document.getElementById('avisoRapido'); if (antigo) antigo.remove();
  document.body.insertAdjacentHTML('beforeend', '<div class="aviso-rapido" id="avisoRapido" role="status"></div>');
  const a = document.getElementById('avisoRapido');
  a.textContent = texto;
  setTimeout(() => a.remove(), 5000);
}

// Número no formato da língua (1,6 / 1.6)
function numero(n) {
  return Number(n).toLocaleString(LINGUA === 'en' ? 'en-GB' : LINGUA);
}

function mudaLingua(l) {
  try { localStorage.setItem('lingua', l); } catch (e) {}
  const u = new URL(location.href);
  u.searchParams.set('lang', l);
  location.href = u.toString();
}

// Partilhar: usa a partilha do telemóvel quando existe; senão mostra uma janela com links
function partilha(titulo, url) {
  const texto = t('partilhaTexto');
  if (navigator.share) {
    navigator.share({ title: titulo, text: texto, url: url }).catch(() => {});
    return;
  }
  const u = encodeURIComponent(url), tx = encodeURIComponent(texto);
  const links = [
    ['WhatsApp', 'https://wa.me/?text=' + tx + '%20' + u],
    ['Facebook', 'https://www.facebook.com/sharer/sharer.php?u=' + u],
    ['X', 'https://twitter.com/intent/tweet?text=' + tx + '&url=' + u],
    ['E-mail', 'mailto:?subject=' + encodeURIComponent(titulo) + '&body=' + tx + '%0A%0A' + u]
  ];
  document.body.insertAdjacentHTML('beforeend',
    '<div class="janela-fundo" id="janelaPartilha"><div class="janela" role="dialog" aria-label="' + t('partilhar') + '">' +
      '<h2>' + t('partilhar') + '</h2>' +
      links.map(l => '<a class="botao-partilha" target="_blank" rel="noopener" href="' + l[1] + '">' + l[0] + '</a>').join('') +
      '<button type="button" class="botao-partilha" id="copiarLink">' + t('copiarLink') + '</button>' +
      '<button type="button" class="fechar" id="fecharPartilha">' + t('fechar') + '</button>' +
    '</div></div>');
  const janela = document.getElementById('janelaPartilha');
  const fecha = () => janela.remove();
  document.getElementById('fecharPartilha').addEventListener('click', fecha);
  janela.addEventListener('click', e => { if (e.target === janela) fecha(); });
  document.getElementById('copiarLink').addEventListener('click', e => {
    const b = e.target;
    const ok = () => { b.textContent = t('linkCopiado'); };
    if (navigator.clipboard) navigator.clipboard.writeText(url).then(ok, () => prompt(t('copiarLink'), url));
    else prompt(t('copiarLink'), url);
  });
}

// Endereço da página atual para partilhar, sem o ?lang= (quem recebe vê na sua língua)
function urlParaPartilhar() {
  const u = new URL(location.href);
  u.searchParams.delete('lang');
  return u.toString();
}

function criaMenu() {
  const bandeira = l => '<span class="fi fi-' + LINGUAS[l].bandeira + '"></span>';

  const opcoes = Object.keys(LINGUAS).map(l =>
    '<li><button type="button" role="option" data-lingua="' + l + '" title="' + LINGUAS[l].nome + '"' +
      (l === LINGUA ? ' class="ativa" aria-selected="true"' : ' aria-selected="false"') + '>' +
      bandeira(l) + ' ' + LINGUAS[l].codigo + '</button></li>'
  ).join('');

  const geologia = PAGINAS_GEOLOGIA.map(p =>
    '<a href="' + p.url + '">' + traduz(p.titulo) + '</a>'
  ).join('');

  document.body.insertAdjacentHTML('afterbegin',
    '<header class="barra">' +
      '<button type="button" class="botao-menu" id="botaoMenu" aria-label="' + t('menu') + '" aria-expanded="false">&#9776;</button>' +
      '<span class="titulo-app">geoCaminho</span>' +
      '<div class="seletor-lingua">' +
        '<button type="button" id="botaoLingua" aria-label="' + t('lingua') + '" aria-haspopup="listbox" aria-expanded="false">' +
          bandeira(LINGUA) + ' ' + LINGUAS[LINGUA].codigo + ' &#9662;</button>' +
        '<ul class="lista-linguas" id="listaLinguas" role="listbox" hidden>' + opcoes + '</ul>' +
      '</div>' +
    '</header>' +
    '<div class="fundo" id="fundoMenu"></div>' +
    '<nav class="gaveta" id="gaveta">' +
      '<a href="index.html">' + t('mapa') + '</a>' +
      '<a href="sobre.html">' + t('sobre') + '</a>' +
      '<h2>' + t('geologia') + '</h2>' +
      geologia +
      '<hr>' +
      '<a href="' + PDF_URL + '" download>&#128196; ' + t('descarregarPdf') + '</a>' +
      '<a href="opiniao.html">' + t('opiniao') + '</a>' +
      '<a href="#" id="menuPartilhar">' + t('partilharSite') + '</a>' +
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
  document.getElementById('menuPartilhar').addEventListener('click', e => {
    e.preventDefault();
    abre(false);
    partilha('geoCaminho', SITE_URL);
  });

  // Lista de línguas
  const botaoLingua = document.getElementById('botaoLingua');
  const lista = document.getElementById('listaLinguas');

  function abreLinguas(sim) {
    lista.hidden = !sim;
    botaoLingua.setAttribute('aria-expanded', sim ? 'true' : 'false');
  }

  botaoLingua.addEventListener('click', e => { e.stopPropagation(); abreLinguas(lista.hidden); });
  lista.querySelectorAll('[data-lingua]').forEach(b =>
    b.addEventListener('click', () => mudaLingua(b.dataset.lingua)));
  document.addEventListener('click', e => { if (!lista.contains(e.target)) abreLinguas(false); });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') {
      abre(false); abreLinguas(false);
      const j = document.getElementById('janelaPartilha'); if (j) j.remove();
      const a = document.getElementById('janelaAviso'); if (a) a.remove();
    }
  });
}

// Mostra o aviso de site em construção, no máximo uma vez em cada AVISO_CONSTRUCAO.minutos
function avisoConstrucao() {
  if (!AVISO_CONSTRUCAO.ativo) return;
  const agora = Date.now();
  let ultimo = 0;
  try { ultimo = Number(localStorage.getItem('avisoConstrucao')) || 0; } catch (e) {}
  if (agora - ultimo < AVISO_CONSTRUCAO.minutos * 60000) return;
  try { localStorage.setItem('avisoConstrucao', String(agora)); } catch (e) {}
  document.body.insertAdjacentHTML('beforeend',
    '<div class="janela-fundo" id="janelaAviso"><div class="janela" role="dialog" aria-label="' + t('construcaoTitulo') + '">' +
      '<h2>&#128679; ' + t('construcaoTitulo') + '</h2>' +
      '<p>' + t('construcaoTexto') + '</p>' +
      '<button type="button" class="botao" id="fecharAviso">' + t('entendi') + '</button>' +
    '</div></div>');
  const janela = document.getElementById('janelaAviso');
  const fecha = () => janela.remove();
  document.getElementById('fecharAviso').addEventListener('click', fecha);
  janela.addEventListener('click', e => { if (e.target === janela) fecha(); });
}

criaMenu();
avisoConstrucao();
