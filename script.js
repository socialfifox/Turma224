const currency = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const item = (id, name, price, specs = {}) => ({ id, name, price, ...specs });
const optional = item("none", "N\u00e3o incluir neste or\u00e7amento", 0);

const categories = [
  {
    id: "cpu", title: "Processador", description: "Desempenho central", required: true, selected: "r5-7600",
    products: [
      item("r5-5600g", "AMD Ryzen 5 5600G | AM4, v\u00eddeo integrado", 829, { socket: "AM4", tdp: 65, igpu: true }),
      item("r5-5600", "AMD Ryzen 5 5600 | AM4", 699, { socket: "AM4", tdp: 65, igpu: false }),
      item("r7-5700x", "AMD Ryzen 7 5700X | AM4", 1099, { socket: "AM4", tdp: 65, igpu: false }),
      item("r5-7600", "AMD Ryzen 5 7600 | AM5, v\u00eddeo integrado", 1399, { socket: "AM5", tdp: 65, igpu: true }),
      item("r7-7700", "AMD Ryzen 7 7700 | AM5, v\u00eddeo integrado", 1899, { socket: "AM5", tdp: 65, igpu: true }),
      item("r7-7800x3d", "AMD Ryzen 7 7800X3D | AM5", 2749, { socket: "AM5", tdp: 120, igpu: true }),
      item("i3-12100", "Intel Core i3-12100 | LGA1700, v\u00eddeo integrado", 699, { socket: "LGA1700", tdp: 60, igpu: true }),
      item("i5-12400f", "Intel Core i5-12400F | LGA1700", 849, { socket: "LGA1700", tdp: 65, igpu: false }),
      item("i5-14400", "Intel Core i5-14400 | LGA1700, v\u00eddeo integrado", 1499, { socket: "LGA1700", tdp: 65, igpu: true }),
      item("i7-14700k", "Intel Core i7-14700K | LGA1700, v\u00eddeo integrado", 2899, { socket: "LGA1700", tdp: 253, igpu: true }),
    ],
  },
  {
    id: "motherboard", title: "Placa-m\u00e3e", description: "Soquete e conex\u00f5es", required: true, selected: "b650m",
    products: [
      item("a520m", "ASUS Prime A520M-E | AM4, DDR4, mATX", 459, { socket: "AM4", ram: "DDR4", form: "mATX", wifi: false, bluetooth: false, m2Slots: 1, sataPorts: 4 }),
      item("b450m", "Gigabyte B450M DS3H | AM4, DDR4, mATX", 529, { socket: "AM4", ram: "DDR4", form: "mATX", wifi: false, bluetooth: false, m2Slots: 1, sataPorts: 4 }),
      item("b550m", "MSI B550M Pro-VDH WiFi | AM4, DDR4, mATX", 739, { socket: "AM4", ram: "DDR4", form: "mATX", wifi: true, bluetooth: true, m2Slots: 2, sataPorts: 4 }),
      item("x570", "ASRock X570 Steel Legend | AM4, DDR4, ATX", 1399, { socket: "AM4", ram: "DDR4", form: "ATX", wifi: false, bluetooth: false, m2Slots: 2, sataPorts: 8 }),
      item("a620m", "ASUS Prime A620M-A | AM5, DDR5, mATX", 749, { socket: "AM5", ram: "DDR5", form: "mATX", wifi: false, bluetooth: false, m2Slots: 2, sataPorts: 4 }),
      item("b650m", "MSI Pro B650M-P | AM5, DDR5, mATX", 979, { socket: "AM5", ram: "DDR5", form: "mATX", wifi: false, bluetooth: false, m2Slots: 2, sataPorts: 4 }),
      item("b650-atx", "Gigabyte B650 Gaming X AX | AM5, DDR5, ATX", 1399, { socket: "AM5", ram: "DDR5", form: "ATX", wifi: true, bluetooth: true, m2Slots: 3, sataPorts: 4 }),
      item("h610m", "ASUS H610M-E | LGA1700, DDR4, mATX", 559, { socket: "LGA1700", ram: "DDR4", form: "mATX", wifi: false, bluetooth: false, m2Slots: 1, sataPorts: 4 }),
      item("b760m4", "Gigabyte B760M D2H AX | LGA1700, DDR4, mATX", 849, { socket: "LGA1700", ram: "DDR4", form: "mATX", wifi: true, bluetooth: true, m2Slots: 2, sataPorts: 4 }),
      item("z790d5", "MSI Z790 Gaming Plus WiFi | LGA1700, DDR5, ATX", 1799, { socket: "LGA1700", ram: "DDR5", form: "ATX", wifi: true, bluetooth: true, m2Slots: 4, sataPorts: 6 }),
    ],
  },
  {
    id: "ram", title: "Mem\u00f3ria RAM", description: "Capacidade e gera\u00e7\u00e3o", required: true, selected: "d5-32-5600",
    products: [
      item("d4-8-2666", "8 GB DDR4 2666 MHz | 1x8", 149, { ram: "DDR4" }),
      item("d4-16-3200", "16 GB DDR4 3200 MHz | 2x8", 279, { ram: "DDR4" }),
      item("d4-32-3200", "32 GB DDR4 3200 MHz | 2x16", 489, { ram: "DDR4" }),
      item("d4-64-3600", "64 GB DDR4 3600 MHz | 2x32", 999, { ram: "DDR4" }),
      item("d5-16-4800", "16 GB DDR5 4800 MHz | 1x16", 309, { ram: "DDR5" }),
      item("d5-32-5200", "32 GB DDR5 5200 MHz | 2x16", 579, { ram: "DDR5" }),
      item("d5-32-5600", "32 GB DDR5 5600 MHz | 2x16", 669, { ram: "DDR5" }),
      item("d5-32-6000", "32 GB DDR5 6000 MHz RGB | 2x16", 789, { ram: "DDR5" }),
      item("d5-64-6000", "64 GB DDR5 6000 MHz | 2x32", 1399, { ram: "DDR5" }),
      item("d5-96-5600", "96 GB DDR5 5600 MHz | 2x48", 2199, { ram: "DDR5" }),
    ],
  },
  {
    id: "gpu", title: "Placa de v\u00eddeo", description: "Gr\u00e1fico dedicado", required: false, selected: "rtx4060",
    products: [optional,
      item("rx6400", "AMD Radeon RX 6400 | 4 GB", 899, { tdp: 53 }),
      item("rx6600", "AMD Radeon RX 6600 | 8 GB", 1299, { tdp: 132 }),
      item("rx7600", "AMD Radeon RX 7600 | 8 GB", 1699, { tdp: 165 }),
      item("rx7700xt", "AMD Radeon RX 7700 XT | 12 GB", 2899, { tdp: 245 }),
      item("rx7800xt", "AMD Radeon RX 7800 XT | 16 GB", 3499, { tdp: 263 }),
      item("rtx3050", "NVIDIA GeForce RTX 3050 | 6 GB", 1199, { tdp: 70 }),
      item("rtx4060", "NVIDIA GeForce RTX 4060 | 8 GB", 1999, { tdp: 115 }),
      item("rtx4060ti", "NVIDIA GeForce RTX 4060 Ti | 8 GB", 2699, { tdp: 160 }),
      item("rtx4070s", "NVIDIA GeForce RTX 4070 Super | 12 GB", 4299, { tdp: 220 }),
      item("rtx4080s", "NVIDIA GeForce RTX 4080 Super | 16 GB", 7599, { tdp: 320 }),
    ],
  },
  {
    id: "storage", title: "Armazenamento", description: "Sistema e arquivos", required: true, selected: "nvme1tb",
    products: [
      item("ssd240", "SSD SATA 240 GB", 149, { sataUsed: 1, m2Used: 0 }), item("ssd480", "SSD SATA 480 GB", 219, { sataUsed: 1, m2Used: 0 }),
      item("ssd1tb", "SSD SATA 1 TB", 399, { sataUsed: 1, m2Used: 0 }), item("nvme256", "SSD NVMe 256 GB", 189, { sataUsed: 0, m2Used: 1 }),
      item("nvme500", "SSD NVMe 500 GB", 289, { sataUsed: 0, m2Used: 1 }), item("nvme1tb", "SSD NVMe PCIe 4.0 1 TB", 449, { sataUsed: 0, m2Used: 1 }),
      item("nvme2tb", "SSD NVMe PCIe 4.0 2 TB", 799, { sataUsed: 0, m2Used: 1 }), item("nvme4tb", "SSD NVMe PCIe 4.0 4 TB", 1699, { sataUsed: 0, m2Used: 1 }),
      item("combo", "SSD NVMe 1 TB + HD SATA 2 TB", 789, { sataUsed: 1, m2Used: 1 }), item("creator", "SSD NVMe 2 TB + HD SATA 4 TB", 1299, { sataUsed: 1, m2Used: 1 }),
    ],
  },
  {
    id: "psu", title: "Fonte", description: "Energia com seguran\u00e7a", required: true, selected: "650gold",
    products: [
      item("450bronze", "450 W | 80 Plus Bronze", 269, { watts: 450 }), item("500bronze", "500 W | 80 Plus Bronze", 299, { watts: 500 }),
      item("550bronze", "550 W | 80 Plus Bronze", 339, { watts: 550 }), item("600bronze", "600 W | 80 Plus Bronze", 399, { watts: 600 }),
      item("650gold", "650 W | 80 Plus Gold", 519, { watts: 650 }), item("750bronze", "750 W | 80 Plus Bronze", 499, { watts: 750 }),
      item("750gold", "750 W modular | 80 Plus Gold", 679, { watts: 750 }), item("850gold", "850 W modular | 80 Plus Gold", 859, { watts: 850 }),
      item("1000gold", "1000 W modular | 80 Plus Gold", 1199, { watts: 1000 }), item("1200platinum", "1200 W modular | 80 Plus Platinum", 1799, { watts: 1200 }),
    ],
  },
  {
    id: "case", title: "Gabinete", description: "Estrutura e airflow", required: true, selected: "air-mesh",
    products: [
      item("compact", "Compact Office | mATX", 179, { supports: ["mATX"] }), item("basic-glass", "Vision Mini Glass | mATX", 249, { supports: ["mATX"] }),
      item("air-mini", "Air Mini Mesh | mATX", 299, { supports: ["mATX"] }), item("air-mesh", "AirFlow Mesh | ATX/mATX", 379, { supports: ["ATX", "mATX"] }),
      item("gamer-rgb", "Gamer RGB View | ATX/mATX", 429, { supports: ["ATX", "mATX"] }), item("silent", "Silent Pro | ATX/mATX", 489, { supports: ["ATX", "mATX"] }),
      item("dualglass", "Dual Glass Mid Tower | ATX/mATX", 579, { supports: ["ATX", "mATX"] }), item("creator-case", "Creator Full Tower | ATX/mATX", 699, { supports: ["ATX", "mATX"] }),
      item("premium", "Premium Aluminum | ATX/mATX", 899, { supports: ["ATX", "mATX"] }), item("showcase", "Showcase Full Tower RGB | ATX/mATX", 1199, { supports: ["ATX", "mATX"] }),
    ],
  },
  {
    id: "cooler", title: "Cooler do processador", description: "Controle t\u00e9rmico", required: true, selected: "tower120",
    products: [
      item("box-am4", "Cooler box AMD | AM4/AM5", 89, { supports: ["AM4", "AM5"] }), item("box-intel", "Cooler box Intel | LGA1700", 89, { supports: ["LGA1700"] }),
      item("lowprofile", "Low Profile 92 mm | universal", 149, { supports: ["AM4", "AM5", "LGA1700"] }), item("tower120", "Air Cooler Tower 120 mm | universal", 219, { supports: ["AM4", "AM5", "LGA1700"] }),
      item("tower-dual", "Air Cooler Dual Fan | universal", 349, { supports: ["AM4", "AM5", "LGA1700"] }), item("rgbtower", "Air Cooler RGB Premium | universal", 399, { supports: ["AM4", "AM5", "LGA1700"] }),
      item("aio120", "Water Cooler AIO 120 mm | universal", 349, { supports: ["AM4", "AM5", "LGA1700"] }), item("aio240", "Water Cooler AIO 240 mm | universal", 549, { supports: ["AM4", "AM5", "LGA1700"] }),
      item("aio360", "Water Cooler AIO 360 mm | universal", 799, { supports: ["AM4", "AM5", "LGA1700"] }), item("aio360lcd", "Water Cooler AIO 360 mm LCD | universal", 1199, { supports: ["AM4", "AM5", "LGA1700"] }),
    ],
  },
  {
    id: "fans", title: "Ventoinhas extras", description: "Fluxo de ar adicional", required: false, selected: "kit3",
    products: [optional,
      item("fan80", "1 fan 80 mm", 29), item("fan120", "1 fan 120 mm", 39), item("fan140", "1 fan 140 mm", 59),
      item("fan120rgb", "1 fan 120 mm RGB", 69), item("kit2", "Kit 2 fans 120 mm", 79), item("kit3", "Kit 3 fans 120 mm", 119),
      item("kit3rgb", "Kit 3 fans RGB + controladora", 229), item("kit5", "Kit 5 fans 120 mm", 249),
      item("kit6rgb", "Kit 6 fans RGB + controle", 379), item("premiumfan", "Kit premium 3 fans ARGB", 489),
    ],
  },
  {
    id: "thermal", title: "Pasta t\u00e9rmica e insumos", description: "Contato t\u00e9rmico e acabamento", required: true, selected: "paste-mid",
    products: [
      item("paste-basic", "Pasta t\u00e9rmica b\u00e1sica 1 g", 15), item("paste-mid", "Pasta t\u00e9rmica premium 2 g", 35),
      item("paste-pro", "Pasta t\u00e9rmica alta performance 4 g", 59), item("pad-basic", "Kit pasta t\u00e9rmica + \u00e1lcool isoprop\u00edlico", 69),
      item("kit-clean", "Kit limpeza + pasta premium", 89), item("pad-ssd", "Pasta premium + thermal pad SSD", 109),
      item("pad-vrm", "Kit thermal pads + pasta 4 g", 149), item("insumos", "Kit completo de insumos e lacres", 179),
      item("enthusiast", "Composto t\u00e9rmico entusiasta + pads", 239), item("workstation-thermal", "Kit t\u00e9rmico workstation completo", 329),
    ],
  },
  {
    id: "power", title: "Prote\u00e7\u00e3o el\u00e9trica", description: "Tomada e seguran\u00e7a externa", required: true, selected: "surge6",
    products: [
      item("filter4", "Filtro de linha 4 tomadas", 49), item("filter6", "Filtro de linha 6 tomadas", 69),
      item("surge4", "Protetor contra surtos 4 tomadas", 99), item("surge6", "Protetor contra surtos 6 tomadas", 139),
      item("surge8", "Protetor contra surtos 8 tomadas", 189), item("surge-usb", "Protetor contra surtos + USB", 249),
      item("ups600", "Nobreak 600 VA", 479), item("ups1200", "Nobreak 1200 VA", 789),
      item("ups1500", "Nobreak senoidal 1500 VA", 1399), item("ups2200", "Nobreak senoidal 2200 VA", 2299),
    ],
  },
  {
    id: "os", title: "Sistema operacional", description: "Software inicial", required: true, selected: "win11home",
    products: [
      item("linuxmint", "Linux Mint | gratuito", 0), item("ubuntu", "Ubuntu Linux | gratuito", 0),
      item("fedora", "Fedora Workstation | gratuito", 0), item("win10home", "Windows 10 Home | licen\u00e7a", 699),
      item("win10pro", "Windows 10 Pro | licen\u00e7a", 999), item("win11home", "Windows 11 Home | licen\u00e7a", 799),
      item("win11pro", "Windows 11 Pro | licen\u00e7a", 1199), item("win11homeinst", "Windows 11 Home + instala\u00e7\u00e3o", 949),
      item("win11proinst", "Windows 11 Pro + instala\u00e7\u00e3o", 1349), item("dualboot", "Dual boot Windows 11 Home + Linux", 1099),
    ],
  },
  {
    id: "monitor", title: "Monitor", description: "Sa\u00edda de imagem", required: false, selected: "ips24",
    products: [optional,
      item("hd19", "19 pol. HD LED", 399), item("fhd21", "21,5 pol. Full HD", 549), item("ips24", "24 pol. IPS Full HD 75 Hz", 699),
      item("gamer24", "24 pol. IPS Full HD 144 Hz", 999), item("gamer27", "27 pol. Full HD 165 Hz", 1399),
      item("qhd27", "27 pol. IPS QHD 165 Hz", 1999), item("ultrawide29", "29 pol. UltraWide Full HD", 1599),
      item("uhd27", "27 pol. IPS 4K", 2199), item("ultrawide34", "34 pol. UltraWide QHD", 2899), item("oled32", "32 pol. OLED 4K", 5999),
    ],
  },
  {
    id: "keyboard", title: "Teclado", description: "Entrada de texto", required: false, selected: "basic-key",
    products: [optional,
      item("basic-key", "Teclado USB ABNT2 b\u00e1sico", 49), item("slim-key", "Teclado slim ABNT2", 79), item("wireless-key", "Teclado sem fio ABNT2", 119),
      item("combo-key", "Teclado multim\u00eddia", 139), item("membrane-rgb", "Teclado gamer membrana RGB", 179), item("mech-blue", "Mec\u00e2nico switch blue", 259),
      item("mech-red", "Mec\u00e2nico switch red", 299), item("mech-tkl", "Mec\u00e2nico TKL RGB", 389), item("mech-wireless", "Mec\u00e2nico sem fio", 549), item("premium-key", "Mec\u00e2nico premium hot-swap", 799),
    ],
  },
  {
    id: "mouse", title: "Mouse", description: "Controle e precisao", required: false, selected: "mouse-office",
    products: [optional,
      item("mouse-office", "Mouse \u00f3ptico USB", 29), item("mouse-wireless", "Mouse sem fio", 59), item("mouse-ergo", "Mouse ergon\u00f4mico", 99),
      item("mouse-rgb", "Mouse gamer RGB 7200 DPI", 119), item("mouse-12k", "Mouse gamer 12000 DPI", 179), item("mouse-light", "Mouse ultraleve gamer", 239),
      item("mouse-mmo", "Mouse MMO 12 botoes", 269), item("mouse-wiregame", "Mouse gamer sem fio", 349), item("mouse-pro", "Mouse competitivo pro", 499), item("mouse-creator", "Mouse produtividade premium", 599),
    ],
  },
  {
    id: "audio", title: "\u00c1udio", description: "Som e comunica\u00e7\u00e3o", required: false, selected: "head-usb",
    products: [optional,
      item("speaker-basic", "Caixas de som USB 2.0", 59), item("head-p2", "Headset P2 com microfone", 79), item("speaker21", "Caixas de som 2.1", 129),
      item("head-usb", "Headset USB com microfone", 169), item("head-rgb", "Headset gamer RGB 7.1", 249), item("soundbar", "Soundbar para escrit\u00f3rio", 279),
      item("studio", "Fone monitor de est\u00fadio", 399), item("head-wireless", "Headset sem fio", 479), item("speaker-bt", "Caixas Bluetooth premium", 549), item("stream-kit", "Kit \u00e1udio para streaming", 899),
    ],
  },
  {
    id: "network", title: "Conectividade", description: "Rede, Wi-Fi e Bluetooth", required: false, selected: "wifi6",
    products: [optional,
      item("cable", "Cabo de rede Cat6 3 m", 25), item("usb-wifi", "Adaptador Wi-Fi USB N", 59), item("bt-usb", "Adaptador Bluetooth USB", 69),
      item("wifi-ac", "Adaptador USB Wi-Fi AC", 119), item("pcie-giga", "Placa de rede Gigabit PCIe", 129), item("wifi5", "Placa PCIe Wi-Fi 5 + Bluetooth", 179),
      item("wifi6", "Placa PCIe Wi-Fi 6 + Bluetooth", 249), item("wifi6e", "Placa PCIe Wi-Fi 6E + Bluetooth", 359), item("net25g", "Placa de rede 2.5 GbE", 389), item("wifi7", "Placa PCIe Wi-Fi 7 + Bluetooth", 599),
    ],
  },
  {
    id: "service", title: "Montagem e servi\u00e7os", description: "Entrega funcional", required: true, selected: "complete",
    products: [
      item("assembly", "Montagem padr\u00e3o e teste de boot", 150), item("assembly-os", "Montagem + instala\u00e7\u00e3o do sistema", 230),
      item("complete", "Montagem + drivers + testes completos", 300), item("organized", "Montagem + cable management premium", 330),
      item("stress", "Montagem + stress test detalhado", 380), item("delivery", "Montagem completa + entrega local", 430),
      item("backup", "Montagem + migra\u00e7\u00e3o de dados", 470), item("gaming", "Montagem gamer + otimiza\u00e7\u00e3o", 520),
      item("creator", "Montagem workstation + calibra\u00e7\u00e3o", 590), item("warranty", "Montagem completa + suporte 90 dias", 650),
    ],
  },
];

