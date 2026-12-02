const ideas = [
  { id: 'mom', category: 'Producto', type: 'Libro', title: 'Haz mejores preguntas', text: 'Para entender a tus usuarios, explora lo que hacen y han vivido, no solo lo que dicen que harían.', source: 'The Mom Test · Rob Fitzpatrick', symbol: '✳', color: '#e8eee1', ink: '#6f9877' },
  { id: 'range', category: 'Aprendizaje', type: 'Libro', title: 'El valor de explorar', text: 'Aprender de campos distintos puede abrir nuevas formas de pensar. Range invita a considerar el valor de una perspectiva amplia.', source: 'Range · David Epstein', symbol: '✺', color: '#f5e7db', ink: '#d7916e' },
  { id: 'time', category: 'Bienestar', type: 'Datos', title: '¿Con quién pasamos la vida?', text: 'Una visualización invita a observar cómo cambia el tiempo que compartimos con otras personas a lo largo de la vida.', source: 'Time Spent Alone vs in Company in Life', url: 'https://gist.github.com/halhen/d969234077c9b70df4c4b8dd902bea38', symbol: '◉', color: '#e6eceb', ink: '#83a99b' },
  { id: 'bias', category: 'Pensamiento', type: 'Estudio', title: 'Conocer nuestros límites', text: 'El efecto Dunning-Kruger aborda una pregunta incómoda: ¿cómo sabemos lo que todavía no sabemos?', source: 'The Dunning–Kruger Effect · ScienceDirect', url: 'https://www.sciencedirect.com/science/article/pii/B9780123855220000056?via%3Dihub', symbol: '✦', color: '#ede9f2', ink: '#a895bd' },
  { id: 'flow', category: 'Bienestar', type: 'Libro', title: 'Encontrar el estado de flow', text: 'Flow explora la experiencia de estar profundamente involucrados en una actividad y lo que significa para nuestro bienestar.', source: 'Flow · Mihaly Csikszentmihalyi', symbol: '≈', color: '#e5eee7', ink: '#79a591' },
  { id: 'position', category: 'Producto', type: 'Libro', title: 'Una idea necesita contexto', text: 'El posicionamiento ayuda a explicar para quién es un producto y por qué sus diferencias importan.', source: 'Obviously Awesome · April Dunford', symbol: '◇', color: '#f5ead2', ink: '#cda563' },
  { id: 'housing', category: 'Sociedad', type: 'Datos', title: 'La vivienda cuenta historias', text: 'La evolución de los edificios en España ofrece otra forma de mirar los cambios sociales y urbanos.', source: 'España vive en pisos · elDiario.es', url: 'https://especiales.eldiario.es/espana-vive-en-pisos/', symbol: '▦', color: '#f1e4dc', ink: '#c98c76' },
  { id: 'media', category: 'Pensamiento', type: 'Datos', title: 'Mirar las noticias con criterio', text: 'Un mapa de medios propone comparar fuentes desde la perspectiva del sesgo y la fiabilidad. Explora también sus criterios y limitaciones.', source: 'The Media Bias Chart · Ad Fontes Media', url: 'https://www.adfontesmedia.com/static-mbc/', symbol: '◎', color: '#e5e9f1', ink: '#8b9bb9' }
];

const cards = document.querySelector('#cards');
const dialog = document.querySelector('#idea-dialog');
const search = document.querySelector('#search');
const storageKey = 'ideas-para-llevar-saved';
const completedKey = 'ideas-para-llevar-completed';
let saved = [];
let completed = [];
let filter = 'Todos';
let savedOnly = false;
let currentIdea = null;
let currentStep = 0;

