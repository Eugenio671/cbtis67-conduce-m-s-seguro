// Abrir ventana de la secretarí­a de comunicaciones y transportes
function abrirVentana(){
	window.open('https://www.gob.mx/sct', 'popup', 'width=600, height=400');
	}

// Volante - Usa la cabeza, usa casco
function generarVolante(){
    window.open('A vibrant road safet.png')
}

// script.js - Interacciones y animaciones
document.addEventListener('DOMContentLoaded', () => {
  // Hero subtle zoom
  const heroImg = document.getElementById('hero-img');
  let scale = 1;
  setInterval(()=> {
    scale = scale === 1 ? 1.03 : 1;
    heroImg.style.transform = `scale(${scale})`;
  }, 4200);

  // Contadores (stats)
  const counters = document.querySelectorAll('.stat-number');
  const speed = 2000; // ms para animación
  counters.forEach(c => {
    const target = +c.dataset.target;
    let start = 0;
    const step = Math.ceil(target / (speed / 30));
    const run = () => {
      start += step;
      if (start >= target) { c.textContent = target.toLocaleString('es-MX'); }
      else { c.textContent = start.toLocaleString('es-MX'); setTimeout(run, 30); }
    };
    const obs = new IntersectionObserver(entries=>{
      if(entries[0].isIntersecting){ run(); obs.disconnect(); }
    },{threshold:0.5});
    obs.observe(c);
  });

  // Galería: añade imágenes desde Unsplash
  const gallery = document.getElementById('gallery-grid');
  const imgs = [
    "https://www.actualidadgadget.com/wp-content/uploads/2024/01/moteros-cascos-bluetooth.jpg",
    "https://motorider.mx/wp-content/uploads/2020/02/Casco-Integral-Moto-LS2-RAPID-CIRCLE-TITANIUM-Naranja-Fluo-FF353-1.jpg",
    "https://tse4.mm.bing.net/th/id/OIP.1OYcTE5cqwlc0-Rx5ru3lwHaHa?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
    "https://th.bing.com/th/id/R.21c2495b196f7c7947f11406b13107b5?rik=S%2fH2TXm1dqSHhQ&pid=ImgRaw&r=0",
    "https://th.bing.com/th/id/R.51fc10e1438602b7f9e6bf361314c22c?rik=qfhWfiFtttZ01Q&pid=ImgRaw&r=0"
  ];
  imgs.forEach((src,i)=>{
    const tile = document.createElement('div');
    tile.className = 'gallery-tile';
    tile.innerHTML = `<img src="${src}" alt="imagen casco ${i+1}">`;
    tile.addEventListener('click', ()=> openLightbox(src));
    gallery.appendChild(tile);
  });

  // Lightbox simple
  function openLightbox(src){
    const overlay = document.createElement('div');
    overlay.style.position='fixed';
    overlay.style.inset=0;
    overlay.style.background='rgba(0,0,0,.85)';
    overlay.style.display='flex';
    overlay.style.alignItems='center';
    overlay.style.justifyContent='center';
    overlay.style.zIndex=9999;
    overlay.innerHTML = `<img src="${src}" style="max-width:92%; max-height:86%; border-radius:10px; box-shadow:0 30px 80px rgba(0,0,0,.6)"/>`;
    overlay.addEventListener('click', ()=> document.body.removeChild(overlay));
    document.body.appendChild(overlay);
  }

  // Quiz
  const options = document.querySelectorAll('.opt');
  const feedback = document.getElementById('quiz-feedback');
  options.forEach(opt=>{
    opt.addEventListener('click', ()=>{
      const text = opt.textContent.trim();
      if (text.startsWith('B')) {
        feedback.textContent = '¡Correcto! El EPS (espuma interior) absorbe gran parte del impacto.';
        feedback.style.color = '#adffbd';
      } else {
        feedback.textContent = 'Casi — la respuesta correcta es B) El interior (EPS). La carcasa distribuye la energía pero el EPS la absorbe.';
        feedback.style.color = '#ffd2d2';
      }
    });
  });

  // Descargar volante (simula descarga)
  document.getElementById('download-pdf').addEventListener('click', (e)=>{
    e.preventDefault();
    const content = `
      <html><body style="font-family: Arial; padding:40px;">
      <h1>Volante - Usa la cabeza, usa casco</h1>
      <p>Protege tu vida: usa casco homologado y bien ajustado. Información local integrada.</p>
      <p>Fuente: material municipal y WHO/CDC</p>
      </body></html>`;
    const w = window.open('', '_blank');
    w.document.write(content);
    w.document.close();
  });

  // NUEVO: Animaciones para sección "Cómo ajustar tu casco"
  const playButtons = document.querySelectorAll('.step-card .play');
  const stepInfo = document.getElementById('step-info');

  playButtons.forEach(btn => {
    btn.addEventListener('click', (e) => {
      const step = btn.dataset.step;
      activateStep(step);
    });
  });

  function activateStep(step){
    // Limpiar clases animate
    document.querySelectorAll('.step-card').forEach(card => card.classList.remove('animate'));
    const card = document.querySelector(`.step-card[data-step="${step}"]`);
    if(!card) return;
    card.classList.add('animate');

    // Texto explicativo dinámico
    let text = '';
    switch(step){
      case 'posicion':
        text = '<strong>Posición:</strong> Coloca el casco nivelado sobre la frente. La visera no debe bloquear la vista; la frente debe tocar ligeramente el borde interior del casco.';
        break;
      case 'correa':
        text = '<strong>Correa:</strong> Abrocha la correa y ajústala bajo la mandíbula. Debe quedar firme pero cómodo. Evita que la correa esté torcida.';
        break;
      case 'dos-dedos':
        text = '<strong>Prueba de dos dedos:</strong> Coloca dos dedos entre la correa y la mandíbula. Si entran muchos más, aprieta. Si no entra ninguno, afloja un poco.';
        break;
      case 'movimiento':
        text = '<strong>Movimiento:</strong> Con el casco puesto, mueve la cabeza hacia adelante/atrás y a los lados. El casco no debe desplazarse más de unos pocos milímetros. Si se mueve, revisa talla o ajuste.';
        break;
      default:
        text = '<strong>Haz clic en un paso</strong> para ver la animación y la explicación detallada.';
    }
    stepInfo.innerHTML = text;

    // Quitar la animación después de 1s para permitir re-play
    setTimeout(()=> card.classList.remove('animate'), 900);
  }

  // Accesibilidad: permitir foco y Enter on buttons
  document.querySelectorAll('.step-card .play').forEach(btn=>{
    btn.addEventListener('keyup', (e) => {
      if(e.key === 'Enter' || e.key === ' ') btn.click();
    });
  });
});
