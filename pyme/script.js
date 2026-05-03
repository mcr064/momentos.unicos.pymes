const productos = {
  cuadro: {
    nombre: "Cuadros personalizados",
    descripcion: "Convierte tus fotos en cuadros únicos.",
    imagenes: ["img/cuadro1.jpeg","img/cuadro2.jpeg","img/cuadro3.jpeg"]
  },

  kerjin: {
    nombre: "Kerjin diseños",
    descripcion: "Diseños modernos y creativos.",
    imagenes: ["img/kerjin1.jpeg","img/kerjin2.jpeg"]
  },

  juan: {
    nombre: "Detalles personalizados",
    descripcion: "Regalos con valor emocional.",
    imagenes: ["img/juan1.jpeg","img/juan2.jpeg"]
  },

  vela: {
    nombre: "Velas personalizadas",
    descripcion: "Ambientes únicos y elegantes.",
    imagenes: ["img/vela1.jpeg","img/vela2.jpeg"]
  }
};

function abrirModal(tipo){
  const modal = document.getElementById("modal");
  const contenido = document.getElementById("modalContenido");

  const p = productos[tipo];

  let imgs = "";
  p.imagenes.forEach(i=>{
    imgs += `<img src="${i}" class="modal-img">`;
  });

  contenido.innerHTML = `
    <h2>${p.nombre}</h2>
    <p>${p.descripcion}</p>

    <div class="modal-galeria">
      ${imgs}
    </div>

    <a class="btn-wsp" href="https://wa.me/569XXXXXXXX" target="_blank">
      Pedir por WhatsApp
    </a>
  `;

  modal.style.display = "flex";
}

function cerrarModal(){
  document.getElementById("modal").style.display = "none";
}

document.getElementById("buscadorInput").addEventListener("keyup", function(){
  let v = this.value.toLowerCase();
  document.querySelectorAll(".item").forEach(i=>{
    i.style.display = i.dataset.nombre.toLowerCase().includes(v) ? "block" : "none";
  });
});