const $ = (selector) => document.querySelector(selector);
const categoriesContainer = $("#categories");
const selectedList = $("#selected-items");
const compatibility = $("#compatibility");
const marginSelect = $("#margin");
const builder = $("#pc-builder");
const formMessage = $("#form-message");
const searchProviderSelect = $("#search-provider");
const searchProviderNote = $("#search-provider-note");
const activeProvider = $("#active-provider");
const selections = Object.fromEntries(categories.map((category) => [category.id, category.selected]));
let storageSelections = [selections.storage];
let customProductCounter = 0;

const specificationFields = {
  cpu: [
    { name: "socket", label: "Soquete", options: ["AM4", "AM5", "LGA1700"] },
    { name: "tdp", label: "Consumo (W)", type: "number", value: "65" },
    { name: "igpu", label: "Possui v\u00eddeo integrado", type: "checkbox" },
  ],
  motherboard: [
    { name: "socket", label: "Soquete", options: ["AM4", "AM5", "LGA1700"] },
    { name: "ram", label: "Mem\u00f3ria", options: ["DDR4", "DDR5"] },
    { name: "form", label: "Formato", options: ["mATX", "ATX"] },
    { name: "m2Slots", label: "Slots M.2 SSD", type: "number", value: "2" },
    { name: "sataPorts", label: "Portas SATA", type: "number", value: "4" },
    { name: "wifi", label: "Wi-Fi integrado", type: "checkbox" },
    { name: "bluetooth", label: "Bluetooth integrado", type: "checkbox" },
  ],
  ram: [{ name: "ram", label: "Gera\u00e7\u00e3o", options: ["DDR4", "DDR5"] }],
  gpu: [{ name: "tdp", label: "Consumo (W)", type: "number", value: "120" }],
  storage: [{ name: "connector", label: "Conector ocupado", options: ["NVMe (M.2)", "SATA"] }],
  psu: [{ name: "watts", label: "Pot\u00eancia (W)", type: "number", value: "650" }],
  case: [{ name: "supportsForm", label: "Suporta placa-m\u00e3e", options: ["mATX", "ATX e mATX"] }],
  cooler: [{ name: "supportsSocket", label: "Compatibilidade", options: ["Universal", "AM4/AM5", "LGA1700"] }],
};

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  }[character]));
}

