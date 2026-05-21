(function () {
  const page = document.body.dataset.page;
 
  const lorem = [
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed vitae nibh euismod, aliquam justo at, dignissim neque.",
    "Aenean eu lectus nec ipsum vulputate faucibus. Integer sed augue vitae tortor blandit porta.",
    "Curabitur tincidunt, sapien a commodo suscipit, nibh erat luctus risus, sit amet luctus mi velit nec lectus."
  ];
 
  
  const imagenes = [
    "imagenes/celular.webp",
    "imagenes/portatil.avif",
    "imagenes/tablet.jpg"
  ];
 
  function createElement(tag, attrs, children) {
    const element = document.createElement(tag);
 
    Object.entries(attrs || {}).forEach(([key, value]) => {
      if (value === null || value === undefined) {
        return;
      }
      if (key === "className") {
        element.className = value;
      } else if (key === "text") {
        element.textContent = value;
      } else if (key === "html") {
        element.innerHTML = value;
      } else if (key === "colSpan") {
        element.colSpan = value;
      } else if (key === "rowSpan") {
        element.rowSpan = value;
      } else {
        element.setAttribute(key, value);
      }
    });
 
    (children || []).flat().forEach((child) => {
      if (child === null || child === undefined) {
        return;
      }
      element.appendChild(
        typeof child === "string" ? document.createTextNode(child) : child
      );
    });
 
    return element;
  }
 
  function td(text, attrs) {
    return createElement("td", attrs, [text]);
  }
 
  function th(text, attrs) {
    return createElement("th", attrs, [text]);
  }
 
  function row(cells) {
    return createElement("tr", {}, cells);
  }
 

  function imageSlot(label, className, imgIndex) {
    const src = imagenes[(imgIndex || 0) % imagenes.length];
    const img = createElement("img", {
      src: src,
      alt: label,
      className: className
    }, []);
    img.style.objectFit = "cover";
    img.style.display = "block";
    return img;
  }
 
  function list(items, ordered) {
    return createElement(ordered ? "ol" : "ul", {}, items.map((item) => createElement("li", {}, [item])));
  }
 
  function injectStyles() {
    const styles = `
      * {
        box-sizing: border-box;
      }
 
      body {
        margin: 0;
        color: #111;
        background: #fff;
        font-family: "Times New Roman", Times, serif;
      }
 
      h1 {
        margin: 22px 0;
        text-align: center;
        font-size: 28px;
        line-height: 1.15;
      }
 
      .page {
        width: min(100% - 32px, 1180px);
        margin: 0 auto;
        padding: 8px 0 32px;
      }
 
      .menu-page {
        width: min(100% - 32px, 900px);
        margin: 0 auto;
        padding: 24px 0;
      }
 
      .menu-panel {
        padding: 0;
      }
 
      .menu-panel h1 {
        margin: 22px 0;
        text-align: center;
        font-family: "Times New Roman", Times, serif;
        font-size: 28px;
      }
 
      .menu-list {
        display: grid;
        gap: 8px;
        margin: 0;
        padding-left: 24px;
        font-family: "Times New Roman", Times, serif;
        font-size: 18px;
        list-style: disc;
      }
 
      .menu-list li {
        padding: 2px 0;
      }
 
      .menu-list a {
        color: #0000ee;
        font-weight: 400;
      }
 
      .menu-list a:visited {
        color: #551a8b;
      }
 
      table {
        width: 100%;
        border-collapse: collapse;
        table-layout: fixed;
      }
 
      th,
      td {
        border: 1px solid #111;
        padding: 10px;
        vertical-align: middle;
        font-size: 17px;
        line-height: 1.2;
      }
 
      th {
        text-align: center;
        font-weight: 700;
      }
 
      .schedule td {
        height: 44px;
      }
 
      .day {
        text-align: center;
        font-weight: 700;
      }
 
      .products {
        width: min(100%, 1120px);
        margin: 0 auto;
        table-layout: fixed;
      }
 
      .products .product-col {
        width: 10%;
      }
 
      .products .image-col {
        width: 10%;
      }
 
      .products .description-col {
        width: 47%;
      }
 
      .products .features-col {
        width: 20%;
      }
 
      .products .specs-col {
        width: 13%;
      }
 
      .products th,
      .products td {
        padding: 12px;
      }
 
      .products td:nth-child(1),
      .products td:nth-child(2) {
        text-align: center;
        font-weight: 700;
      }
 
      .products ul,
      .products ol {
        margin: 12px 0 0 24px;
        padding: 0;
      }
 
      .image-slot {
        display: flex;
        align-items: center;
        justify-content: center;
        background: #d9d9d9;
        color: #555;
        font-family: Arial, Helvetica, sans-serif;
        font-weight: 700;
        text-align: center;
      }
 
      .product-image {
        width: 100px;
        height: 100px;
        margin: 0 auto;
      }
 
      .specs {
        text-align: center;
      }
 
      .specs strong {
        display: block;
        margin-top: 6px;
        text-decoration: underline;
      }
 
      .mockup {
        width: min(100% - 16px, 980px);
        margin: 8px auto 24px;
        padding-bottom: 8px;
        border-bottom: 2px solid #222;
        font-family: Arial, Helvetica, sans-serif;
      }
 
      .mock-menu {
        display: flex;
        flex-wrap: wrap;
        gap: 0;
        align-items: center;
        margin-bottom: 18px;
      }
 
      .mock-menu a {
        padding: 0 10px;
        border-right: 1px solid #777;
        color: #163b92;
        font-size: 12px;
        font-weight: 700;
        text-decoration: underline;
      }
 
      .mock-menu a:first-child {
        padding-left: 0;
      }
 
      .mock-menu a:last-child {
        border-right: 0;
      }
 
      .layout-table {
        width: 100%;
        border-collapse: collapse;
        table-layout: fixed;
      }
 
      .layout-table > tbody > tr > td {
        border: 0;
        padding: 0 18px 0 0;
        vertical-align: top;
      }
 
      .layout-table > tbody > tr > td:last-child {
        padding-right: 0;
      }
 
      .layout-left {
        width: 42%;
      }
 
      .layout-center {
        width: 43%;
      }
 
      .layout-side {
        width: 15%;
      }
 
      .content-card {
        border: 3px solid #333;
        padding: 10px;
      }
 
      .group-label {
        margin: -4px 0 8px;
        font-size: 12px;
        font-weight: 700;
      }
 
      .mock-image {
        width: 100%;
        display: block;
        border: 1px solid #c7c7c7;
      }
 
      .mock-hero {
        aspect-ratio: 16 / 8;
      }
 
      .mock-thumb {
        aspect-ratio: 16 / 5;
      }
 
      .mock-card-text {
        margin: 10px 0 0;
        font-size: 12px;
        line-height: 1.35;
      }
 
      .center-stack,
      .side-stack {
        display: grid;
        gap: 14px;
      }
 
      .thumb-grid {
        display: grid;
        grid-template-columns: 1fr 1fr;
        gap: 12px;
      }
 
      .side-stack .mock-image {
        aspect-ratio: 4 / 3;
      }
 
      @media (max-width: 760px) {
        h1 {
          font-size: 24px;
        }
 
        th,
        td {
          padding: 8px;
          font-size: 14px;
        }
 
        .page {
          width: min(100% - 16px, 1180px);
          overflow-x: auto;
        }
 
        .schedule,
        .products {
          min-width: 920px;
        }
 
        .layout-table,
        .layout-table > tbody,
        .layout-table > tbody > tr,
        .layout-table > tbody > tr > td {
          display: block;
          width: 100%;
        }
 
        .layout-table > tbody > tr > td {
          padding: 0 0 16px;
        }
 
        .side-stack {
          grid-template-columns: repeat(2, 1fr);
        }
      }
    `;
 
    document.head.appendChild(createElement("style", {}, [styles]));
  }
 
  function renderIndex(root) {
    document.title = "Menú Principal";
    root.appendChild(
      createElement("main", { className: "menu-page" }, [
        createElement("section", { className: "menu-panel" }, [
          createElement("h1", {}, ["Menú Principal"]),
          createElement("ul", { className: "menu-list" }, [
            createElement("li", {}, [
              createElement("a", { href: "ejercicio1.html" }, ["Ejemplo Tablas # 1"])
            ]),
            createElement("li", {}, [
              createElement("a", { href: "ejercicio2.html" }, ["Ejemplo Tablas # 2"])
            ]),
            createElement("li", {}, [
              createElement("a", { href: "ejercicio3.html" }, ["Ejemplo Tablas # 3"])
            ])
          ])
        ])
      ])
    );
  }
 
  function renderExercise1(root) {
    document.title = "Ejemplo Tablas # 1";
 
    const table = createElement("table", {
      className: "schedule",
      border: "1",
      cellpadding: "10",
      cellspacing: "0",
      width: "100%"
    }, [
      row([
        th("Día"),
        th("8:00 - 9:00"),
        th("9:00 - 10:00"),
        th("10:00 - 11:00"),
        th("11:00 - 12:00"),
        th("12:00 - 13:00"),
        th("13:00 - 14:00"),
        th("14:00 - 15:00")
      ]),
      row([
        th("Lunes", { className: "day", rowSpan: 2 }),
        td("Sesión de Apertura", { colSpan: 2 }),
        td("Descanso"),
        td("Charla Técnica A", { colSpan: 2 }),
        td("Almuerzo", { rowSpan: 2 }),
        td("Taller Práctico")
      ]),
      row([
        td("Panel de Discusión", { colSpan: 2 }),
        td("Networking"),
        td("Charla Técnica B", { colSpan: 2 }),
        td("")
      ]),
      row([
        th("Martes", { className: "day", rowSpan: 3 }),
        td("Registro"),
        td("Keynote", { colSpan: 2 }),
        td("Descanso"),
        td("Charla Técnica C", { colSpan: 2 }),
        td("Mesa Redonda")
      ]),
      row([
        td("Taller Avanzado", { colSpan: 2 }),
        td("Networking", { rowSpan: 2 }),
        td("Charla Técnica D", { colSpan: 2, rowSpan: 2 }),
        td("Exhibición", { colSpan: 2, rowSpan: 2 })
      ]),
      row([
        td("Charla Técnica E", { colSpan: 2 })
      ]),
      row([
        th("Miércoles", { className: "day", rowSpan: 3 }),
        td("Desayuno de Negocios", { colSpan: 2, rowSpan: 3 }),
        td("Descanso"),
        td("Charla Técnica F", { colSpan: 2 }),
        td("Almuerzo", { rowSpan: 3 }),
        td("Conferencia de Cierre")
      ]),
      row([
        td("Panel de Discusión"),
        td("Taller Final", { colSpan: 2, rowSpan: 2 }),
        td("Networking")
      ]),
      row([
        td("Entrega de Premios"),
        td("")
      ])
    ]);
 
    root.appendChild(
      createElement("main", { className: "page" }, [
        createElement("h1", {}, ["Horario del Evento (3 Días)"]),
        table
      ])
    );
  }
 
  function productRow(product, index) {
    return row([
      td(product.name),
     
      createElement("td", {}, [imageSlot(product.imageLabel, "product-image", index)]),
      createElement("td", {}, [
        createElement("p", {}, [product.description]),
        list(product.details, false)
      ]),
      createElement("td", {}, [list(product.features, true)]),
      createElement("td", { className: "specs" }, product.specs.flatMap((spec) => [
        createElement("strong", {}, [spec.label]),
        createElement("span", {}, [spec.value])
      ]))
    ]);
  }
 
  function renderPage2(root) {
    document.title = "Ejemplo Tablas # 2";
 
    const products = [
      {
        name: "Smartphone X",
        imageLabel: "Celular",
        description: "El Smartphone X es un dispositivo de alta gama que ofrece lo último en tecnología móvil.",
        details: [
          "Procesador de última generación",
          "Pantalla OLED de 6.5 pulgadas",
          "Batería de larga duración"
        ],
        features: [
          "Cámara de 108 MP",
          "Reconocimiento facial",
          "Resistencia al agua y al polvo"
        ],
        specs: [
          { label: "RAM", value: "8 GB" },
          { label: "Almacenamiento", value: "256 GB" },
          { label: "SO", value: "Android 11" }
        ]
      },
      {
        name: "Laptop Pro",
        imageLabel: "Portátil",
        description: "La Laptop Pro es perfecta para profesionales que necesitan un equipo potente y portátil.",
        details: [
          "Procesador Intel Core i7",
          "16 GB de RAM",
          "SSD de 512 GB"
        ],
        features: [
          "Pantalla 4K UHD",
          "Teclado retroiluminado",
          "Batería de 10 horas"
        ],
        specs: [
          { label: "SSD", value: "512 GB" },
          { label: "Peso", value: "1.5 kg" },
          { label: "Duración de la batería", value: "10 horas" }
        ]
      },
      {
        name: "Tablet Z",
        imageLabel: "Tablet",
        description: "La Tablet Z es ideal para entretenimiento y productividad en movimiento.",
        details: [
          "Pantalla de 10 pulgadas",
          "4 GB de RAM",
          "Almacenamiento de 64 GB"
        ],
        features: [
          "Compatible con stylus",
          "Batería de 12 horas",
          "Conectividad LTE"
        ],
        specs: [
          { label: "RAM", value: "4 GB" },
          { label: "Peso", value: "500 g" },
          { label: "Conectividad", value: "LTE, Wi-Fi" }
        ]
      }
    ];
 
    root.appendChild(
      createElement("main", { className: "page" }, [
        createElement("h1", {}, ["Productos y Especificaciones"]),
        createElement("table", { className: "products", border: "1", cellpadding: "10", cellspacing: "0", width: "100%" }, [
          createElement("colgroup", {}, [
            createElement("col", { className: "product-col" }, []),
            createElement("col", { className: "image-col" }, []),
            createElement("col", { className: "description-col" }, []),
            createElement("col", { className: "features-col" }, []),
            createElement("col", { className: "specs-col" }, [])
          ]),
          row([
            th("Producto"),
            th("Imagen"),
            th("Descripción"),
            th("Características"),
            th("Especificaciones")
          ]),
          
          products.map((product, index) => productRow(product, index))
        ])
      ])
    );
  }
 
  function paragraphBlock(count) {
    return Array.from({ length: count }, (_, index) =>
      createElement("p", { className: "mock-card-text" }, [lorem[index % lorem.length]])
    );
  }
 
  function renderPage3(root) {
    document.title = "Ejemplo Tablas # 3";
 
   
    let imgCounter = 0;
    function nextImg(label, className) {
      return imageSlot(label, className, imgCounter++);
    }
 
    root.appendChild(
      createElement("main", { className: "mockup" }, [
        createElement("nav", { className: "mock-menu" }, [
          createElement("a", { href: "#" }, ["Opción 1"]),
          createElement("a", { href: "#" }, ["Opción 2"]),
          createElement("a", { href: "#" }, ["Opción 3"]),
          createElement("a", { href: "#" }, ["Opción 4"]),
          createElement("a", { href: "#" }, ["Opción 5"])
        ]),
        createElement("table", { className: "layout-table", cellspacing: "0", cellpadding: "0" }, [
          createElement("tbody", {}, [
            row([
              createElement("td", { className: "layout-left" }, [
                createElement("article", { className: "content-card" }, [
                  createElement("div", { className: "group-label" }, ["Group Name"]),
                  nextImg("Imagen 1", "mock-image mock-hero"),
                  paragraphBlock(3)
                ])
              ]),
              createElement("td", { className: "layout-center" }, [
                createElement("section", { className: "center-stack" }, [
                  createElement("div", { className: "thumb-grid" }, [
                    nextImg("Imagen 2", "mock-image mock-thumb"),
                    nextImg("Imagen 3", "mock-image mock-thumb")
                  ]),
                  createElement("article", {}, [
                    nextImg("Imagen 4", "mock-image mock-hero"),
                    paragraphBlock(1)
                  ]),
                  createElement("div", { className: "thumb-grid" }, [
                    nextImg("Imagen 5", "mock-image mock-thumb"),
                    nextImg("Imagen 6", "mock-image mock-thumb")
                  ])
                ])
              ]),
              createElement("td", { className: "layout-side" }, [
                createElement("aside", { className: "side-stack" }, [
                  nextImg("Imagen 7",  "mock-image"),
                  nextImg("Imagen 8",  "mock-image"),
                  nextImg("Imagen 9",  "mock-image"),
                  nextImg("Imagen 10", "mock-image"),
                  nextImg("Imagen 11", "mock-image")
                ])
              ])
            ])
          ])
        ])
      ])
    );
  }
 
  injectStyles();
 
  if (page === "index") {
    renderIndex(document.body);
  } else if (page === "ejercicio1") {
    renderExercise1(document.body);
  } else if (page === "ejercicio2") {
    renderPage2(document.body);
  } else if (page === "ejercicio3") {
    renderPage3(document.body);
  }
})();