const lessons = {
  mom: [
    ['La idea', 'Al preguntar a alguien si le gusta una idea, es fácil recibir cortesía en lugar de información útil. Una conversación de descubrimiento busca comprender su experiencia, no conseguir aprobación.'],
    ['Pruébalo', 'En vez de preguntar «¿usarías mi aplicación?», pregunta «¿cómo resolviste esto la última vez?». Escucha qué hizo la persona, qué le costó y qué alternativas utilizó.'],
    ['Para reflexionar', 'Piensa en una idea que quieras validar. ¿Qué pregunta sobre una experiencia pasada podrías hacer sin mencionar tu solución?']
  ],
  range: [
    ['La idea', 'Una formación variada puede aportar perspectivas útiles a problemas nuevos. Range invita a pensar en el papel de la exploración junto a la especialización.'],
    ['Una conexión', 'Imagina que diseñas una clase: combinar herramientas de narrativa, visualización y evaluación puede ayudarte a plantear una actividad desde ángulos distintos.'],
    ['Para reflexionar', '¿Qué habilidad de otro campo podrías probar en tu próximo proyecto? Explorar no sustituye la práctica profunda: puede ayudarte a elegir dónde profundizar.']
  ],
  time: [
    ['La idea', 'Las personas con quienes compartimos el tiempo pueden cambiar a medida que cambian nuestras circunstancias. La visualización de la colección propone mirar esas transiciones a escala de una vida.'],
    ['Lee el gráfico con cuidado', 'Una media describe un grupo, no predice la vida de cada persona. Antes de sacar conclusiones, revisa de dónde proceden los datos y cómo se definió cada categoría de compañía.'],
    ['Para reflexionar', '¿Con quién te gustaría compartir más tiempo esta semana? Elige una acción pequeña y concreta.']
  ],
  bias: [
    ['La idea', 'El efecto Dunning-Kruger estudia la relación entre el desempeño y la capacidad de evaluarlo. Nos invita a distinguir entre estar seguro y tener evidencia de que algo es correcto.'],
    ['Una herramienta', 'Antes de dar una respuesta, anota tu nivel de confianza y compruébalo con una fuente o con alguien que conozca el tema. Después compara tu expectativa con el resultado.'],
    ['Para reflexionar', '¿En qué tema te vendría bien buscar retroalimentación? Este efecto describe patrones estudiados en grupos; no sirve para diagnosticar a una persona.']
  ],
  flow: [
    ['La idea', 'Flow explora una experiencia de concentración profunda en una actividad. La atención se centra tanto en lo que hacemos que el resto puede pasar a segundo plano.'],
    ['Llévalo a la práctica', 'Prueba a reservar un bloque sin interrupciones para una tarea con un objetivo claro. Escoge un reto que te exija, pero que puedas abordar con tus habilidades actuales.'],
    ['Para reflexionar', '¿Qué actividad suele absorber tu atención? Observa qué condiciones la favorecen, sin convertir el flow en una obligación.']
  ],
  position: [
    ['La idea', 'El posicionamiento sitúa un producto en un contexto que las personas puedan entender: qué alternativa consideran, qué lo diferencia y para quién resulta valioso.'],
    ['Un ejemplo', 'Una herramienta para organizar lecturas podría presentarse como una alternativa a una lista dispersa de enlaces. Su valor dependerá de las necesidades reales del público, no solo de sus funciones.'],
    ['Para reflexionar', 'Si alguien no pudiera usar tu producto, ¿qué haría en su lugar? Esa alternativa puede ayudarte a explicar mejor su utilidad.']
  ],
  housing: [
    ['La idea', 'La forma en que construimos también cuenta una historia social. Un reportaje de elDiario.es recorre la relación entre vivienda en altura y desarrollo urbano en España.'],
    ['Un dato con contexto', 'El reportaje recoge una comparación de la OCDE en la que el 65 % de la población española vivía en viviendas colectivas. Es una fotografía de los datos utilizados por el reportaje, no una cifra necesariamente actual.'],
    ['Para reflexionar', 'Mira tu barrio: ¿qué tipos de edificios predominan? Considera cómo la altura, los espacios comunes y los servicios influyen en la vida cotidiana.']
  ],
  media: [
    ['La idea', 'Al evaluar una noticia conviene separar dos preguntas: qué perspectiva presenta y qué evidencias ofrece. El Media Bias Chart propone clasificar medios usando criterios de sesgo y fiabilidad.'],
    ['Pruébalo', 'Compara cómo dos medios cuentan un mismo hecho. Identifica sus fuentes, qué datos aparecen en ambos y qué información falta. Una clasificación puede orientar la lectura, pero no sustituirla.'],
    ['Para reflexionar', '¿Cambiaría tu interpretación si consultaras el documento original o una fuente con otra perspectiva? Revisa también la metodología de cualquier clasificación.']
  ]
};

try {
  const stored = JSON.parse(localStorage.getItem(storageKey) || '[]');
  if (Array.isArray(stored)) saved = stored.filter(id => ideas.some(idea => idea.id === id));
  const storedCompleted = JSON.parse(localStorage.getItem(completedKey) || '[]');
  if (Array.isArray(storedCompleted)) completed = storedCompleted.filter(id => ideas.some(idea => idea.id === id));
} catch (error) {
  console.warn('No se pudo recuperar el progreso guardado.', error);
}

function saveIdea(id) {
  saved = saved.includes(id) ? saved.filter(item => item !== id) : [...saved, id];
  try {
    localStorage.setItem(storageKey, JSON.stringify(saved));
  } catch (error) {
    console.warn('No se pudieron guardar las ideas en este navegador.', error);
    alert('No se ha podido guardar tu selección en este navegador.');
  }
  render();
}