function categoryById(categoryId) {
  return categories.find((category) => category.id === categoryId);
}

function productById(categoryId, productId) {
  return categoryById(categoryId).products.find((product) => product.id === productId);
}

function optionMarkup(category, selection, allowNone = false) {
  const options = allowNone && !category.products.some((product) => product.id === "none")
    ? [optional, ...category.products]
    : category.products;
  return options.map((product) => `
    <option value="${product.id}" ${product.id === selection ? "selected" : ""}>
      ${escapeHTML(product.name)} - ${currency.format(product.price)}
    </option>
  `).join("");
}

function storageMarkup() {
  const storage = categoryById("storage");
  return `
    <div class="storage-list" id="storage-list">
      ${storageSelections.map((selection, index) => `
        <div class="storage-row">
          <label class="sr-only" for="storage-${index}">Armazenamento ${index + 1}</label>
          <select id="storage-${index}" data-storage-index="${index}">
            ${optionMarkup(storage, selection, index > 0)}
          </select>
          ${index > 0 ? `<button class="storage-remove" type="button" data-action="remove-storage" data-index="${index}" aria-label="Remover armazenamento ${index + 1}">&times;</button>` : ""}
        </div>
      `).join("")}
    </div>
  `;
}

function customFieldMarkup(categoryId) {
  return (specificationFields[categoryId] || []).map((field) => {
    if (field.type === "checkbox") {
      return `<label class="checkbox-field"><input type="checkbox" data-spec="${field.name}" /> ${field.label}</label>`;
    }
    if (field.options) {
      return `<label>${field.label}<select data-spec="${field.name}">${field.options.map((value) => `<option>${value}</option>`).join("")}</select></label>`;
    }
    return `<label>${field.label}<input data-spec="${field.name}" type="${field.type}" min="0" value="${field.value}" required /></label>`;
  }).join("");
}

