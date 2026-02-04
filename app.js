const producto = {
  nombre: "Audífonos A9 PRO con Pantalla",
  descripcionCorta: "Tecnología, estilo y potencia con enfoque animalista.",
  descripcionLarga: [
    "Estas son sus características:",
    "✅ Bluetooth 5.4 ultra estable",
    "✅ Cancelación de ruido ANC/ENC para llamadas claras",
    "✅ Pantalla táctil inteligente en el estuche",
    "✅ Sonido Hi-Fi estéreo",
    "✅ Hasta 40 horas de batería",
    "✅ Antisalpicaduras",
    "✅ Compatible con iOS, Android y más",
    "📦 Incluye estuche con pantalla, cable tipo C, almohadillas y cordón.",
    "Tecnología, estilo y potencia en un solo producto."
  ],
  precio: 60000,
  fotos: ["foto1.jpg","foto2.jpg","foto3.jpg"],
  whatsapp: "573178094453"
};

function formatoCOP(valor){
  return new Intl.NumberFormat("es-CO",{
    style:"currency",
    currency:"COP",
    maximumFractionDigits:0
  }).format(valor);
}

document.getElementById("productName").textContent = producto.nombre;
document.getElementById("productShort").textContent = producto.descripcionCorta;
document.getElementById("productPrice").textContent = formatoCOP(producto.precio);
document.getElementById("year").textContent = new Date().getFullYear();

const mainPhoto = document.getElementById("mainPhoto");
const thumbs = document.getElementById("thumbs");
const gallery = document.getElementById("gallery");

producto.fotos.forEach(foto=>{
  // miniaturas
  const t = document.createElement("div");
  t.className="thumb";
  t.innerHTML=`<img src="${foto}">`;
  t.onclick=()=>mainPhoto.src=foto;
  thumbs.appendChild(t);

  // galería
  const g = document.createElement("img");
  g.src=foto;
  g.onclick=()=>mainPhoto.src=foto;
  gallery.appendChild(g);
});

// descripción larga
document.getElementById("productLong").innerHTML =
  producto.descripcionLarga.map(t=>`<p>${t}</p>`).join("");

document.getElementById("buyBtn").onclick=()=>{
  const msg=`Hola, quiero comprar ${producto.nombre} por ${formatoCOP(producto.precio)}`;
  window.open(`https://wa.me/${producto.whatsapp}?text=${encodeURIComponent(msg)}`);
};

document.getElementById("orderForm").onsubmit=e=>{
  e.preventDefault();
  const d=new FormData(e.target);
  const msg=`Pedido:
Producto: ${producto.nombre}
Cantidad: ${d.get("cantidad")}
Nombre: ${d.get("nombre")}
WhatsApp: ${d.get("whatsapp")}
Ciudad: ${d.get("ciudad")}
Dirección: ${d.get("direccion")}`;
  window.open(`https://wa.me/${producto.whatsapp}?text=${encodeURIComponent(msg)}`);
};