function render() {
  const query = search.value.trim().toLocaleLowerCase('es');
  const visible = ideas.filter(idea =>
    (filter === 'Todos' || idea.category === filter) &&
    (!savedOnly || saved.includes(idea.id)) &&
    [idea.title, idea.text, idea.source, idea.category, idea.type].some(value => value.toLocaleLowerCase('es').includes(query))
  );
  document.querySelector('#saved-count').textContent = saved.length;
  document.querySelector('#results-title').textContent = savedOnly ? 'Tus ideas guardadas' : 'Ideas para ti';
  document.querySelector('#results-count').textContent = `${visible.length} ${visible.length === 1 ? 'idea' : 'ideas'}`;
  document.querySelector('#clear-saved-view').hidden = !savedOnly;
  document.querySelector('#empty').hidden = visible.length > 0;
  cards.innerHTML = visible.map((idea, index) => `
    <article class="card">
      <div class="card-art" style="background:${idea.color};color:${idea.ink}">
        <span class="art-number">IDEA ${String(ideas.indexOf(idea) + 1).padStart(2, '0')}</span>
        <span class="symbol" aria-hidden="true">${idea.symbol}</span>
        <button class="save" type="button" data-save="${idea.id}" aria-label="${saved.includes(idea.id) ? 'Quitar de guardados' : 'Guardar idea'}: ${idea.title}" aria-pressed="${saved.includes(idea.id)}">${saved.includes(idea.id) ? '♥' : '♡'}</button>
      </div>
      <div class="card-body"><div class="card-meta"><span>${idea.category}</span> &nbsp;·&nbsp; ${idea.type}</div>
        <h4>${idea.title}</h4><p>${idea.text}</p>
        <div class="card-footer"><small>${completed.includes(idea.id) ? '<span class="lesson-status">✓ Completada</span>' : '3 pasos · 2 min'}</small><button type="button" class="open-idea" data-open="${idea.id}" aria-label="Aprender ${idea.title}">Aprender ↗</button></div>
      </div>
    </article>`).join('');
}

function renderLesson() {
  const steps = lessons[currentIdea.id];
  const [heading, text] = steps[currentStep];
  const isLast = currentStep === steps.length - 1;
  document.querySelector('#dialog-content').innerHTML = `<div class="dialog-inner">
    <div class="dialog-top"><div class="eyebrow">${currentIdea.category} · ${currentIdea.type}</div><button class="dialog-close" type="button" aria-label="Cerrar">×</button></div>
    <h2 id="dialog-title">${currentIdea.title}<span class="accent">.</span></h2>
    <div class="dialog-source">Inspirado en: ${currentIdea.source}</div>
    <div class="lesson-progress">Paso ${currentStep + 1} de ${steps.length}</div><div class="lesson-track"><span style="width:${(currentStep + 1) / steps.length * 100}%"></span></div>
    <div class="lesson-step"><h3>${heading}</h3><p>${text}</p></div>
    <div class="lesson-controls"><button class="secondary-button" type="button" data-lesson="back" ${currentStep === 0 ? 'disabled' : ''}>← Anterior</button><button class="primary-button" type="button" data-lesson="${isLast ? 'complete' : 'next'}">${isLast ? 'Completar ✓' : 'Siguiente →'}</button></div>
    ${isLast && currentIdea.url ? `<div class="dialog-actions"><a class="secondary-button" href="${currentIdea.url}" target="_blank" rel="noopener noreferrer">Consultar fuente ↗</a></div>` : ''}
    <p class="dialog-disclaimer">Microlección original inspirada en la fuente; no sustituye su lectura completa.</p>
  </div>`;
}

cards.addEventListener('click', event => {
  const saveButton = event.target.closest('[data-save]');
  const openButton = event.target.closest('[data-open]');
  if (saveButton) saveIdea(saveButton.dataset.save);
  if (openButton) {
    currentIdea = ideas.find(item => item.id === openButton.dataset.open);
    if (!currentIdea) return;
    currentStep = 0;
    renderLesson();
    dialog.showModal();
  }
});
dialog.addEventListener('click', event => {
  if (event.target === dialog || event.target.closest('.dialog-close')) dialog.close();
  const action = event.target.closest('[data-lesson]')?.dataset.lesson;
  if (action === 'back') currentStep--;
  if (action === 'next') currentStep++;
  if (action === 'complete') {
    if (!completed.includes(currentIdea.id)) completed.push(currentIdea.id);
    try {
      localStorage.setItem(completedKey, JSON.stringify(completed));
    } catch (error) {
      console.warn('No se pudo guardar el progreso.', error);
      alert('No se ha podido guardar tu progreso en este navegador.');
    }
    dialog.close();
    render();
    return;
  }
  if (action) {
    renderLesson();
    dialog.querySelector('[data-lesson="next"], [data-lesson="complete"]').focus();
  }
});
document.querySelector('.filters').addEventListener('click', event => {
  const button = event.target.closest('[data-filter]');
  if (!button) return;
  filter = button.dataset.filter;
  document.querySelectorAll('.filter').forEach(item => {
    const active = item === button;
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  render();
});
search.addEventListener('input', render);
document.querySelector('#saved-nav').addEventListener('click', () => {
  savedOnly = true;
  filter = 'Todos';
  search.value = '';
  document.querySelectorAll('.filter').forEach(item => {
    const active = item.dataset.filter === 'Todos';
    item.classList.toggle('active', active);
    item.setAttribute('aria-pressed', String(active));
  });
  render();
  document.querySelector('#explorar').scrollIntoView();
});
document.querySelector('#clear-saved-view').addEventListener('click', () => {
  savedOnly = false;
  render();
});
render();