function motherboardSpecsMarkup() {
  const motherboard = selectedProduct("motherboard");
  const occupied = storageUse();
  return `
    <div class="motherboard-specs" id="motherboard-specs">
      <strong>Recursos desta placa-m\u00e3e</strong>
      <span>Wi-Fi<b>${motherboard.wifi ? "Integrado" : "N\u00e3o possui"}</b></span>
      <span>Bluetooth<b>${motherboard.bluetooth ? "Integrado" : "N\u00e3o possui"}</b></span>
      <span>SSD M.2 NVMe<b>${occupied.m2}/${motherboard.m2Slots} slot(s) usado(s)</b></span>
      <span>SSD/HD SATA<b>${occupied.sata}/${motherboard.sataPorts} porta(s) usada(s)</b></span>
    </div>
  `;
}

function renderCategory(category) {
  const isStorage = category.id === "storage";
  return `
    <article class="part" data-category="${category.id}">
      <div class="part-head">
        <div>
          <h3>${category.title}</h3>
          <p>${category.description} | ${category.products.filter((product) => product.id !== "none").length} op\u00e7\u00f5es</p>
        </div>
        <span class="tag ${category.required ? "" : "optional"}">${category.required ? "essencial" : "opcional"}</span>
      </div>
      ${isStorage ? storageMarkup() : `
        <label class="sr-only" for="${category.id}">Escolha ${category.title}</label>
        <select class="category-select" id="${category.id}" name="${category.id}">
          ${optionMarkup(category, selections[category.id])}
        </select>
      `}
      ${category.id === "motherboard" ? motherboardSpecsMarkup() : ""}
      <div class="part-actions">
        ${isStorage ? `<button class="storage-add" type="button" data-action="add-storage">+ Adicionar outro disco</button>` : "<span></span>"}
        <button class="add-product-toggle" type="button" data-action="toggle-custom">+ Nova pe\u00e7a</button>
      </div>
      <div class="custom-product" data-custom-product>
        <h4>Cadastrar item em ${category.title}</h4>
        <label>Nome / modelo<input type="text" data-custom-name placeholder="Ex.: Modelo personalizado" required /></label>
        <label>Pre\u00e7o (R$)<input type="number" data-custom-price min="0" step="0.01" placeholder="0,00" required /></label>
        <div class="custom-fields">${customFieldMarkup(category.id)}</div>
        <div class="custom-buttons">
          <button class="custom-save" type="button" data-action="save-custom">Adicionar e selecionar</button>
          <button class="custom-cancel" type="button" data-action="toggle-custom">Cancelar</button>
        </div>
      </div>
    </article>
  `;
}

