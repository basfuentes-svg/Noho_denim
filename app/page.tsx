"use client";

import { useEffect, useRef, useState } from "react";

type Jean = {
  id: string;
  model: "Flare" | "Wide Leg" | "Palazzo";
  name: string;
  description: string;
  features?: { label: string; text: string }[];
  photos: string[];
  sizes: number[];
};

type CartItem = {
  jeanId: string;
  size: number;
  quantity: number;
};

const PRICE = 25990;
const WHATSAPP_NUMBER = "56945283060";

const jeans: Jean[] = [
  {
    id: "flare-bolsillos-gris",
    model: "Flare",
    name: "Gris nevado con bolsillos",
    description: "Silueta acampanada, tiro alto y bolsillos posteriores protagonistas.",
    features: [
      { label: "Corte", text: "Flare entallado hasta la rodilla y amplio en la bota." },
      { label: "Push up", text: "Confección que ayuda a levantar, moldear y realzar los glúteos." },
      { label: "Tiro", text: "Alto, para definir cintura y brindar mayor soporte." },
      { label: "Color", text: "Gris nevado con acabado de apariencia única." },
      { label: "Diseño", text: "Bolsillos traseros con tapa y botón que destacan el calce." },
      { label: "Referencia", text: "Modelo de 72 cm de cintura, 102 cm de cadera y 1,67 cm de estatura. Usa talla 38." },
    ],
    photos: ["/products/flare-pocket-grey-model-front.jpeg", "/products/flare-pocket-grey-model-back.jpeg", "/products/flare-pocket-grey-front.jpeg", "/products/flare-pocket-grey-back.jpeg"],
    sizes: [36, 38, 40, 42, 44, 46],
  },
  {
    id: "wide-leg-gris-nevado",
    model: "Wide Leg",
    name: "Gris desgastado",
    description: "Pierna amplia y caída fluida en un gris versátil de efecto desgastado.",
    features: [
      { label: "Corte", text: "Wide Leg, pierna amplia y recta que aporta movimiento y una caída elegante." },
      { label: "Push up", text: "Su confección ayuda a levantar, moldear y realzar los glúteos." },
      { label: "Tiro", text: "Alto, para definir cintura y brindar un ajuste firme y favorecedor." },
      { label: "Color", text: "Gris oscuro desgastado." },
      { label: "Diseño", text: "Es de horma grande, full elasticado. Si eres baja probablemente debas ajustar la basta; tiene 106 cm de largo aprox." },
      { label: "Referencia", text: "Modelo de 75 cm de cintura, 102 cm de cadera y 1,67 cm de estatura. La modelo usa talla 38, pero en este jeans es talla 36, para que solicites una talla menos." },
    ],
    photos: ["/products/wide-grey-model-front.jpeg", "/products/wide-grey-model-back.jpeg", "/products/wide-grey-front.jpeg", "/products/wide-grey-back.jpeg"],
    sizes: [36, 38, 40, 42, 44],
  },
  {
    id: "wide-leg-azul-nevado",
    model: "Palazzo",
    name: "Azul nevado",
    description: "Denim azul intenso con textura nevada y amplitud desde la cadera.",
    features: [
      { label: "Corte", text: "Palazzo, pierna amplia y recta que aporta movimiento y una caída elegante." },
      { label: "Push up", text: "Su confección ayuda a levantar, moldear y realzar los glúteos." },
      { label: "Tiro", text: "Alto, para definir cintura y brindar un ajuste firme y favorecedor." },
      { label: "Color", text: "Azul medio con lavado nevado y costuras en contraste." },
      { label: "Diseño", text: "Entallado en la cintura, caderas y parte alta del muslo." },
      { label: "Talla", text: "Es de horma grande, full elasticado. Si eres baja probablemente debas ajustar la basta; tiene 107 cm de largo aprox." },
      { label: "Referencia", text: "Modelo de 71 cm de cintura, 102 cm de cadera y 1,64 m de estatura. La modelo usa talla 38, pero en este jeans es talla 36, para que solicites una talla menos." },
    ],
    photos: ["/products/wide-blue-model-front.jpeg", "/products/wide-blue-model-back.jpeg", "/products/wide-blue-front.jpeg", "/products/wide-blue-back.jpeg"],
    sizes: [36, 38, 40, 42, 44, 46],
  },
  {
    id: "wide-leg-gris-cinturon",
    model: "Wide Leg",
    name: "Gris nevado",
    description: "Calce ancho con trabillas extendidas que elevan el diseño de la cintura.",
    features: [
      { label: "Corte", text: "Wide Leg, pierna amplia y recta que aporta movimiento y una caída elegante." },
      { label: "Push up", text: "Su confección ayuda a levantar, moldear y realzar los glúteos." },
      { label: "Tiro", text: "Alto, para definir cintura y brindar un ajuste firme y favorecedor." },
      { label: "Color", text: "Gris nevado." },
      { label: "Diseño", text: "Es de horma grande, full elasticado y su trabilla es más ancha, con un diseño triangular en la punta. Si eres baja, probablemente debas ajustar la basta; tiene 107 cm de largo aproximadamente." },
      { label: "Referencia", text: "Modelo de 71 cm de cintura, 100 cm de cadera y 1,66 m de estatura. La modelo usa talla 38, pero en este jeans es talla 36, para que solicites una talla menos." },
    ],
    photos: ["/products/wide-leg-grey-new-model-front.jpeg", "/products/wide-leg-grey-new-model-back.jpeg", "/products/wide-belt-grey-front.jpeg", "/products/wide-belt-grey-back.jpeg"],
    sizes: [36, 38, 40, 42, 44, 46],
  },
  {
    id: "wide-leg-azul-marino",
    model: "Palazzo",
    name: "Azul oscuro clásico",
    description: "Azul profundo, terminación limpia y costuras en contraste para un look pulido.",
    features: [
      { label: "Corte", text: "Palazzo, de pierna ancha desde la cadera hasta el ruedo, que aporta fluidez, movimiento y alarga la silueta." },
      { label: "Push up", text: "Su corte posterior con canesú en V y posicionamiento de bolsillos ayuda a levantar, moldear y realzar la zona de los glúteos." },
      { label: "Tiro", text: "Alto, pensado para definir la cintura, estilizar el abdomen y brindar un ajuste cómodo y firme." },
      { label: "Color", text: "Azul marino liso, tono índigo oscuro y uniforme sin desgastes." },
      { label: "Diseño", text: "Estilo clásico de 5 bolsillos con costuras en contraste de color ocre que destacan los acabados del denim." },
      { label: "Referencia", text: "Modelo de 75 cm de cintura, 105 cm de cadera y 1,70 cm de estatura. Usa talla 38." },
    ],
    photos: ["/products/wide-navy-model-front.jpeg", "/products/wide-navy-model-back.jpeg", "/products/wide-navy-front.jpeg", "/products/wide-navy-back.jpeg"],
    sizes: [36, 38, 40, 42, 44, 46],
  },
  {
    id: "flare-acid-blue",
    model: "Flare",
    name: "Acid Blue claro",
    description: "Flare de lavado azul claro, ajustado hasta la rodilla y suave apertura al ruedo.",
    features: [
      { label: "Corte", text: "Flare entallado hasta la rodilla y amplio en la bota." },
      { label: "Push up", text: "Confección que ayuda a levantar, moldear y realzar los glúteos." },
      { label: "Tiro", text: "Alto, para definir cintura y brindar mayor soporte." },
      { label: "Color", text: "Azul lavado suave con matices claros y una apariencia delicada." },
      { label: "Diseño", text: "Bolsillos con ubicación estratégica que acentúa el efecto push up." },
      { label: "Referencia", text: "Modelo de 71 cm de cintura, 100 cm de cadera y 1,66 cm de estatura. Usa talla 38." },
    ],
    photos: ["/products/flare-acid-blue-model-front.jpeg", "/products/flare-acid-blue-model-back.jpeg", "/products/flare-acid-blue-front.jpeg", "/products/flare-acid-blue-back.jpeg"],
    sizes: [36, 38, 40, 42, 44, 46],
  },
];

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activePhotos, setActivePhotos] = useState<Record<string, number>>({});
  const [selectedSizes, setSelectedSizes] = useState<Record<string, number>>({});
  const [cart, setCart] = useState<CartItem[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [cartLoaded, setCartLoaded] = useState(false);
  const [openCategories, setOpenCategories] = useState<Record<Jean["model"], boolean>>({
    "Wide Leg": true,
    Palazzo: false,
    Flare: false,
  });
  const carouselRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const elements = document.querySelectorAll<HTMLElement>("[data-reveal]");
    const observer = new IntersectionObserver(
      entries => entries.forEach(entry => entry.isIntersecting && entry.target.classList.add("is-visible")),
      { threshold: 0.12 }
    );
    elements.forEach(el => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    let savedCart: CartItem[] = [];
    try {
      const saved = window.localStorage.getItem("noho-cart");
      if (saved) savedCart = JSON.parse(saved) as CartItem[];
    } catch {
      window.localStorage.removeItem("noho-cart");
    }
    const timer = window.setTimeout(() => {
      setCart(savedCart);
      setCartLoaded(true);
    }, 0);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    if (cartLoaded) window.localStorage.setItem("noho-cart", JSON.stringify(cart));
  }, [cart, cartLoaded]);

  const goTo = (id: string) => {
    setMenuOpen(false);
    const jean = jeans.find(item => item.id === id);
    if (jean) {
      setOpenCategories(current => ({ ...current, [jean.model]: true }));
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" }), 80);
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const moveCarousel = (direction: number) => {
    carouselRef.current?.scrollBy({ left: direction * 420, behavior: "smooth" });
  };

  const addToCart = (jean: Jean) => {
    const size = selectedSizes[jean.id];
    if (!size) return;
    setCart(current => {
      const existing = current.find(item => item.jeanId === jean.id && item.size === size);
      if (existing) {
        return current.map(item => item === existing ? { ...item, quantity: item.quantity + 1 } : item);
      }
      return [...current, { jeanId: jean.id, size, quantity: 1 }];
    });
    setCartOpen(true);
  };

  const updateQuantity = (jeanId: string, size: number, change: number) => {
    setCart(current => current
      .map(item => item.jeanId === jeanId && item.size === size ? { ...item, quantity: item.quantity + change } : item)
      .filter(item => item.quantity > 0));
  };

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cartCount * PRICE;
  const formatPrice = (value: number) => `$${value.toLocaleString("es-CL")}`;
  const whatsappOrder = () => {
    const lines = cart.map(item => {
      const jean = jeans.find(product => product.id === item.jeanId)!;
      return `• ${jean.model} ${jean.name} — Talla ${item.size} — Cantidad ${item.quantity} — Precio unitario ${formatPrice(PRICE)} — Subtotal ${formatPrice(PRICE * item.quantity)}`;
    });
    const message = [
      "Hola NOHO 👋 Quiero consultar disponibilidad para este pedido:",
      "",
      ...lines,
      "",
      `Total referencial: ${formatPrice(cartTotal)}`,
      "",
      "Por favor, confirmen la disponibilidad y los datos para realizar el pago por transferencia.",
    ].join("\n");
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  };

  const modelCategories: Jean["model"][] = ["Wide Leg", "Palazzo", "Flare"];
  const categoryImages: Record<Jean["model"], string> = {
    "Wide Leg": "/products/wide-grey-front.jpeg",
    Palazzo: "/products/wide-blue-front.jpeg",
    Flare: "/products/flare-pocket-grey-front.jpeg",
  };

  return (
    <main>
      <header className="site-header">
        <button className="wordmark header-wordmark" onClick={() => goTo("inicio")} aria-label="Ir al inicio">
          <img src="/noho-logo.png" alt="NOHO" />
        </button>
        <nav className={menuOpen ? "nav is-open" : "nav"} aria-label="Navegación principal">
          <button onClick={() => goTo("coleccion")}>Colección</button>
          <button onClick={() => goTo("modelos")}>Modelos</button>
          <button onClick={() => goTo("deportivo")}>Deportivo</button>
          <button onClick={() => goTo("accesorios")}>Accesorios</button>
          <button onClick={() => goTo("contacto")}>Contacto</button>
        </nav>
        <button className="cart-trigger" onClick={() => setCartOpen(true)} aria-label={`Abrir carrito con ${cartCount} productos`}>
          <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.6L20.4 8H6.1"/><circle cx="10" cy="20" r="1.2"/><circle cx="17" cy="20" r="1.2"/></svg>
          <span>Carrito</span><b>{cartCount}</b>
        </button>
        <button className="menu-button" onClick={() => setMenuOpen(!menuOpen)} aria-expanded={menuOpen} aria-label="Abrir menú"><span /><span /></button>
      </header>

      <section id="inicio" className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Colección denim · 2026</p>
          <h1>Tu calce.<br/><em>Tu forma.</em></h1>
          <p className="hero-text">Modelos de jeans pensados para distintas siluetas, estilos y días. Encuentra el que se siente más tú.</p>
          <button className="primary" onClick={() => goTo("coleccion")}>Ver colección <span>↘</span></button>
        </div>
        <div className="hero-visual" aria-label="Colección de jeans NOHO">
          <img className="hero-model" src="/products/wide-blue-model-front.jpeg" alt="Modelo usando jean Wide Leg Azul Nevado NOHO" />
          <div className="vertical-copy">DENIM · EVERY DAY · YOUR WAY</div>
          <div className="hero-number">Colección denim</div>
        </div>
        <div className="scroll-cue"><span /> Desliza para descubrir</div>
      </section>

      <section className="intro" data-reveal>
        <p className="section-number">01 / Colección</p>
        <h2>Jeans para<br/>cada <em>versión de ti.</em></h2>
        <p>Explora cada modelo en detalle. Todas las fichas incluyen vistas de frente, espalda y producto para que puedas elegir con confianza.</p>
      </section>

      <section id="coleccion" className="collection-section">
        <div className="collection-head" data-reveal>
          <div><p className="eyebrow">Vista general</p><h2>Elige tu modelo</h2></div>
          <div className="carousel-controls"><button onClick={() => moveCarousel(-1)} aria-label="Modelos anteriores">←</button><button onClick={() => moveCarousel(1)} aria-label="Modelos siguientes">→</button></div>
        </div>
        <div className="global-carousel" ref={carouselRef} aria-label="Carrusel de modelos de jeans">
          {jeans.map((jean, index) => (
            <button className="carousel-card" key={jean.id} onClick={() => goTo(jean.id)}>
              <div className="carousel-photo"><img src={jean.photos[0]} alt={`${jean.model} ${jean.name}`} /></div>
              <div className="carousel-meta"><span>{String(index + 1).padStart(2, "0")}</span><div><b>{jean.model}</b><p>{jean.name}</p></div><i>↘</i></div>
            </button>
          ))}
        </div>
        <div className="drag-note">Arrastra para explorar · Selecciona un modelo para ver sus fotos</div>
      </section>

      <section id="modelos" className="models-section">
        <div className="models-title" data-reveal><p className="section-number">02 / Fichas de modelos</p><h2>Conócelos<br/><em>en detalle.</em></h2></div>
        <div className="model-groups" aria-label="Modelos agrupados por tipo de jean">
          {modelCategories.map(category => {
            const categoryJeans = jeans.filter(jean => jean.model === category);
            const isOpen = openCategories[category];
            return (
              <section className={`model-group ${isOpen ? "is-open" : ""}`} key={category}>
                <button className="model-group-trigger" onClick={() => setOpenCategories(current => ({ ...current, [category]: !current[category] }))} aria-expanded={isOpen}>
                  <span className="model-group-name">
                    <img src={categoryImages[category]} alt="" aria-hidden="true" />
                    <i>{category}</i>
                  </span>
                  <small>{categoryJeans.length} {categoryJeans.length === 1 ? "modelo" : "modelos"}</small>
                  <b>{isOpen ? "−" : "+"}</b>
                </button>
                <div className="model-group-content" hidden={!isOpen}>
                  {categoryJeans.map(jean => {
                    const index = jeans.findIndex(item => item.id === jean.id);
                    const active = activePhotos[jean.id] ?? 0;
                    const selectedSize = selectedSizes[jean.id];
                    return (
                      <article id={jean.id} className={`model-detail ${index % 2 ? "reverse" : ""}`} key={jean.id}>
                        <div className="model-gallery">
                          <div className="model-main-photo">
                            <img key={`${jean.id}-${active}`} src={jean.photos[active]} alt={`${jean.model} ${jean.name}, vista ${active + 1}`} />
                            <div className="photo-count">{String(active + 1).padStart(2, "0")} / 04</div>
                            <button className="gallery-next" onClick={() => setActivePhotos(current => ({ ...current, [jean.id]: (active + 1) % 4 }))} aria-label={`Siguiente foto de ${jean.model} ${jean.name}`}>→</button>
                          </div>
                          <div className="thumbs">
                            {jean.photos.map((photo, photoIndex) => (
                              <button className={active === photoIndex ? "active" : ""} key={photo} onClick={() => setActivePhotos(current => ({ ...current, [jean.id]: photoIndex }))} aria-label={`Ver foto ${photoIndex + 1} de ${jean.model} ${jean.name}`}>
                                <img src={photo} alt="" />
                              </button>
                            ))}
                          </div>
                        </div>
                        <div className="model-copy">
                          <p className="tag">Modelo {String(index + 1).padStart(2, "0")}</p>
                          <p className="model-type">{jean.model}</p>
                          <h3>{jean.name}</h3>
                          <p className="product-price">{formatPrice(PRICE)}</p>
                          <p className="model-description">{jean.description}</p>
                          {jean.features && (
                            <ul className="product-features" aria-label={`Características de ${jean.model} ${jean.name}`}>
                              {jean.features.map(feature => (
                                <li key={feature.label}><strong>{feature.label}:</strong> {feature.text}</li>
                              ))}
                            </ul>
                          )}
                          <div className="details-list"><span>Tiro alto</span><span>Denim</span><span>Calce femenino</span></div>
                          <div className="size-picker" aria-label={`Seleccionar talla de ${jean.model} ${jean.name}`}>
                            <p>Talla <small>{selectedSize ? `Seleccionada: ${selectedSize}` : "Selecciona una opción"}</small></p>
                            <div>{jean.sizes.map(size => <button className={selectedSize === size ? "active" : ""} key={size} onClick={() => setSelectedSizes(current => ({ ...current, [jean.id]: size }))} aria-pressed={selectedSize === size}>{size}</button>)}</div>
                          </div>
                          <button className="add-to-cart" disabled={!selectedSize} onClick={() => addToCart(jean)}>
                            {selectedSize ? "Agregar al carrito" : "Selecciona una talla"}<span>＋</span>
                          </button>
                          <p className="payment-note">La disponibilidad será confirmada por WhatsApp antes del pago por transferencia.</p>
                        </div>
                      </article>
                    );
                  })}
                </div>
              </section>
            );
          })}
        </div>
      </section>

      <section className="category-section">
        <div className="category-heading" data-reveal><p className="section-number">03 / Próximamente</p><h2>Más formas de<br/><em>vestir NOHO.</em></h2></div>
        <div className="category-grid two">
          <article id="deportivo" className="category-card" data-reveal><div className="category-image work-in-progress"><div className="construction-ring ring-one"/><div className="construction-ring ring-two"/><div className="construction-logo-card"><img src="/noho-logo.jpeg" alt="NOHO Deportivo"/><span>Deportivo</span></div><div className="progress-label"><span>En desarrollo</span><div><i/></div><b>75%</b></div></div><div className="category-copy"><span>01</span><h3>Deportivo</h3><p>Comodidad en movimiento</p></div><div className="coming-soon">Próximamente en NOHO</div></article>
          <article id="accesorios" className="category-card offset" data-reveal><div className="category-image work-in-progress alternate"><div className="construction-ring ring-one"/><div className="construction-ring ring-two"/><div className="construction-logo-card"><img src="/noho-logo.jpeg" alt="NOHO Accesorios"/><span>Accesorios</span></div><div className="progress-label"><span>En preparación</span><div><i/></div><b>60%</b></div></div><div className="category-copy"><span>02</span><h3>Accesorios</h3><p>El detalle que completa</p></div><div className="coming-soon">Próximamente en NOHO</div></article>
        </div>
      </section>

      <section className="manifesto" data-reveal><p>NOHO es para</p><div className="marquee"><span>MUJERES REALES · DÍAS REALES · ESTILO REAL · </span><span>MUJERES REALES · DÍAS REALES · ESTILO REAL · </span></div></section>

      <section id="contacto" className="contact" data-reveal>
        <div><p className="eyebrow">Hablemos</p><h2>¿Cuál es<br/>el tuyo?</h2></div>
      </section>

      <button className={`cart-overlay ${cartOpen ? "is-open" : ""}`} onClick={() => setCartOpen(false)} aria-label="Cerrar carrito" tabIndex={cartOpen ? 0 : -1} />
      <aside className={`cart-drawer ${cartOpen ? "is-open" : ""}`} aria-hidden={!cartOpen} aria-label="Carrito de compras">
        <div className="cart-head">
          <div><p>Tu selección</p><h2>Carrito <span>{cartCount}</span></h2></div>
          <button onClick={() => setCartOpen(false)} aria-label="Cerrar carrito">×</button>
        </div>
        <div className="cart-items">
          {cart.length === 0 ? (
            <div className="empty-cart"><span>NOHO</span><p>Tu carrito está vacío. Selecciona una talla y agrega tu modelo favorito.</p><button onClick={() => { setCartOpen(false); goTo("modelos"); }}>Ver modelos</button></div>
          ) : cart.map(item => {
            const jean = jeans.find(product => product.id === item.jeanId)!;
            return (
              <article className="cart-item" key={`${item.jeanId}-${item.size}`}>
                <img src={jean.photos[0]} alt={`${jean.model} ${jean.name}`} />
                <div>
                  <p>{jean.model}</p><h3>{jean.name}</h3><span>Talla {item.size}</span><span> · Unitario {formatPrice(PRICE)}</span>
                  <div className="quantity-control"><button onClick={() => updateQuantity(item.jeanId, item.size, -1)} aria-label={`Quitar una unidad de ${jean.name}`}>−</button><b>{item.quantity}</b><button onClick={() => updateQuantity(item.jeanId, item.size, 1)} aria-label={`Agregar una unidad de ${jean.name}`}>＋</button></div>
                </div>
                <strong>{formatPrice(PRICE * item.quantity)}</strong>
              </article>
            );
          })}
        </div>
        {cart.length > 0 && (
          <div className="cart-footer">
            <div><span>Total referencial</span><strong>{formatPrice(cartTotal)}</strong></div>
            <p>NOHO confirmará la disponibilidad por WhatsApp. El pago se realizará posteriormente mediante transferencia.</p>
            <a href={whatsappOrder()} target="_blank" rel="noreferrer">Consultar pedido por WhatsApp <span>↗</span></a>
          </div>
        )}
      </aside>

      <a className="whatsapp-float" href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent("Hola NOHO, quiero consultar por sus modelos y tallas disponibles.")}`} target="_blank" rel="noreferrer" aria-label="Escribir a NOHO por WhatsApp">
        <svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 3a12.5 12.5 0 0 0-10.8 18.8L3.5 28.5l6.8-1.8A12.5 12.5 0 1 0 16 3Z"/><path d="M11.1 9.6c.3-.7.7-.7 1.1-.7h.8c.3 0 .6.1.8.6l1.1 2.7c.1.4.1.7-.1 1l-.8 1c-.2.2-.3.5-.1.8.8 1.5 2 2.8 3.5 3.6.3.2.6.1.8-.1l1.2-1.4c.3-.3.6-.4 1-.2l2.6 1.2c.4.2.7.4.7.7 0 .4-.2 2.1-1.2 2.9-.9.8-2.1 1.2-3.4.9-1.1-.2-2.6-.7-4.5-1.8-2.7-1.6-4.6-3.9-5.6-5.5-1-1.7-1.9-3.6-1.2-5 .8-1.4 1.8-1.6 2.3-1.6Z" className="phone"/></svg>
        <span>WhatsApp</span>
      </a>
      <a className="instagram-float" href="https://instagram.com/noho_denim" target="_blank" rel="noreferrer" aria-label="Visitar Instagram de NOHO Denim">
        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" className="icon-fill"/></svg>
        <span>Instagram</span>
      </a>

      <footer>
        <button className="wordmark inverse footer-wordmark" onClick={() => goTo("inicio")} aria-label="Volver al inicio"><img src="/noho-logo.png" alt="NOHO" /></button>
        <div className="footer-contact">
          <a href="https://instagram.com/noho_denim" target="_blank" rel="noreferrer" aria-label="Instagram NOHO Denim">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.4" cy="6.6" r="1" className="icon-fill"/></svg>
            <span>@noho_denim</span>
          </a>
          <a href="mailto:noho_denin@gmail.com" aria-label="Correo de contacto NOHO">
            <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/></svg>
            <span>noho_denin@gmail.com</span>
          </a>
        </div>
        <p>Chile · 2026</p>
      </footer>
    </main>
  );
}
