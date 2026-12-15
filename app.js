/* =========================================================
   CAAP arquitectura — lógica de la web (todas las páginas)
   1) Pega aquí la URL de tu Apps Script (termina en /exec)
   ========================================================= */
const API_URL = "https://script.google.com/macros/s/AKfycbzu7F8wj6IrWsVSOBuSeJf-SnDlDeAgw64slPtwbZk9fOSpUcrTJLJE6ghAoSj9GkNJ/exec";

/* Contenido inicial (se usa hasta que guardes desde el panel) */
const DEF = {
  config: {
    marca: "CAAP", submarca: "ARQUITECTURA",
    portada_etiqueta: "Arq. Carla Ascue Portal · Lima, Perú",
    portada_titulo: "Arquitectura que mejora tu forma de vivir",
    portada_texto: "Diseñamos viviendas, interiores y espacios comerciales funcionales, desde la primera idea hasta la entrega de obra.",
    portada_boton: "Ver proyectos",
    inicio_etiqueta: "Nuestra filosofía",
    inicio_frase: "Creemos en una arquitectura funcional y honesta, hecha a la medida de quienes la habitan y pensada para durar.",
    inicio_dest_titulo: "Proyectos destacados",
    cta_titulo: "¿Tienes un proyecto en mente?", cta_texto: "Conversemos. Te acompañamos desde la primera idea hasta la entrega.",
    titulo_proyectos: "Proyectos", proy_intro: "Obras diseñadas y culminadas por nuestro estudio en Lima.",
    titulo_servicios: "Servicios", serv_intro: "Te acompañamos en cada etapa: diseño, trámites y obra.",
    titulo_proceso: "Cómo trabajamos",
    p1t: "Reunión inicial", p1d: "Conocemos tu idea, el terreno o espacio, tus necesidades y tu presupuesto.",
    p2t: "Propuesta", p2d: "Presentamos el anteproyecto con la distribución y las primeras imágenes 3D.",
    p3t: "Proyecto final", p3d: "Desarrollamos planos, especificaciones y el expediente para la licencia.",
    p4t: "Obra y entrega", p4d: "Acompañamos la construcción hasta entregarte tu espacio terminado.",
    titulo_faq: "Preguntas frecuentes", faq_intro: "Resolvemos las dudas más comunes antes de empezar tu proyecto.",
    titulo_contacto: "Escríbenos", contacto_texto: "Cuéntanos sobre tu proyecto y te responderemos a la brevedad.",
    nos_etiqueta: "Nosotros", nos_titulo: "Arq. Carla Ascue Portal",
    nos_texto1: "Arquitecta colegiada (CAP N.° 00000) y fundadora de CAAP arquitectura, con experiencia en proyectos residenciales, comerciales y de interiorismo en Lima.",
    nos_texto2: "Promovemos una arquitectura funcional, pensada para mejorar la calidad de vida de las personas, con trato cercano, presupuesto transparente y acompañamiento en cada trámite.",
    c1n: "8+", c1t: "años de experiencia", c2n: "40+", c2t: "obras culminadas", c3n: "15+", c3t: "distritos de Lima",
    pie_texto: "Estudio de arquitectura en Lima. Diseño, interiorismo, trámites y obra.",
    seo_descripcion: "Arquitecta en Lima: diseño de casas, edificios multifamiliares, interiorismo, remodelaciones y licencias de edificación. Cotiza tu proyecto con CAAP arquitectura.",
    ciudad: "Lima", zonas: "Lima, Surco, La Molina, Miraflores, San Isidro, San Borja, Barranco, Jesús María",
    whatsapp: "51999999999", telefono: "999 999 999", correo: "contacto@caaparquitectura.com", ubicacion: "Lima, Perú",
    horario: "Lunes a sábado · 9:00 a. m. – 6:00 p. m.",
    instagram: "https://instagram.com/", facebook: "https://facebook.com/", linkedin: "https://linkedin.com/",
    fuente_titulos: "Archivo", fuente_textos: "Archivo", tam_portada: "64", tam_titulos: "64", tam_texto: "16",
    color_principal: "#0b2a52", color_acento: "#1f8fcf", color_panel: "#f4f6f8",
    fotos_portada: [
      { u: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1800&q=80", f: "50% 50%" },
      { u: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1800&q=80", f: "50% 50%" },
      { u: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1800&q=80", f: "50% 50%" }],
    foto_nosotros: [{ u: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1000&q=80", f: "50% 50%" }]
  },
  servicios: [
    { titulo: "Diseño arquitectónico", descripcion: "Viviendas unifamiliares, multifamiliares y locales comerciales, del anteproyecto a los planos finales." },
    { titulo: "Interiorismo", descripcion: "Diseño de interiores, mobiliario a medida, iluminación y acabados con renders realistas." },
    { titulo: "Remodelación", descripcion: "Renovamos y ampliamos casas, departamentos y oficinas aprovechando cada metro." },
    { titulo: "Licencias y trámites", descripcion: "Expediente técnico, licencia de edificación, conformidad de obra y declaratoria de fábrica." },
    { titulo: "Modelado 3D", descripcion: "Visualiza tu proyecto antes de construir con imágenes fotorrealistas y recorridos." },
    { titulo: "Supervisión de obra", descripcion: "Acompañamiento técnico para cumplir diseño, plazos y presupuesto." }],
  faq: [
    { pregunta: "¿Cuánto cuesta un proyecto de arquitectura?", respuesta: "Depende del área, el tipo de proyecto y el nivel de detalle. Después de una primera reunión te enviamos una cotización clara y sin compromiso." },
    { pregunta: "¿Cuánto tiempo toma el diseño?", respuesta: "Una vivienda unifamiliar suele tomar entre 4 y 8 semanas de diseño, según la complejidad y las revisiones." },
    { pregunta: "¿Se encargan de la licencia municipal?", respuesta: "Sí. Preparamos el expediente técnico completo y hacemos el seguimiento del trámite ante la municipalidad." },
    { pregunta: "¿Trabajan fuera de Lima?", respuesta: "Sí, desarrollamos proyectos en otras ciudades del Perú con reuniones virtuales y visitas programadas." },
    { pregunta: "¿Puedo ver mi proyecto en 3D antes de construir?", respuesta: "Claro. Todos nuestros proyectos incluyen modelado 3D y renders para que decidas con seguridad." }],
  proyectos: [
    { titulo: "Casa Los Álamos", categoria: "Residencial", ubicacion: "La Molina, Lima, Perú", anio: "2024", area: "320 m²", estado: "Culminado", detalle: "Vivienda unifamiliar · 2 niveles · 4 dormitorios", descripcion: "Vivienda de dos niveles con espacios sociales integrados, grandes ventanales y un jardín interior que ilumina toda la casa.\n\nLa piscina y la terraza prolongan la sala hacia el exterior.", mostrar: true,
      imagenes: [{ u: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?w=1600&q=80", f: "50% 50%" }, { u: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80", f: "50% 50%" }, { u: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80", f: "50% 50%" }] },
    { titulo: "Multifamiliar Ceibos", categoria: "Residencial", ubicacion: "Jesús María, Lima, Perú", anio: "2025", area: "1 200 m²", estado: "Culminado", detalle: "Edificio de 12 pisos · departamentos de 2 y 3 dormitorios", descripcion: "Edificio multifamiliar con departamentos flat, balcones con jardineras y áreas comunes en azotea.", mostrar: true,
      imagenes: [{ u: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=1600&q=80", f: "50% 50%" }, { u: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1600&q=80", f: "50% 50%" }] },
    { titulo: "Oficinas Nexo", categoria: "Comercial", ubicacion: "San Isidro, Lima, Perú", anio: "2023", area: "180 m²", estado: "Culminado", detalle: "Remodelación integral de oficinas", descripcion: "Oficinas corporativas de planta libre con salas acristaladas y máximo aprovechamiento de la luz natural.", mostrar: true,
      imagenes: [{ u: "https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80", f: "50% 50%" }] },
    { titulo: "Casa Patio", categoria: "Remodelación", ubicacion: "Miraflores, Lima, Perú", anio: "2022", area: "210 m²", estado: "Culminado", detalle: "Ampliación a tres niveles con patio central", descripcion: "Remodelación y ampliación de una vivienda existente, ganando un tercer nivel y un patio central iluminado.", mostrar: true,
      imagenes: [{ u: "https://images.unsplash.com/photo-1613490493576-7fde63acd811?w=1600&q=80", f: "50% 50%" }, { u: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?w=1600&q=80", f: "50% 50%" }] }]
};

const FUENTES = ["Archivo", "Montserrat", "Poppins", "Inter", "Raleway", "Outfit", "Manrope", "DM Sans", "Work Sans", "Josefin Sans", "Lato", "Playfair Display", "Cormorant Garamond", "Lora", "Libre Baskerville", "Bodoni Moda"];

{
/* ---------- utilidades ---------- */
const $ = id => document.getElementById(id);
const $$ = s => [...document.querySelectorAll(s)];
const PAG = document.body.dataset.page;
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const copia = o => JSON.parse(JSON.stringify(o));
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const VACIO = "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 4 3'><rect width='4' height='3' fill='%23dde4ec'/></svg>";
const ss = { get: k => { try { return sessionStorage.getItem(k); } catch (e) { return null; } }, set: (k, v) => { try { sessionStorage.setItem(k, v); } catch (e) {} }, del: k => { try { sessionStorage.removeItem(k); } catch (e) {} } };
const fotos = v => { if (Array.isArray(v)) return v; try { const a = JSON.parse(v || "[]"); return Array.isArray(a) ? a : []; } catch (e) { return []; } };
const slug = s => String(s || "proyecto").normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "proyecto";
function urlImg(u, w = 1600) {
  u = String(u || "").trim();
  if (!u) return VACIO;
  if (/^[\w-]{25,}$/.test(u)) return `https://drive.google.com/thumbnail?id=${u}&sz=w${w}`;
  const m = u.match(/drive\.google\.com\/.*(?:\/d\/|[?&]id=)([\w-]{25,})/);
  return m ? `https://drive.google.com/thumbnail?id=${m[1]}&sz=w${w}` : u;
}
const img = (x, w, extra = "") => `<img src="${esc(urlImg(x && x.u, w))}" style="object-position:${esc((x && x.f) || "50% 50%")}" ${extra}>`;

let D = copia(DEF), filtro = "Todos", token = ss.get("caap_token") || "", sucio = false;

/* ---------- datos ---------- */
function normalizar() {
  D.config = { ...DEF.config, ...D.config };
  D.config.fotos_portada = fotos(D.config.fotos_portada);
  D.config.foto_nosotros = fotos(D.config.foto_nosotros);
  D.proyectos.forEach(p => { p.imagenes = fotos(p.imagenes); p.mostrar = p.mostrar !== false && p.mostrar !== "NO"; });
}
const CACHE = "caap_datos_v1";
const leerCacheTxt = () => { try { return localStorage.getItem(CACHE); } catch (e) { return null; } };
const guardarCache = d => { try { localStorage.setItem(CACHE, JSON.stringify(d)); } catch (e) {} };
async function traer() {
  try {
    const ctl = new AbortController(); setTimeout(() => ctl.abort(), 9000);
    const d = await (await fetch(API_URL + "?t=" + Date.now(), { signal: ctl.signal })).json();
    if (d && d.config && Object.keys(d.config).length) return { config: d.config, servicios: d.servicios || [], faq: d.faq || [], proyectos: d.proyectos || [] };
  } catch (e) { console.warn("No se pudo leer Apps Script.", e); }
  return null;
}
/* Carga rápida: muestra al instante la última versión guardada en este navegador
   y en segundo plano pregunta a Apps Script si hay cambios. */
let desdeCache = false;
async function cargar() {
  desdeCache = false;
  if (API_URL) {
    const t = leerCacheTxt();
    if (t) { try { D = JSON.parse(t); desdeCache = true; } catch (e) {} }
    if (!desdeCache) { const d = await traer(); if (d) { D = d; guardarCache(d); } }
  }
  const b = token && ss.get("caap_borrador");
  if (b) { try { D = JSON.parse(b); sucio = true; } catch (e) {} }
  normalizar();
}
async function actualizarEnSegundoPlano() {
  if (!API_URL || !desdeCache) return;
  const d = await traer(); if (!d) return;
  const nuevo = JSON.stringify(d);
  if (nuevo === leerCacheTxt()) return;          // sin cambios
  guardarCache(d);
  if (document.body.classList.contains("adm") || sucio) return;
  fundido(document.querySelector("main"), () => { D = d; normalizar(); pintar(); animar(false); });
}
const visibles = () => D.proyectos.map((p, i) => ({ p, i })).filter(o => o.p.mostrar);
function slugs() { const usados = {}; return D.proyectos.map(p => { let s = slug(p.titulo); if (usados[s]) s += "-" + (++usados[s]); else usados[s] = 1; return s; }); }

/* ---------- pintar (partes comunes) ---------- */
let fuentesCargadas = "";
function diseno() {
  const c = D.config, r = document.documentElement.style;
  r.setProperty("--azul", c.color_principal || "#0b2a52");
  r.setProperty("--celeste", c.color_acento || "#1f8fcf");
  r.setProperty("--gris", c.color_panel || "#f4f6f8");
  r.setProperty("--ft", `'${c.fuente_titulos}'`);
  r.setProperty("--fb", `'${c.fuente_textos}'`);
  r.setProperty("--t-portada", (+c.tam_portada || 64) + "px");
  r.setProperty("--t-titulos", (+c.tam_titulos || 64) + "px");
  r.setProperty("--t-texto", (+c.tam_texto || 16) + "px");
  const fams = [...new Set([c.fuente_titulos, c.fuente_textos])].filter(Boolean), key = fams.join("|");
  if (key !== fuentesCargadas) {
    fuentesCargadas = key;
    $("fuentes").href = "https://fonts.googleapis.com/css2?" + fams.map(f => "family=" + f.replace(/ /g, "+") + ":wght@300;400;500;600;700;800").join("&") + "&display=swap";
  }
}
function textos() {
  const c = D.config;
  $$("[data-t]").forEach(el => {
    const v = c[el.dataset.t]; if (v === undefined) return;
    if (el.hasAttribute("data-frase")) el.innerHTML = String(v).split(/\s+/).filter(Boolean).map(w => `<span class="w">${esc(w)}</span>`).join("");
    else el.textContent = v;
  });
  const wsp = `https://wa.me/${String(c.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent("Hola, vi su web y quisiera información sobre un proyecto.")}`;
  $$("[data-wsp]").forEach(a => a.href = wsp);
  $$("[data-mail]").forEach(a => a.href = "mailto:" + c.correo);
  $$("[data-red]").forEach(a => { const u = c[a.dataset.red]; a.href = u || "#"; a.hidden = !u; });
  $$("[data-servicios]").forEach(s => { const v = s.value; s.innerHTML = `<option value="">Servicio de interés</option>` + D.servicios.map(x => `<option>${esc(x.titulo)}</option>`).join(""); s.value = v; });
  $("anio").textContent = new Date().getFullYear();
}
const filaServ = (s, i) => `<div class="fila animup"><span class="num">${String(i + 1).padStart(2, "0")}</span><h3>${esc(s.titulo)}</h3><p>${esc(s.descripcion)}</p></div>`;
const tarjeta = ({ p, i }, S) => `<a href="proyecto.html?p=${S[i]}"><div class="img">${img(p.imagenes[0], 900, `alt="${esc(p.titulo)}" loading="lazy" decoding="async" data-px`)}</div><h3>${esc(p.titulo)}</h3><small>${esc(p.ubicacion)}</small></a>`;

/* ---------- pintar (cada página) ---------- */
let slideAct = 0;
const P = {
  inicio() {
    const f = D.config.fotos_portada.length ? D.config.fotos_portada : [{ u: "" }];
    if (slideAct >= f.length) slideAct = 0;
    $("slides").innerHTML = f.map((x, i) => img(x, 1920, `class="slide${i === slideAct ? " on" : ""}" alt="${esc(D.config.portada_titulo)}" ${i ? 'loading="lazy"' : 'fetchpriority="high"'}`)).join("");
    $("puntos").innerHTML = f.length > 1 ? f.map((_, i) => `<button class="${i === slideAct ? "on" : ""}" data-i="${i}" aria-label="Imagen ${i + 1}"></button>`).join("") : "";
    const S = slugs();
    $("dest").innerHTML = visibles().slice(0, 3).map(o => tarjeta(o, S)).join("") || `<div class="vacio">Pronto agregaremos proyectos.</div>`;
    $("servCorto").innerHTML = D.servicios.slice(0, 3).map(filaServ).join("");
  },
  proyectos() {
    const vis = visibles(), S = slugs();
    const cats = ["Todos", ...new Set(vis.map(o => o.p.categoria).filter(Boolean))];
    if (!cats.includes(filtro)) filtro = "Todos";
    $("filtros").innerHTML = cats.length > 2 ? cats.map(c => `<button class="${c === filtro ? "on" : ""}" data-c="${esc(c)}">${esc(c)}</button>`).join("") : "";
    const L = vis.filter(o => filtro === "Todos" || o.p.categoria === filtro);
    $("lista").innerHTML = L.map(({ p, i }) => `<article class="proy">
      <a class="proy-img" href="proyecto.html?p=${S[i]}" aria-label="${esc(p.titulo)}">${p.categoria ? `<span class="tag">${esc(p.categoria)}</span>` : ""}${img(p.imagenes[0], 1200, `alt="${esc(p.titulo)} – ${esc(p.ubicacion)}" loading="lazy" decoding="async" data-px`)}</a>
      <div class="proy-info"><h3>${esc(p.titulo)}</h3><div class="lugar">${esc(p.ubicacion)}</div>
        <div class="det">${esc(p.detalle)}${p.area ? `<br>Área: ${esc(p.area)}` : ""}</div>
        <a class="btn gris" href="proyecto.html?p=${S[i]}">Ver proyecto</a></div></article>`).join("") || `<div class="vacio">Pronto agregaremos proyectos.</div>`;
  },
  proyecto() {
    const S = slugs(), vis = visibles(), h = new URLSearchParams(location.search).get("p") || decodeURIComponent(location.hash.slice(1));
    let k = S.indexOf(h); if (k < 0 || !D.proyectos[k].mostrar && !document.body.classList.contains("adm")) k = vis.length ? vis[0].i : -1;
    if (k < 0) { $("bTit").textContent = "Proyecto no encontrado"; return; }
    const p = D.proyectos[k]; act = p;
    seoPagina(`${p.titulo} – ${p.categoria || "Proyecto"} en ${p.ubicacion || "Lima"} | ${D.config.marca} arquitectura`,
      (p.descripcion || p.detalle || "").replace(/\s+/g, " ").slice(0, 155), "proyecto.html?p=" + S[k], p.imagenes[0]);
    const b = p.imagenes[0] || {}; $("bImg").src = urlImg(b.u, 1920); $("bImg").style.objectPosition = b.f || "50% 50%"; $("bImg").alt = p.titulo;
    const s = (id, v) => $(id).textContent = v || "—";
    s("bCat", p.categoria); s("bTit", p.titulo); s("bUbi", p.ubicacion); s("fArea", p.area); s("fAnio", p.anio); s("fEst", p.estado); s("fTipo", p.categoria);
    $("fDesc").textContent = p.descripcion || p.detalle || "";
    $("galeria").innerHTML = p.imagenes.map((x, i) => `<button class="g" data-v="${i}" aria-label="Ampliar foto ${i + 1}">${img(x, 1400, `alt="${esc(p.titulo)} – foto ${i + 1}" loading="lazy" decoding="async" data-px`)}</button>`).join("");
    const pos = vis.findIndex(o => o.i === k), otros = [1, 2].map(n => vis[(pos + n + vis.length) % vis.length]).filter(o => o && o.i !== k);
    $("otros").innerHTML = [...new Map(otros.map(o => [o.i, o])).values()].map(o => tarjeta(o, S)).join("");
  },
  servicios() {
    $("servLista").innerHTML = D.servicios.map(filaServ).join("");
    const c = D.config;
    $("pasos").innerHTML = [1, 2, 3, 4].filter(n => c["p" + n + "t"]).map(n => `<div class="paso animup"><b>0${n}</b><h3>${esc(c["p" + n + "t"])}</h3><p>${esc(c["p" + n + "d"])}</p></div>`).join("");
  },
  nosotros() { $("nosImg").innerHTML = img(D.config.foto_nosotros[0], 1200, `alt="${esc(D.config.nos_titulo)}" data-px`); },
  preguntas() { $("listaFaq").innerHTML = D.faq.map(f => `<details class="pq animup"><summary>${esc(f.pregunta)}</summary><p>${esc(f.respuesta)}</p></details>`).join(""); },
  contacto() {}
};
let act = null;
/* ---------- SEO: título, descripción, enlace canónico y datos para Google ---------- */
const BASE = (document.querySelector('link[rel="canonical"]')?.href || location.href).replace(/[^/]*$/, "");
function meta(sel, attr, val) { let m = document.querySelector(sel); if (!m) { m = document.createElement("meta"); m.setAttribute(attr.split("=")[0], attr.split("=")[1]); document.head.appendChild(m); } m.content = val; }
function seoPagina(titulo, desc, ruta, foto) {
  if (titulo) document.title = titulo;
  if (desc) { meta('meta[name="description"]', "name=description", desc); meta('meta[property="og:description"]', "property=og:description", desc); }
  if (titulo) meta('meta[property="og:title"]', "property=og:title", titulo);
  if (ruta !== undefined) { const l = document.querySelector('link[rel="canonical"]'); if (l) l.href = BASE + ruta; }
  if (foto && foto.u) meta('meta[property="og:image"]', "property=og:image", urlImg(foto.u, 1200));
}
const TITULOS = {
  inicio: c => [`${c.marca} arquitectura | ${c.nos_titulo} – Arquitecta en ${c.ciudad || "Lima"}`, c.seo_descripcion],
  proyectos: c => [`${c.titulo_proyectos} de arquitectura en ${c.ciudad || "Lima"} | ${c.marca} arquitectura`, c.proy_intro],
  servicios: c => [`${c.titulo_servicios} de arquitectura en ${c.ciudad || "Lima"} | ${c.marca} arquitectura`, c.serv_intro],
  nosotros: c => [`${c.nos_titulo} | ${c.marca} arquitectura`, c.nos_texto1],
  preguntas: c => [`${c.titulo_faq} | ${c.marca} arquitectura`, c.faq_intro],
  contacto: c => [`Contacto | ${c.marca} arquitectura – Arquitecta en ${c.ciudad || "Lima"}`, c.contacto_texto]
};
function datosEstructurados() {
  const c = D.config, redes = [c.instagram, c.facebook, c.linkedin].filter(u => u && !/^https?:\/\/(www\.)?(instagram|facebook|linkedin)\.com\/?$/.test(u));
  const ld = {
    "@context": "https://schema.org", "@type": "ProfessionalService", "@id": BASE + "#estudio",
    name: `${c.marca} arquitectura`, description: c.seo_descripcion || c.portada_texto, url: BASE,
    telephone: "+" + String(c.whatsapp).replace(/\D/g, ""), email: c.correo,
    image: c.fotos_portada[0] ? urlImg(c.fotos_portada[0].u, 1200) : undefined,
    address: { "@type": "PostalAddress", addressLocality: c.ciudad || "Lima", addressRegion: "Lima", addressCountry: "PE" },
    areaServed: (c.zonas || c.ciudad || "Lima").split(",").map(s => s.trim()).filter(Boolean),
    founder: { "@type": "Person", name: String(c.nos_titulo).replace(/^Arq\.?\s*/i, ""), jobTitle: "Arquitecta" },
    sameAs: redes.length ? redes : undefined,
    makesOffer: D.servicios.map(s => ({ "@type": "Offer", itemOffered: { "@type": "Service", name: s.titulo, description: s.descripcion } }))
  };
  let el = document.getElementById("ld-estudio");
  if (!el) { el = document.createElement("script"); el.type = "application/ld+json"; el.id = "ld-estudio"; document.head.appendChild(el); }
  el.textContent = JSON.stringify(ld);
  document.querySelectorAll('script[type="application/ld+json"]:not(#ld-estudio)').forEach(s => s.remove());
}
function seo() {
  const c = D.config, t = TITULOS[PAG];
  if (t) { const [ti, de] = t(c); seoPagina(ti, (de || "").replace(/\s+/g, " ").slice(0, 155), PAG === "inicio" ? "" : PAG + ".html", PAG === "inicio" ? c.fotos_portada[0] : undefined); }
  datosEstructurados();
}
function pintar() { diseno(); textos(); (P[PAG] || (() => {}))(); seo(); }

/* ---------- animaciones suaves (GSAP + ScrollTrigger + scroll con inercia) ---------- */
let ctx = null, lenis = null;
const hayGsap = () => !!(window.gsap && window.ScrollTrigger);
const MOV = reduce ? 0 : 1;   // con "reducir movimiento" se mantienen los fundidos, sin desplazamientos
const SUAVE = "power1.out", SUAVE_IO = "sine.inOut";
function scrollSuave(on) {
  if (!window.Lenis || reduce || !hayGsap()) return;
  if (on && !lenis) {
    lenis = new Lenis({ duration: 1.5, easing: t => 1 - Math.pow(1 - t, 3), smoothWheel: true });
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(t => lenis && lenis.raf(t * 1000));
    gsap.ticker.lagSmoothing(0);
  } else if (!on && lenis) { lenis.destroy(); lenis = null; }
}
const pausarScroll = p => { if (lenis) p ? lenis.stop() : lenis.start(); };
const subir = (y = 0) => lenis ? lenis.scrollTo(y, { immediate: true }) : scrollTo(0, y);

function animar(entrada) {
  if (ctx) { ctx.revert(); ctx = null; }
  if (!hayGsap() || document.body.classList.contains("adm")) return;
  const G = gsap; G.registerPlugin(ScrollTrigger);
  const una = el => ({ trigger: el, start: "top 90%", once: true });   // se anima una sola vez, no desaparece al subir
  ctx = G.context(() => {
    if (entrada) G.from("[data-entra]", { opacity: 0, y: 18 * MOV, duration: 1.8, ease: SUAVE, stagger: .2, delay: .75 });
    G.utils.toArray(".animup").forEach(el => G.from(el, { opacity: 0, y: 28 * MOV, duration: 1.9, ease: SUAVE, scrollTrigger: una(el) }));
    G.utils.toArray(".proy").forEach(el => {
      const tl = G.timeline({ scrollTrigger: una(el) });
      tl.from(el, { opacity: 0, y: 30 * MOV, duration: 2, ease: SUAVE })
        .from(el.querySelector(".proy-img"), { clipPath: MOV ? "inset(0% 0% 14% 0%)" : "inset(0% 0% 0% 0%)", duration: 2.2, ease: SUAVE_IO }, 0)
        .from(el.querySelectorAll(".proy-info > *"), { opacity: 0, y: 14 * MOV, stagger: .16, duration: 1.6, ease: SUAVE }, .5);
    });
    G.utils.toArray(".dest > a").forEach((el, i) => G.from(el, { opacity: 0, y: 30 * MOV, duration: 2, delay: (i % 3) * .22, ease: SUAVE, scrollTrigger: una(el) }));
    if (MOV) G.utils.toArray("[data-px]").forEach(im => { if (!im.closest(".hero")) G.fromTo(im, { yPercent: -6 }, { yPercent: 6, ease: "none", scrollTrigger: { trigger: im.parentElement, start: "top bottom", end: "bottom top", scrub: 1.5 } }); });
    G.utils.toArray(".revela").forEach(el => G.from(el, { clipPath: MOV ? "inset(10% 0% 10% 0%)" : "inset(0% 0% 0% 0%)", opacity: 0, duration: 2.4, ease: SUAVE_IO, delay: entrada ? .7 : 0 }));
    G.utils.toArray("[data-frase]").forEach(el => G.fromTo(el.querySelectorAll(".w"), { opacity: .15 }, { opacity: 1, stagger: .05, ease: "none", scrollTrigger: { trigger: el, start: "top 85%", end: "bottom 50%", scrub: 1.5 } }));
    G.utils.toArray(".galeria .g").forEach(el => G.from(el, { opacity: 0, y: 30 * MOV, duration: 2, ease: SUAVE, scrollTrigger: una(el) }));
    if ($("hero") && MOV) G.to("#hero .hero-txt", { yPercent: -20, opacity: .2, ease: "none", scrollTrigger: { trigger: "#hero", start: "top top", end: "bottom top", scrub: 1.5 } });
    if ($("banner") && MOV) {
      G.fromTo("#bImg", { scale: 1.12 }, { scale: 1, ease: "none", scrollTrigger: { trigger: "#banner", start: "top top", end: "bottom top", scrub: 1.5 } });
      G.to("#banner .txt", { yPercent: -30, opacity: 0, ease: "none", scrollTrigger: { trigger: "#banner", start: "top top", end: "80% top", scrub: 1.5 } });
    }
    G.utils.toArray(".cuenta").forEach(el => {
      const m = el.textContent.match(/^(\D*)(\d+)(.*)$/); if (!m) return;
      const o = { v: 0 };
      G.to(o, { v: +m[2], duration: 2.6, ease: "power1.out", scrollTrigger: una(el), onUpdate: () => el.textContent = m[1] + Math.round(o.v) + m[3] });
    });
  });
  addEventListener("load", () => ScrollTrigger.refresh(), { once: true });
}
/* cambia el contenido de un bloque con un fundido (sin saltos) */
function fundido(el, cambiar) {
  if (!hayGsap() || !el) { cambiar(); return; }
  gsap.to(el, { opacity: 0, duration: .7, ease: "sine.inOut", onComplete: () => { cambiar(); gsap.to(el, { opacity: 1, duration: 1.2, ease: "sine.inOut" }); } });
}

/* ---------- transición entre páginas: fundido suave ---------- */
function descubrir(cb) {
  const t = $("telon");
  if (!hayGsap()) { t.style.visibility = "hidden"; cb && cb(); return; }
  gsap.to(t, { opacity: 0, duration: 1.6, delay: .45, ease: "sine.inOut", onComplete: () => { t.style.visibility = "hidden"; } });
  setTimeout(() => cb && cb(), 900);
}
function cubrir(cb) {
  const t = $("telon"); t.style.visibility = "visible";
  if (!hayGsap()) return cb();
  pausarScroll(true);
  gsap.fromTo(t, { opacity: 0 }, { opacity: 1, duration: 1.2, ease: "sine.inOut" });
  gsap.fromTo("#telon .logo", { opacity: 0 }, { opacity: 1, duration: 1, delay: .4, ease: "sine.out", onComplete: () => setTimeout(cb, 150) });
}
document.addEventListener("click", e => {
  const a = e.target.closest("a[href]");
  if (!a || e.defaultPrevented || e.button || e.metaKey || e.ctrlKey || e.shiftKey || a.target === "_blank") return;
  const href = a.getAttribute("href"); if (!/^[\w-]+\.html([?#].*)?$/.test(href)) return;
  const u = new URL(a.href, location.href);
  if (u.pathname === location.pathname && u.search === location.search) return;   // ancla en la misma página
  e.preventDefault();
  cerrarMenu();
  cubrir(() => location.href = a.href);
});
addEventListener("pageshow", e => { if (e.persisted) { const t = $("telon"); if (window.gsap) gsap.set(t, { opacity: 0 }); t.style.visibility = "hidden"; pausarScroll(false); } });

/* ---------- cabecera, menú, portada, visor, formularios ---------- */
let ultY = 0;
addEventListener("scroll", () => {
  const y = scrollY, h = $("header");
  h.classList.toggle("sombra", y > 30);
  h.classList.toggle("oculta", y > ultY && y > 400 && !$("menu").classList.contains("on"));
  ultY = y;
}, { passive: true });
function cerrarMenu() { $("menu").classList.remove("on"); $("hamb").classList.remove("x"); document.body.style.overflow = ""; pausarScroll(false); }
$("hamb").onclick = () => {
  const on = !$("menu").classList.contains("on");
  if (!on) return cerrarMenu();
  $("menu").classList.add("on"); $("hamb").classList.add("x"); document.body.style.overflow = "hidden"; pausarScroll(true);
  if (hayGsap()) gsap.from("#menu a", { y: 18 * MOV, opacity: 0, stagger: .1, duration: 1.3, delay: .35, ease: SUAVE });
};

function irSlide(n) {
  const s = $$("#slides .slide"), p = $$("#puntos button");
  if (s.length < 2) return;
  s[slideAct]?.classList.remove("on"); p[slideAct]?.classList.remove("on");
  slideAct = (n + s.length) % s.length;
  s[slideAct].classList.add("on"); p[slideAct]?.classList.add("on");
}
if ($("slides")) {
  setInterval(() => { if (!document.hidden) irSlide(slideAct + 1); }, 7000);
  $("puntos").onclick = e => { const b = e.target.closest("button"); if (b) irSlide(+b.dataset.i); };
}
if ($("filtros")) $("filtros").onclick = e => {
  const b = e.target.closest("button"); if (!b) return;
  filtro = b.dataset.c;
  $$("#filtros button").forEach(x => x.classList.toggle("on", x === b));
  fundido($("lista"), () => { P.proyectos(); animar(false); window.ScrollTrigger && ScrollTrigger.refresh(); });
};
if (PAG === "proyecto") {
  let vi = 0;
  const ver = () => { const x = act.imagenes[vi] || {}; if (hayGsap()) gsap.fromTo("#vImg", { opacity: 0, scale: .98 }, { opacity: 1, scale: 1, duration: .7, ease: SUAVE }); $("vImg").src = urlImg(x.u, 2000); $("vImg").alt = act.titulo; $("vN").textContent = `${vi + 1} / ${act.imagenes.length}`; $("vA").hidden = $("vS").hidden = act.imagenes.length < 2; };
  const mov = d => { vi = (vi + d + act.imagenes.length) % act.imagenes.length; ver(); };
  $("galeria").onclick = e => { const g = e.target.closest("[data-v]"); if (!g) return; vi = +g.dataset.v; ver(); $("visor").classList.add("on"); pausarScroll(true); };
  const cerrarVisor = () => { $("visor").classList.remove("on"); pausarScroll(false); };
  $("vC").onclick = cerrarVisor;
  $("vA").onclick = () => mov(-1); $("vS").onclick = () => mov(1);
  $("visor").onclick = e => { if (e.target.id === "visor") cerrarVisor(); };
  document.addEventListener("keydown", e => { if (!$("visor").classList.contains("on")) return; if (e.key === "Escape") cerrarVisor(); if (e.key === "ArrowRight") mov(1); if (e.key === "ArrowLeft") mov(-1); });
}

const lado = $("lado");
document.addEventListener("click", e => {
  if (e.target.closest("[data-cotizar]")) { lado.classList.add("on"); document.body.style.overflow = "hidden"; pausarScroll(true); }
  if (e.target.closest("[data-cerrar-lado]")) { lado.classList.remove("on"); document.body.style.overflow = ""; pausarScroll(false); }
});
document.addEventListener("keydown", e => { if (e.key === "Escape") { lado.classList.remove("on"); document.body.style.overflow = ""; cerrarMenu(); } });
$$("[data-form]").forEach(f => f.onsubmit = e => {
  e.preventDefault();
  const v = Object.fromEntries(new FormData(f));
  const t = `Hola, soy ${v.nombre} (cel. ${v.celular}${v.correo ? ", " + v.correo : ""}).\nServicio: ${v.servicio || "-"}\nMe enteré por: ${v.como || "-"}\n${v.mensaje || ""}`;
  const a = document.createElement("a");
  a.href = `https://wa.me/${String(D.config.whatsapp).replace(/\D/g, "")}?text=${encodeURIComponent(t)}`;
  a.target = "_blank"; a.rel = "noopener"; document.body.appendChild(a); a.click(); a.remove();
});

/* =========================================================
   PANEL DE ADMINISTRADOR
   Se abre con  pagina.html#admin  o tocando 3 veces el © del pie
   ========================================================= */
let tab = ss.get("caap_tab") || "textos";
async function api(body) { const r = await fetch(API_URL, { method: "POST", body: JSON.stringify(body) }); return r.json(); }

function pedirAcceso(msg) {
  if (document.body.classList.contains("adm")) return;
  if (token) return abrirPanel();
  $("loginNota").textContent = API_URL ? "Ingresa la contraseña para editar la web." : "Modo demo: escribe cualquier contraseña para probar el panel.";
  $("loginErr").textContent = msg || ""; $("clave").value = "";
  $("login").classList.add("on"); setTimeout(() => $("clave").focus(), 50);
}
const quitarHash = () => { if (location.hash === "#admin") history.replaceState(null, "", location.pathname + location.search); };
$("loginCancel").onclick = () => { $("login").classList.remove("on"); quitarHash(); };
$("loginForm").onsubmit = async e => {
  e.preventDefault(); $("loginBtn").disabled = true; $("loginErr").textContent = "";
  try {
    if (!API_URL) token = "demo";
    else { const r = await api({ accion: "login", clave: $("clave").value }); if (!r.ok) throw new Error(r.error); token = r.token; }
    ss.set("caap_token", token); $("login").classList.remove("on"); quitarHash(); abrirPanel();
  } catch (err) { $("loginErr").textContent = err.message || "No se pudo conectar."; }
  $("loginBtn").disabled = false;
};
let toques = 0, tToque;
$("secreto").onclick = () => { toques++; clearTimeout(tToque); tToque = setTimeout(() => toques = 0, 800); if (toques >= 3) { toques = 0; pedirAcceso(); } };
addEventListener("hashchange", () => { if (location.hash === "#admin") pedirAcceso(); });

function abrirPanel() {
  document.body.classList.add("adm"); ss.set("caap_adm", "1");
  if (ctx) { ctx.revert(); ctx = null; }
  scrollSuave(false);
  $("demoAviso").hidden = !!API_URL;
  pintar(); pintarTabs(); pintarCuerpo(); marcar(sucio);
}
let confirmado = false;
function confirmar(msg) { if (confirmado) { confirmado = false; return true; } $("estado").textContent = msg + " Pulsa otra vez para confirmar."; confirmado = true; setTimeout(() => confirmado = false, 4000); return false; }
$("salir").onclick = async () => {
  if (sucio && !confirmar("Tienes cambios sin guardar.")) return;
  document.body.classList.remove("adm", "ver"); ss.del("caap_adm"); ss.del("caap_borrador");
  token = ""; ss.del("caap_token");
  if (sucio) { sucio = false; D = copia(DEF); await cargar(); }
  pintar(); scrollSuave(true); animar(false);
};
$("verWeb").onclick = () => { document.body.classList.toggle("ver"); $("verWeb").textContent = document.body.classList.contains("ver") ? "Editar" : "Ver web"; };
function marcar(v) {
  sucio = v; $("guardar").disabled = !v;
  $("estado").textContent = v ? "Cambios sin guardar" : "Todo guardado";
  if (v) ss.set("caap_borrador", JSON.stringify(D)); else ss.del("caap_borrador");
}
addEventListener("beforeunload", e => { if (sucio && !ss.get("caap_borrador")) { e.preventDefault(); e.returnValue = ""; } });

const TABS = [["textos", "Textos"], ["diseno", "Diseño"], ["fotos", "Fotos"], ["proyectos", "Proyectos"], ["servicios", "Servicios"], ["faq", "Preguntas"], ["google", "Google"], ["cuenta", "Cuenta"]];
function sitemap() {
  const hoy = new Date(), f = `${hoy.getFullYear()}-${String(hoy.getMonth() + 1).padStart(2, "0")}-${String(hoy.getDate()).padStart(2, "0")}`, S = slugs();
  const urls = ["", "proyectos.html", "servicios.html", "nosotros.html", "preguntas.html", "contacto.html", ...visibles().map(o => "proyecto.html?p=" + S[o.i])];
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map(u => `  <url><loc>${(BASE + u).replace(/&/g, "&amp;")}</loc><lastmod>${f}</lastmod></url>`).join("\n") + `\n</urlset>\n`;
}
function pintarTabs() { $("tabs").innerHTML = TABS.map(([k, t]) => `<button class="${k === tab ? "on" : ""}" data-tab="${k}">${t}</button>`).join(""); }
$("tabs").onclick = e => { const b = e.target.closest("[data-tab]"); if (b) { tab = b.dataset.tab; ss.set("caap_tab", tab); pintarTabs(); pintarCuerpo(); $("cuerpo").scrollTop = 0; } };

const campo = (k, label, tipo = "text", nota = "") => `<label class="f"><span>${label}</span>${tipo === "area"
  ? `<textarea data-c="${k}">${esc(D.config[k])}</textarea>` : `<input type="text" data-c="${k}" value="${esc(D.config[k])}">`}</label>${nota ? `<div class="nota">${nota}</div>` : ""}`;
const GRUPOS = [
  ["Inicio · portada", [["portada_etiqueta", "Texto pequeño superior"], ["portada_titulo", "Título principal", "area"], ["portada_texto", "Texto", "area"], ["portada_boton", "Texto del botón"]]],
  ["Inicio · filosofía y destacados", [["inicio_etiqueta", "Etiqueta"], ["inicio_frase", "Frase grande (se ilumina al bajar)", "area"], ["inicio_dest_titulo", "Título de proyectos destacados", "text", "Se muestran los 3 primeros proyectos visibles."]]],
  ["Página Proyectos", [["titulo_proyectos", "Título"], ["proy_intro", "Texto", "area"]]],
  ["Página Servicios", [["titulo_servicios", "Título"], ["serv_intro", "Texto", "area"], ["titulo_proceso", "Título del proceso"],
    ["p1t", "Paso 1"], ["p1d", "Descripción paso 1", "area"], ["p2t", "Paso 2"], ["p2d", "Descripción paso 2", "area"], ["p3t", "Paso 3"], ["p3d", "Descripción paso 3", "area"], ["p4t", "Paso 4", "text", "Deja un paso vacío para ocultarlo."], ["p4d", "Descripción paso 4", "area"]]],
  ["Página Nosotros", [["nos_etiqueta", "Etiqueta"], ["nos_titulo", "Nombre / título"], ["nos_texto1", "Párrafo 1", "area"], ["nos_texto2", "Párrafo 2", "area"],
    ["c1n", "Cifra 1"], ["c1t", "Texto cifra 1"], ["c2n", "Cifra 2"], ["c2t", "Texto cifra 2"], ["c3n", "Cifra 3"], ["c3t", "Texto cifra 3"]]],
  ["Página Preguntas", [["titulo_faq", "Título"], ["faq_intro", "Texto", "area"]]],
  ["Página Contacto", [["titulo_contacto", "Título"], ["contacto_texto", "Texto", "area"]]],
  ["Bloque final (todas las páginas)", [["cta_titulo", "Título"], ["cta_texto", "Texto"]]],
  ["Datos de contacto y redes", [["whatsapp", "WhatsApp (con 51, sin espacios)", "text", "Ejemplo: 51987654321"], ["telefono", "Teléfono visible"], ["correo", "Correo"], ["ubicacion", "Ubicación"], ["horario", "Horario"],
    ["instagram", "Instagram (enlace)", "text", "Déjalo vacío para ocultar el ícono."], ["facebook", "Facebook (enlace)"], ["linkedin", "LinkedIn (enlace)"]]],
  ["Marca y pie de página", [["marca", "Logo: texto grande"], ["submarca", "Logo: texto pequeño"], ["pie_texto", "Texto del pie", "area"]]],
  ["Google (posicionamiento)", [["seo_descripcion", "Descripción que muestra Google (máx. 155 letras)", "area", "Incluye qué haces y dónde: “Arquitecta en Lima: diseño de casas…”."],
    ["ciudad", "Ciudad principal"], ["zonas", "Distritos donde trabajas (separados por coma)", "area"]]]
];
function editorFotos(ruta, arr, max) {
  return `<div class="fotos" data-ruta="${ruta}">${arr.map((x, i) => {
    const [fx, fy] = (x.f || "50% 50%").split(" ");
    return `<div class="th">${img(x, 400, `data-foco="${i}" alt=""`)}<i class="dot" style="left:${esc(fx)};top:${esc(fy)}"></i>${i === 0 ? `<span class="por">Portada</span>` : ""}
      <div class="acc"><button data-f="izq" data-i="${i}" title="Mover a la izquierda">←</button><button data-f="der" data-i="${i}" title="Mover a la derecha">→</button><button data-f="del" data-i="${i}" title="Quitar">✕</button></div></div>`;
  }).join("")}</div>
  ${!max || arr.length < max ? `<label class="subir">+ Subir foto${max === 1 ? "" : "s"}<input type="file" accept="image/*" ${max === 1 ? "" : "multiple"} data-subir="${ruta}"></label>` : ""}
  <div class="nota" style="margin-top:8px">Toca la parte más importante de cada foto para que no se corte. Las fotos se achican solas antes de subir.</div>`;
}
const arrDe = r => r === "portada" ? D.config.fotos_portada : r === "nosotros" ? D.config.foto_nosotros : D.proyectos[+r.slice(2)].imagenes;
const ESTADOS = ["Culminado", "En construcción", "En diseño"];

function pintarCuerpo() {
  const c = D.config; let h = "";
  if (tab === "textos") h = GRUPOS.map(([g, fs], gi) => `<details class="item" ${gi === 0 ? "open" : ""}><summary><span class="t">${g}</span></summary><div class="in">${fs.map(f => campo(...f)).join("")}</div></details>`).join("");
  if (tab === "diseno") {
    const sel = k => `<select data-c="${k}">${FUENTES.map(f => `<option ${f === c[k] ? "selected" : ""}>${f}</option>`).join("")}</select>`;
    const rng = (k, l, a, b) => `<label class="f"><span>${l}</span><div class="rango"><input type="range" min="${a}" max="${b}" data-c="${k}" value="${esc(c[k])}"><output>${esc(c[k])} px</output></div></label>`;
    h = `<h4>Fuentes</h4><label class="f"><span>Títulos</span>${sel("fuente_titulos")}</label><label class="f"><span>Textos</span>${sel("fuente_textos")}</label>
      <h4>Tamaños</h4>${rng("tam_portada", "Título de portada", 36, 96)}${rng("tam_titulos", "Títulos de páginas y secciones", 32, 96)}${rng("tam_texto", "Texto general", 14, 20)}
      <h4>Colores</h4><div class="col3">
        <label class="f"><span>Principal</span><input type="color" data-c="color_principal" value="${esc(c.color_principal)}"></label>
        <label class="f"><span>Acento</span><input type="color" data-c="color_acento" value="${esc(c.color_acento)}"></label>
        <label class="f"><span>Paneles</span><input type="color" data-c="color_panel" value="${esc(c.color_panel)}"></label></div>
      <button class="agregar" data-accion="resetDiseno">Volver al diseño original</button>`;
  }
  if (tab === "fotos") h = `<h4>Fotos de portada (Inicio, rotan solas)</h4>${editorFotos("portada", c.fotos_portada)}<h4>Foto de Nosotros</h4>${editorFotos("nosotros", c.foto_nosotros, 1)}`;
  if (tab === "proyectos") {
    const cats = [...new Set(D.proyectos.map(p => p.categoria).filter(Boolean))], S = slugs();
    h = `<datalist id="dlCats">${cats.map(x => `<option value="${esc(x)}">`).join("")}</datalist>
      <button class="agregar" data-accion="nuevoProy" style="margin-bottom:12px">+ Nuevo proyecto</button>` +
      D.proyectos.map((p, i) => {
        const inp = (k, l, extra = "") => `<label class="f"><span>${l}</span><input type="text" data-p="${i}" data-k="${k}" value="${esc(p[k])}" ${extra}></label>`;
        return `<details class="item" ${p._abierto ? "open" : ""} data-det="${i}"><summary><span class="t">${esc(p.titulo || "Sin título")}</span>${p.mostrar ? "" : `<span class="oculto">Oculto</span>`}
          <button class="mini" data-mov="p" data-i="${i}" data-d="-1" title="Subir">↑</button><button class="mini" data-mov="p" data-i="${i}" data-d="1" title="Bajar">↓</button></summary>
          <div class="in">
            <label class="check"><input type="checkbox" data-p="${i}" data-k="mostrar" ${p.mostrar ? "checked" : ""}> Mostrar en la web</label>
            <p class="nota"><a href="proyecto.html?p=${S[i]}" style="color:#1f8fcf;font-weight:600">Abrir la página de este proyecto →</a></p>
            ${inp("titulo", "Nombre del proyecto")}${inp("categoria", "Categoría", 'list="dlCats"')}${inp("ubicacion", "Ubicación")}${inp("detalle", "Detalle corto (bajo la ubicación)")}
            <div class="col3">${inp("anio", "Año")}${inp("area", "Área")}<label class="f"><span>Estado</span><select data-p="${i}" data-k="estado">${ESTADOS.map(s => `<option ${s === p.estado ? "selected" : ""}>${s}</option>`).join("")}</select></label></div>
            <label class="f"><span>Descripción</span><textarea data-p="${i}" data-k="descripcion">${esc(p.descripcion)}</textarea></label>
            <h4>Fotos (la primera es la portada)</h4>${editorFotos("p:" + i, p.imagenes)}
            <button class="mini rojo" data-accion="borrarProy" data-i="${i}" style="margin-top:14px;padding:0 12px">Eliminar proyecto</button>
          </div></details>`;
      }).join("");
  }
  if (tab === "servicios" || tab === "faq") {
    const arr = tab === "servicios" ? D.servicios : D.faq, [a, b] = tab === "servicios" ? ["titulo", "descripcion"] : ["pregunta", "respuesta"];
    const [la, lb] = tab === "servicios" ? ["Servicio", "Descripción"] : ["Pregunta", "Respuesta"];
    h = arr.map((x, i) => `<details class="item"><summary><span class="t">${esc(x[a] || "Nuevo")}</span>
        <button class="mini" data-mov="${tab}" data-i="${i}" data-d="-1">↑</button><button class="mini" data-mov="${tab}" data-i="${i}" data-d="1">↓</button>
        <button class="mini rojo" data-accion="borrarItem" data-i="${i}">✕</button></summary>
        <div class="in"><label class="f"><span>${la}</span><input type="text" data-l="${tab}" data-i="${i}" data-k="${a}" value="${esc(x[a])}"></label>
        <label class="f"><span>${lb}</span><textarea data-l="${tab}" data-i="${i}" data-k="${b}">${esc(x[b])}</textarea></label></div></details>`).join("") +
      `<button class="agregar" data-accion="nuevoItem">+ Agregar ${la.toLowerCase()}</button>`;
  }
  if (tab === "google") {
    const c = D.config, largo = (c.seo_descripcion || "").length;
    h = `<h4>Cómo te ve Google</h4>
      <div style="border:1px solid #e3e8ee;border-radius:6px;padding:12px;margin-bottom:14px;font-family:arial,sans-serif">
        <div style="font-size:12px;color:#4d5156">${esc(BASE.replace(/^https?:\/\//, ""))}</div>
        <div style="font-size:18px;color:#1a0dab;line-height:1.3;margin:2px 0">${esc(TITULOS.inicio(c)[0])}</div>
        <div style="font-size:13px;color:#4d5156">${esc((c.seo_descripcion || "").slice(0, 155))}</div></div>
      <label class="f"><span>Descripción para Google (${largo}/155)</span><textarea data-c="seo_descripcion">${esc(c.seo_descripcion)}</textarea></label>
      <label class="f"><span>Ciudad principal</span><input type="text" data-c="ciudad" value="${esc(c.ciudad)}"></label>
      <label class="f"><span>Distritos donde trabajas (separados por coma)</span><textarea data-c="zonas">${esc(c.zonas)}</textarea></label>
      <h4>Mapa del sitio (sitemap.xml)</h4>
      <div class="nota">Cada vez que agregues o quites proyectos: descarga este archivo y súbelo a GitHub reemplazando el anterior. Así Google encuentra la página de cada proyecto.</div>
      <button class="guardar" data-accion="sitemap">Descargar sitemap.xml</button>
      <textarea readonly style="margin-top:10px;min-height:120px;font:12px monospace">${esc(sitemap())}</textarea>`;
  }
  if (tab === "cuenta") h = `<h4>Cambiar contraseña</h4>
      <label class="f"><span>Contraseña actual</span><input type="password" id="cAct" autocomplete="current-password"></label>
      <label class="f"><span>Nueva contraseña (mínimo 8 caracteres)</span><input type="password" id="cNue" autocomplete="new-password"></label>
      <button class="guardar" data-accion="cambiarClave">Cambiar contraseña</button><div class="nota" id="cMsg" style="margin-top:10px"></div>
      <h4>Cómo entrar</h4><div class="nota">Agrega #admin al final del enlace de cualquier página, o toca 3 veces el símbolo © del pie. La sesión dura 6 horas. Puedes moverte entre páginas con el panel abierto: tus cambios se mantienen hasta que guardes.</div>`;
  $("cuerpo").innerHTML = h;
}

/* edición en vivo */
$("cuerpo").addEventListener("input", e => {
  const t = e.target, d = t.dataset;
  if (d.c) {
    D.config[d.c] = t.value;
    if (t.type === "range") t.nextElementSibling.textContent = t.value + " px";
    if (/^(fuente|tam|color)/.test(d.c)) diseno(); else { textos(); seo(); if (/^p\d/.test(d.c) && PAG === "servicios") P.servicios(); }
  } else if (d.p !== undefined) {
    D.proyectos[+d.p][d.k] = t.type === "checkbox" ? t.checked : t.value;
    (P[PAG] || (() => {}))();
    if (d.k === "titulo") t.closest("details").querySelector(".t").textContent = t.value || "Sin título";
  } else if (d.l) {
    (d.l === "servicios" ? D.servicios : D.faq)[+d.i][d.k] = t.value;
    textos(); (P[PAG] || (() => {}))();
    if (d.k === "titulo" || d.k === "pregunta") t.closest("details").querySelector(".t").textContent = t.value || "Nuevo";
  } else return;
  marcar(true);
});
$("cuerpo").addEventListener("change", e => { if (e.target.dataset.k === "mostrar") pintarCuerpo(); });
$("cuerpo").addEventListener("toggle", e => { const d = e.target; if (d.dataset && d.dataset.det !== undefined) D.proyectos[+d.dataset.det]._abierto = d.open; }, true);
function refrescar() { const st = $("cuerpo").scrollTop; pintar(); pintarCuerpo(); $("cuerpo").scrollTop = st; marcar(true); }

$("cuerpo").addEventListener("click", e => {
  const t = e.target;
  if (t.dataset.foco !== undefined) {
    const r = t.getBoundingClientRect(), x = Math.round((e.clientX - r.left) / r.width * 100), y = Math.round((e.clientY - r.top) / r.height * 100);
    arrDe(t.closest(".fotos").dataset.ruta)[+t.dataset.foco].f = `${x}% ${y}%`; refrescar(); return;
  }
  const b = t.closest("button"); if (!b) return;
  if (b.dataset.f) {
    const arr = arrDe(b.closest(".fotos").dataset.ruta), i = +b.dataset.i;
    if (b.dataset.f === "del") arr.splice(i, 1);
    else { const j = i + (b.dataset.f === "izq" ? -1 : 1); if (j >= 0 && j < arr.length) [arr[i], arr[j]] = [arr[j], arr[i]]; }
    refrescar(); return;
  }
  if (b.dataset.mov) {
    e.preventDefault();
    const arr = b.dataset.mov === "p" ? D.proyectos : b.dataset.mov === "servicios" ? D.servicios : D.faq, i = +b.dataset.i, j = i + +b.dataset.d;
    if (j >= 0 && j < arr.length) { [arr[i], arr[j]] = [arr[j], arr[i]]; refrescar(); }
    return;
  }
  const a = b.dataset.accion; if (!a) return;
  if (a === "nuevoProy") { D.proyectos.unshift({ titulo: "Nuevo proyecto", categoria: "", ubicacion: "", anio: String(new Date().getFullYear()), area: "", estado: "Culminado", detalle: "", descripcion: "", imagenes: [], mostrar: true, _abierto: true }); refrescar(); }
  if (a === "borrarProy") { e.preventDefault(); if (confirmar("¿Eliminar este proyecto?")) { D.proyectos.splice(+b.dataset.i, 1); refrescar(); } }
  if (a === "nuevoItem") { (tab === "servicios" ? D.servicios : D.faq).push(tab === "servicios" ? { titulo: "", descripcion: "" } : { pregunta: "", respuesta: "" }); refrescar(); const ds = $$("#cuerpo details"); ds[ds.length - 1].open = true; }
  if (a === "borrarItem") { e.preventDefault(); (tab === "servicios" ? D.servicios : D.faq).splice(+b.dataset.i, 1); refrescar(); }
  if (a === "resetDiseno") { ["fuente_titulos", "fuente_textos", "tam_portada", "tam_titulos", "tam_texto", "color_principal", "color_acento", "color_panel"].forEach(k => D.config[k] = DEF.config[k]); refrescar(); }
  if (a === "cambiarClave") cambiarClave();
  if (a === "sitemap") {
    const url = URL.createObjectURL(new Blob([sitemap()], { type: "application/xml" }));
    const l = document.createElement("a"); l.href = url; l.download = "sitemap.xml"; document.body.appendChild(l); l.click(); l.remove();
    setTimeout(() => URL.revokeObjectURL(url), 2000);
  }
});

/* subir fotos: se achican en el navegador (máx. 1600 px, JPG) */
async function achicar(file, max = 1600) {
  const bmp = await createImageBitmap(file);
  const s = Math.min(1, max / Math.max(bmp.width, bmp.height)), cv = document.createElement("canvas");
  cv.width = Math.round(bmp.width * s); cv.height = Math.round(bmp.height * s);
  cv.getContext("2d").drawImage(bmp, 0, 0, cv.width, cv.height);
  return cv.toDataURL("image/jpeg", .82);
}
$("cuerpo").addEventListener("change", async e => {
  const inp = e.target; if (!inp.dataset.subir) return;
  const ruta = inp.dataset.subir, arr = arrDe(ruta), cont = inp.closest("label").previousElementSibling;
  for (const f of [...inp.files]) {
    const ph = document.createElement("div"); ph.className = "th subiendo"; ph.textContent = "Subiendo " + f.name.slice(0, 18) + "…"; cont.appendChild(ph);
    try {
      const data = await achicar(f); let u = data;
      if (API_URL) {
        const r = await api({ accion: "subir", token, nombre: f.name.replace(/\.\w+$/, ""), b64: data.split(",")[1] });
        if (r.sesion === false) return sesionVencida();
        if (!r.ok) throw new Error(r.error);
        u = r.id;
      }
      if (ruta === "nosotros") arr.length = 0;
      arr.push({ u, f: "50% 50%" });
    } catch (err) { $("estado").textContent = "No se pudo subir " + f.name + ": " + (err.message || "formato no compatible"); }
  }
  refrescar();
});
function sesionVencida() { token = ""; ss.del("caap_token"); $("estado").textContent = "Sesión vencida: vuelve a ingresar (tus cambios siguen aquí)."; $("loginErr").textContent = "Tu sesión venció."; $("clave").value = ""; $("login").classList.add("on"); }

$("guardar").onclick = async () => {
  if (!API_URL) { $("estado").textContent = "Modo demo: conecta Apps Script para guardar."; return; }
  $("guardar").disabled = true; $("estado").textContent = "Guardando…";
  const datos = copia(D); datos.proyectos.forEach(p => delete p._abierto);
  try {
    const r = await api({ accion: "guardar", token, datos });
    if (r.sesion === false) { $("guardar").disabled = false; return sesionVencida(); }
    if (!r.ok) throw new Error(r.error);
    guardarCache(datos); marcar(false); $("estado").textContent = "Guardado ✓ " + new Date().toLocaleTimeString("es-PE", { hour: "2-digit", minute: "2-digit" });
  } catch (err) { $("guardar").disabled = false; $("estado").textContent = "Error al guardar: " + (err.message || "sin conexión"); }
};
async function cambiarClave() {
  const m = $("cMsg");
  if (!API_URL) { m.textContent = "Modo demo: no hay contraseña que cambiar."; return; }
  try {
    const r = await api({ accion: "clave", token, actual: $("cAct").value, nueva: $("cNue").value });
    if (r.sesion === false) return sesionVencida();
    m.textContent = r.ok ? "Contraseña cambiada ✓" : r.error;
    if (r.ok) $("cAct").value = $("cNue").value = "";
  } catch (err) { m.textContent = "Sin conexión."; }
}

/* ---------- inicio ---------- */
(async () => {
  await cargar();
  pintar();
  const conPanel = token && ss.get("caap_adm");
  if (conPanel) abrirPanel();
  if (!conPanel) { scrollSuave(true); animar(true); }
  descubrir(() => { if (location.hash === "#admin") pedirAcceso(); });
  setTimeout(actualizarEnSegundoPlano, 1200);
})();
}