function renderCategories() {
  categoriesContainer.innerHTML = categories.map(renderCategory).join("");
}

function selectedProduct(categoryId) {
  return productById(categoryId, selections[categoryId]);
}

function selectedStorageProducts() {
  return storageSelections.map((selection) => productById("storage", selection)).filter((product) => product && product.id !== "none");
}

function storageUse() {
  return selectedStorageProducts().reduce((usage, product) => ({
    m2: usage.m2 + (product.m2Used || 0),
    sata: usage.sata + (product.sataUsed || 0),
  }), { m2: 0, sata: 0 });
}

const searchProviders = {
  google: {
    label: "Google Shopping",
    description: "Cada pe\u00e7a inclui uma busca no Google Shopping para comparar ofertas atuais.",
    link: (product) => `https://www.google.com/search?tbm=shop&hl=pt-BR&q=${encodeURIComponent(`comprar ${product.name}`)}`,
  },
  paraguai: {
    label: "Compras Paraguai",
    description: "Cada pe\u00e7a inclui uma busca no Compras Paraguai para comparar lojas e valores dispon\u00edveis.",
    link: (product) => `https://www.comprasparaguai.com.br/busca/?q=${encodeURIComponent(product.name)}`,
  },
};

function selectedSearchProvider() {
  return searchProviders[searchProviderSelect.value] || searchProviders.google;
}

function productSearchLink(product) {
  return selectedSearchProvider().link(product);
}

function loadSavedSearchProvider() {
  try {
    return localStorage.getItem("224do25-search-provider");
  } catch (error) {
    return null;
  }
}

function saveSearchProvider(providerId) {
  try {
    localStorage.setItem("224do25-search-provider", providerId);
  } catch (error) {
    // The selected provider still works for the current page session.
  }
}

function chosenProducts() {
  const chosen = categories
    .filter((category) => category.id !== "storage")
    .map((category) => ({ categoryId: category.id, label: category.title, product: selectedProduct(category.id), searchable: category.id !== "service" }))
    .filter(({ product }) => product.id !== "none");
  selectedStorageProducts().forEach((product, index) => chosen.splice(4 + index, 0, {
    categoryId: "storage",
    label: `Armazenamento ${index + 1}`,
    product,
    searchable: true,
  }));
  return chosen;
}

function technicalSpecifications(categoryId, product) {
  switch (categoryId) {
    case "cpu":
      return [`Soquete: ${product.socket}`, `TDP: ${product.tdp} W`, `V\u00eddeo integrado: ${product.igpu ? "sim" : "n\u00e3o"}`];
    case "motherboard":
      return [
        `Soquete: ${product.socket}`,
        `Mem\u00f3ria suportada: ${product.ram}`,
        `Formato: ${product.form}`,
        `Wi-Fi: ${product.wifi ? "integrado" : "n\u00e3o possui"}`,
        `Bluetooth: ${product.bluetooth ? "integrado" : "n\u00e3o possui"}`,
        `Armazenamento: ${product.m2Slots} slot(s) M.2 e ${product.sataPorts} porta(s) SATA`,
      ];
    case "ram":
      return [`Tecnologia: ${product.ram}`, `Kit selecionado: ${product.name}`];
    case "gpu":
      return [`Consumo/TDP: ${product.tdp} W`, `Modelo selecionado: ${product.name}`];
    case "storage":
      return [
        `Interface utilizada: ${(product.m2Used || 0) > 0 ? "M.2 NVMe" : "SATA"}`,
        `Portas ocupadas: ${product.m2Used || 0} M.2 / ${product.sataUsed || 0} SATA`,
      ];
    case "psu":
      return [`Pot\u00eancia: ${product.watts} W`, `Modelo/certifica\u00e7\u00e3o: ${product.name}`];
    case "case":
      return [`Formato de placa-m\u00e3e suportado: ${(product.supports || []).join(" / ")}`];
    case "cooler":
      return [`Soquetes suportados: ${(product.supports || []).join(" / ")}`];
    default:
      return [`Especifica\u00e7\u00e3o cadastrada: ${product.name}`];
  }
}

function assessConfiguration() {
  const cpu = selectedProduct("cpu");
  const motherboard = selectedProduct("motherboard");
  const ram = selectedProduct("ram");
  const gpu = selectedProduct("gpu");
  const psu = selectedProduct("psu");
  const pcCase = selectedProduct("case");
  const cooler = selectedProduct("cooler");
  const occupiedStorage = storageUse();
  const problems = [];
  const notices = [];

  if (cpu.socket !== motherboard.socket) {
    problems.push(`Processador ${cpu.socket} n\u00e3o encaixa na placa-m\u00e3e ${motherboard.socket}.`);
  }
  if (ram.ram !== motherboard.ram) {
    problems.push(`Mem\u00f3ria ${ram.ram} n\u00e3o \u00e9 compat\u00edvel com a placa-m\u00e3e ${motherboard.ram}.`);
  }
  if (!cooler.supports.includes(cpu.socket)) {
    problems.push(`Cooler selecionado n\u00e3o suporta o soquete ${cpu.socket}.`);
  }
  if (!pcCase.supports.includes(motherboard.form)) {
    problems.push(`Gabinete n\u00e3o comporta placa-m\u00e3e no formato ${motherboard.form}.`);
  }
  if (!cpu.igpu && gpu.id === "none") {
    problems.push("Este processador n\u00e3o possui v\u00eddeo integrado: adicione uma placa de v\u00eddeo.");
  }
  if (occupiedStorage.m2 > motherboard.m2Slots) {
    problems.push(`Armazenamento excede os slots M.2: ${occupiedStorage.m2} SSDs para ${motherboard.m2Slots} slot(s) dispon\u00edvel(is).`);
  }
  if (occupiedStorage.sata > motherboard.sataPorts) {
    problems.push(`Armazenamento excede as portas SATA: ${occupiedStorage.sata} disco(s) para ${motherboard.sataPorts} porta(s) dispon\u00edvel(is).`);
  }

  const consumption = cpu.tdp + (gpu.tdp || 0) + 120;
  const recommendedPsu = Math.ceil((consumption * 1.35) / 50) * 50;
  if (psu.watts < recommendedPsu) {
    problems.push(`Fonte insuficiente: recomendamos pelo menos ${recommendedPsu} W para esta montagem.`);
  } else {
    notices.push(`Consumo estimado ${consumption} W; fonte recomendada a partir de ${recommendedPsu} W.`);
  }

  return { problems, notices };
}

function updateBudget() {
  const chosen = chosenProducts();
  const searchProvider = selectedSearchProvider();
  const subtotal = chosen.reduce((sum, { product }) => sum + product.price, 0);
  const margin = Number(marginSelect.value);
  const adjustment = subtotal * (margin / 100);
  const total = subtotal + adjustment;

  selectedList.innerHTML = chosen.map(({ label, product, searchable }) => `
    <li>
      <span>${label}<small>${escapeHTML(product.name)}</small></span>
      <span class="item-price">
        <strong>${currency.format(product.price)}</strong>
        ${searchable ? `<a class="shopping-link" href="${productSearchLink(product)}" target="_blank" rel="noopener noreferrer">Comparar em ${searchProvider.label}</a>` : ""}
      </span>
    </li>
  `).join("");
  $("#subtotal").textContent = currency.format(subtotal);
  $("#adjustment").textContent = currency.format(adjustment);
  $("#total").textContent = currency.format(total);
  searchProviderNote.textContent = searchProvider.description;
  activeProvider.textContent = searchProvider.label;

  const check = assessConfiguration();
  if (check.problems.length) {
    compatibility.className = "compatibility error";
    compatibility.innerHTML = `<strong>Revise a configura\u00e7\u00e3o</strong>${check.problems.map((message) => `<span>${message}</span>`).join("")}`;
  } else {
    compatibility.className = "compatibility ok";
    compatibility.innerHTML = `<strong>Configura\u00e7\u00e3o compat\u00edvel</strong><span>${check.notices[0]}</span>`;
  }
  const specs = $("#motherboard-specs");
  if (specs) {
    specs.outerHTML = motherboardSpecsMarkup();
  }
}

function pdfText(value) {
  return String(value)
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapPdfText(text, maxLength) {
  const words = pdfText(text).split(/\s+/);
  const lines = [];
  let line = "";
  words.forEach((word) => {
    const nextLine = line ? `${line} ${word}` : word;
    if (nextLine.length > maxLength && line) {
      lines.push(line);
      line = word;
    } else {
      line = nextLine;
    }
  });
  if (line) lines.push(line);
  return lines;
}

function makePdfDocument(customerName, note) {
  const chosen = chosenProducts();
  const searchProvider = selectedSearchProvider();
  const subtotal = chosen.reduce((sum, { product }) => sum + product.price, 0);
  const margin = Number(marginSelect.value);
  const adjustment = subtotal * (margin / 100);
  const total = subtotal + adjustment;
  const check = assessConfiguration();
  const date = new Intl.DateTimeFormat("pt-BR").format(new Date());
  const pages = [];
  let lines = [];
  let annotations = [];
  let cursorY = 795;

  const addText = (text, size = 10, x = 50, color = "0.1 0.15 0.22") => {
    if (cursorY < 62) {
      pages.push({ lines, annotations });
      lines = [];
      annotations = [];
      cursorY = 795;
    }
    lines.push(`${color} rg BT /F1 ${size} Tf ${x} ${cursorY} Td (${pdfText(text)}) Tj ET`);
    cursorY -= size + 6;
  };
  const addBlank = (height = 10) => { cursorY -= height; };
  const addLink = (text, url) => {
    if (cursorY < 62) {
      pages.push({ lines, annotations });
      lines = [];
      annotations = [];
      cursorY = 795;
    }
    const linkY = cursorY;
    addText(text, 8, 63, "0.03 0.35 0.62");
    annotations.push({ x1: 60, y1: linkY - 3, x2: 525, y2: linkY + 10, url });
  };

  addText("224do25 - Orcamento de computador", 19, 50, "0.03 0.47 0.82");
  addText(`Cliente: ${customerName || "Nao informado"}    Data: ${date}`, 11);
  addText(`Pesquisa de precos: ${searchProvider.label}`, 10);
  if (note) {
    wrapPdfText(`Observacao: ${note}`, 82).forEach((line) => addText(line, 10));
  }
  addBlank(8);
  addText("Componentes selecionados", 14, 50, "0.03 0.47 0.82");

  chosen.forEach(({ categoryId, label, product, searchable }) => {
    addText(`${label}: ${product.name} - ${currency.format(product.price)}`, 9);
    technicalSpecifications(categoryId, product).forEach((specification) => {
      wrapPdfText(`  ${specification}`, 88).forEach((line) => addText(line, 8, 63, "0.35 0.4 0.47"));
    });
    if (searchable) {
      addLink(`Comparar ofertas em ${searchProvider.label}`, productSearchLink(product));
    }
    addBlank(3);
  });

  addBlank(4);
  addText(`Subtotal: ${currency.format(subtotal)}`, 11);
  addText(`Margem comercial (${margin}%): ${currency.format(adjustment)}`, 11);
  addText(`TOTAL: ${currency.format(total)}`, 16, 50, "0.86 0.15 0.1");
  addBlank(10);
  addText(check.problems.length ? "Compatibilidade: revisar configuracao" : "Compatibilidade: configuracao compativel", 12, 50, check.problems.length ? "0.86 0.15 0.1" : "0.03 0.47 0.82");
  (check.problems.length ? check.problems : check.notices).forEach((message) => {
    wrapPdfText(message, 90).forEach((line) => addText(`- ${line}`, 9));
  });
  addBlank(10);
  addText("Precos de referencia para atividade academica. Confirme valores e disponibilidade antes da compra.", 8);
  pages.push({ lines, annotations });

  const objects = [];
  const addObject = (content) => {
    objects.push(content);
    return objects.length;
  };
  const catalogId = addObject("");
  const pagesId = addObject("");
  const fontId = addObject("<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>");
  const pageIds = [];

  pages.forEach((page) => {
    const stream = page.lines.join("\n");
    const contentId = addObject(`<< /Length ${stream.length} >>\nstream\n${stream}\nendstream`);
    const annotationIds = page.annotations.map((annotation) => addObject(
      `<< /Type /Annot /Subtype /Link /Rect [${annotation.x1} ${annotation.y1} ${annotation.x2} ${annotation.y2}] /Border [0 0 0] /A << /S /URI /URI (${pdfText(annotation.url)}) >> >>`
    ));
    const annotationsReference = annotationIds.length ? `/Annots [${annotationIds.map((id) => `${id} 0 R`).join(" ")}]` : "";
    const pageId = addObject(`<< /Type /Page /Parent ${pagesId} 0 R /MediaBox [0 0 595 842] /Contents ${contentId} 0 R /Resources << /Font << /F1 ${fontId} 0 R >> >> ${annotationsReference} >>`);
    pageIds.push(pageId);
  });

  objects[catalogId - 1] = `<< /Type /Catalog /Pages ${pagesId} 0 R >>`;
  objects[pagesId - 1] = `<< /Type /Pages /Kids [${pageIds.map((id) => `${id} 0 R`).join(" ")}] /Count ${pageIds.length} >>`;

  let pdf = "%PDF-1.4\n";
  const offsets = [0];
  objects.forEach((object, index) => {
    offsets.push(pdf.length);
    pdf += `${index + 1} 0 obj\n${object}\nendobj\n`;
  });
  const xrefStart = pdf.length;
  pdf += `xref\n0 ${objects.length + 1}\n0000000000 65535 f \n`;
  offsets.slice(1).forEach((offset) => {
    pdf += `${String(offset).padStart(10, "0")} 00000 n \n`;
  });
  pdf += `trailer\n<< /Size ${objects.length + 1} /Root ${catalogId} 0 R >>\nstartxref\n${xrefStart}\n%%EOF`;
  return new Blob([pdf], { type: "application/pdf" });
}

function downloadBudgetPdf() {
  const customer = $("#client-name").value.trim() || "cliente";
  const note = $("#client-note").value.trim();
  const filename = `orcamento-pc-${customer.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "") || "cliente"}.pdf`;
  const url = URL.createObjectURL(makePdfDocument(customer, note));
  const link = document.createElement("a");
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  link.remove();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function updateCatalogStats() {
  $("#product-count").textContent = categories.reduce((sum, category) => sum + category.products.filter((product) => product.id !== "none").length, 0);
  $("#category-count").textContent = categories.length;
}

function createCustomSpecs(categoryId, card) {
  const value = (name) => card.querySelector(`[data-spec="${name}"]`)?.value;
  const checked = (name) => card.querySelector(`[data-spec="${name}"]`)?.checked || false;
  switch (categoryId) {
    case "cpu":
      return { socket: value("socket"), tdp: Number(value("tdp")), igpu: checked("igpu") };
    case "motherboard":
      return { socket: value("socket"), ram: value("ram"), form: value("form"), m2Slots: Number(value("m2Slots")), sataPorts: Number(value("sataPorts")), wifi: checked("wifi"), bluetooth: checked("bluetooth") };
    case "ram":
      return { ram: value("ram") };
    case "gpu":
      return { tdp: Number(value("tdp")) };
    case "storage":
      return value("connector") === "SATA" ? { m2Used: 0, sataUsed: 1 } : { m2Used: 1, sataUsed: 0 };
    case "psu":
      return { watts: Number(value("watts")) };
    case "case":
      return { supports: value("supportsForm") === "ATX e mATX" ? ["ATX", "mATX"] : ["mATX"] };
    case "cooler":
      if (value("supportsSocket") === "Universal") return { supports: ["AM4", "AM5", "LGA1700"] };
      if (value("supportsSocket") === "AM4/AM5") return { supports: ["AM4", "AM5"] };
      return { supports: ["LGA1700"] };
    default:
      return {};
  }
}

function addCustomProduct(categoryId, card) {
  const nameField = card.querySelector("[data-custom-name]");
  const priceField = card.querySelector("[data-custom-price]");
  const invalidField = card.querySelector("[data-custom-product] input:invalid");
  if (invalidField) {
    invalidField.reportValidity();
    return;
  }
  const name = nameField.value.trim();
  const price = Number(priceField.value);
  if (!name || !Number.isFinite(price) || price < 0) {
    nameField.focus();
    return;
  }
  const category = categoryById(categoryId);
  const customId = `custom-${categoryId}-${++customProductCounter}`;
  category.products.push(item(customId, name, price, createCustomSpecs(categoryId, card)));
  if (categoryId === "storage") {
    storageSelections[0] = customId;
  } else {
    selections[categoryId] = customId;
  }
  renderCategories();
  updateCatalogStats();
  updateBudget();
}

function resetConfiguration() {
  categories.forEach((category) => {
    selections[category.id] = category.selected;
  });
  storageSelections = [categoryById("storage").selected];
  marginSelect.value = "10";
  formMessage.textContent = "";
  renderCategories();
  updateBudget();
}

renderCategories();
updateCatalogStats();
$("#year").textContent = new Date().getFullYear();
const savedSearchProvider = loadSavedSearchProvider();
if (savedSearchProvider && searchProviders[savedSearchProvider]) {
  searchProviderSelect.value = savedSearchProvider;
}
builder.addEventListener("change", (event) => {
  if (event.target.matches(".category-select")) {
    selections[event.target.id] = event.target.value;
    updateBudget();
  }
  if (event.target.matches("[data-storage-index]")) {
    storageSelections[Number(event.target.dataset.storageIndex)] = event.target.value;
    updateBudget();
  }
});
builder.addEventListener("click", (event) => {
  const button = event.target.closest("button[data-action]");
  if (!button) return;
  const action = button.dataset.action;
  const card = button.closest("[data-category]");
  const categoryId = card.dataset.category;
  if (action === "add-storage") {
    storageSelections.push("none");
    card.querySelector("#storage-list").outerHTML = storageMarkup();
    updateBudget();
  }
  if (action === "remove-storage") {
    storageSelections.splice(Number(button.dataset.index), 1);
    card.querySelector("#storage-list").outerHTML = storageMarkup();
    updateBudget();
  }
  if (action === "toggle-custom") {
    card.querySelector("[data-custom-product]").classList.toggle("open");
  }
  if (action === "save-custom") {
    addCustomProduct(categoryId, card);
  }
});
marginSelect.addEventListener("change", updateBudget);
searchProviderSelect.addEventListener("change", () => {
  saveSearchProvider(searchProviderSelect.value);
  updateBudget();
});
$("#reset-config").addEventListener("click", resetConfiguration);
$("#download-budget").addEventListener("click", downloadBudgetPdf);
$("#client-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const customer = $("#client-name").value.trim().split(" ")[0];
  downloadBudgetPdf();
  formMessage.textContent = `Or\u00e7amento de ${customer} gerado e baixado em PDF.`;
});

const menuButton = $(".menu-toggle");
const navigation = $(".nav-links");
menuButton.addEventListener("click", () => {
  const open = navigation.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
  document.body.classList.toggle("menu-open", open);
});
navigation.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    navigation.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
    document.body.classList.remove("menu-open");
  }
});
window.addEventListener("scroll", () => $(".site-header").classList.toggle("scrolled", window.scrollY > 10));
updateBudget();
