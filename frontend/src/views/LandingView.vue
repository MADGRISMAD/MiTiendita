<template>
  <div class="landing" ref="root">
    <header class="nav" :class="{ solid: pastHero || menuOpen }">
      <a href="#top" class="nav-brand" aria-label="Mi Tiendita, ir al inicio">
        <img src="/logo.svg" alt="" width="40" height="40" />
        <BrandName tone="dark" />
      </a>
      <nav id="nav-links" class="nav-links" :class="{ open: menuOpen }" aria-label="Secciones" @click="menuOpen = false">
        <a href="#primer-dia">Cómo funciona</a>
        <a href="#inventario-magico">Inventario Mágico</a>
        <a href="#giros">Giros</a>
        <a href="#planes">Planes</a>
        <a href="#proveedores">Sé proveedor</a>
        <router-link v-if="!loggedIn" class="only-menu" to="/login">Ingresar</router-link>
      </nav>
      <div class="nav-actions">
        <router-link v-if="loggedIn" class="btn lime sm" :to="{ name: homeRoute }">Ir al sistema</router-link>
        <template v-else>
          <router-link class="nav-login" to="/login">Ingresar</router-link>
          <router-link class="btn lime sm" to="/register">Probar gratis</router-link>
        </template>
        <button type="button" class="menu-btn" :aria-expanded="menuOpen" aria-controls="nav-links" @click="menuOpen = !menuOpen">
          {{ menuOpen ? "Cerrar" : "Menú" }}
        </button>
      </div>
    </header>

    <main id="top">
      <!-- ═══ PORTADA: la cortina sube y la tienda abre ═══ -->
      <section class="hero">
        <div class="stage">
          <img class="shot" src="/landing/mostrador.webp" alt="" width="2000" height="1333" fetchpriority="high" />
          <h1><span>Abre</span> <span>hoy</span></h1>
          <img class="shot front" src="/landing/tendero.webp" alt="Tendero sonriente detrás del mostrador de su tienda" width="2000" height="1333" fetchpriority="high" />
        </div>
        <div class="hero-band">
          <div class="wrap">
            <div class="hero-copy">
              <p class="hero-lead">Tu tienda lista para cobrar desde el primer día.</p>
              <p>En el celular o la computadora que ya tienes, con o sin internet.</p>
              <div class="acts">
                <router-link v-if="!loggedIn" class="btn dark" to="/register">Probar 3 días gratis</router-link>
                <router-link v-else class="btn dark" :to="{ name: homeRoute }">Abrir caja</router-link>
                <a class="btn line" href="#planes">Ver precios</a>
              </div>
              <p class="hero-note">Sin tarjeta. Cancela cuando quieras.</p>
            </div>
            <div class="sale" role="img" aria-label="Ejemplo de una venta: tres productos, total 61 pesos, recibes 100 y das 39 de cambio">
              <ul>
                <li><span>Refresco 600 ml</span><b>$22.00</b></li>
                <li><span>Pan dulce<small>2 piezas a $9.00</small></span><b>$18.00</b></li>
                <li><span>Jitomate<small>0.750 kg a $28.00</small></span><b>$21.00</b></li>
              </ul>
              <p class="sale-total"><span>Total</span><b>$61.00</b></p>
              <p class="sale-pay"><span>Recibes $100.00</span><span>Cambio $39.00</span></p>
              <span class="sale-btn">Cobrar</span>
            </div>
          </div>
        </div>
        <span ref="heroEnd" class="hero-end" aria-hidden="true"></span>
        <div class="shutter" aria-hidden="true"></div>
      </section>

      <!-- ═══ PRIMER DÍA ═══ -->
      <section id="primer-dia" class="day">
        <img class="day-photo" src="/landing/mercado.webp" alt="Puesto con jitomate, pimiento y limón" width="1800" height="1200" loading="lazy" />
        <div class="wrap">
          <div class="day-card">
            <h2>Los productos ya vienen cargados. Tú pones el precio.</h2>
            <p>
              Vendes algo por primera vez, la caja te pregunta cuánto cuesta y ya no lo vuelve a preguntar.
              Haz la prueba:
            </p>
            <div class="demo">
              <form v-if="demoItem" class="ask" novalidate @submit.prevent="demoSave">
                <h3>Ponle precio</h3>
                <p>{{ demoItem.name }} todavía no tiene precio.</p>
                <label for="demo-price">Precio por {{ demoItem.unit }}</label>
                <div class="ask-row">
                  <span class="ask-input">
                    <i aria-hidden="true">$</i>
                    <input id="demo-price" v-model="demo.price" type="number" min="0" step="0.01" inputmode="decimal" :placeholder="demoItem.hint" :aria-invalid="Boolean(demo.error)" aria-describedby="demo-err" />
                  </span>
                  <button type="submit" class="btn dark">Guardar y agregar</button>
                </div>
                <p id="demo-err" class="ask-err" role="alert">{{ demo.error }}</p>
              </form>
              <div v-else class="ask done">
                <h3>Listo, ya tienen precio</h3>
                <p>La próxima vez solo los escaneas o los buscas por nombre, y cobras.</p>
                <button type="button" class="btn quiet" @click="demoReset">Hacerlo otra vez</button>
              </div>
              <div class="mini" aria-live="polite">
                <TransitionGroup name="row" tag="ul">
                  <li v-for="s in demo.sold" :key="s.name"><span>{{ s.name }}</span><b>{{ money(s.price) }}</b></li>
                </TransitionGroup>
                <p v-if="!demo.sold.length" class="mini-empty">Aquí se arma el ticket.</p>
                <p class="mini-total"><span>Total</span><b>{{ money(demoTotal) }}</b></p>
              </div>
            </div>
            <p class="fine">
              Los 181 productos precargados son para abarrotes, conveniencia y comercio general. En otros giros
              subes los tuyos con una lista o una foto.
            </p>
          </div>
        </div>
      </section>

      <!-- ═══ SIN INTERNET ═══ -->
      <section id="por-que-nube" class="net">
        <div class="wrap net-grid">
          <div class="net-copy">
            <h2>Se va el internet. La fila sigue avanzando.</h2>
            <p>
              Las ventas se guardan en tu equipo y se suben solas cuando vuelve la conexión.
              Apaga el internet y cobra:
            </p>
            <div class="till" :class="{ off: !net.online }">
              <p class="till-state" role="status"><i aria-hidden="true"></i>{{ netText }}</p>
              <p class="till-num"><span>Ventas de hoy</span><b>{{ net.sales }}</b></p>
              <div class="acts">
                <button type="button" class="btn lime" @click="netSell">Cobrar otra venta</button>
                <button type="button" class="btn line" :aria-pressed="!net.online" @click="netToggle">
                  {{ net.online ? "Quitar el internet" : "Regresar el internet" }}
                </button>
              </div>
            </div>
          </div>
          <img class="net-photo" src="/landing/puesto.webp" alt="Vendedora con mandil azul en su puesto de verduras" width="1000" height="1300" loading="lazy" />
          <ul class="facts">
            <li><h3>Se descompuso la compu</h3><p>Entras desde otro equipo y ahí están tu catálogo, tus ventas y tus cortes.</p></li>
            <li><h3>No estás en la tienda</h3><p>Ves cuánto se vendió hoy desde tu celular, sin esperar al corte de la noche.</p></li>
            <li><h3>Sale una mejora</h3><p>Llega sola. No hay discos, memorias ni visitas para actualizar.</p></li>
          </ul>
        </div>
      </section>

      <!-- ═══ INVENTARIO MÁGICO ═══ -->
      <section id="inventario-magico" class="magic">
        <div class="wrap">
          <div class="head">
            <h2>Tómale foto a la nota y el inventario se llena solo</h2>
            <p>
              Con <strong>Inventario Mágico</strong> escribes la lista o subes la foto del proveedor. Mi Tiendita reconoce
              productos, cantidades y costos; tú revisas y confirmas.
            </p>
          </div>
          <div class="magic-grid">
            <div class="note" role="img" aria-label="Nota a mano: 24 refresco 600 a 14, 12 aceite 1 litro a 36, 10 frijol 1 kilo a 31">
              <p>Nota del martes</p>
              <p>24 refresco 600 a $14</p>
              <p>12 aceite 1 L a $36</p>
              <p>10 frijol 1 kg a $31</p>
            </div>
            <svg class="arrow" viewBox="0 0 48 24" width="72" height="36" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M2 12h42M34 3l10 9-10 9" /></svg>
            <table class="stock">
              <caption>Tu inventario</caption>
              <thead><tr><th scope="col">Producto</th><th scope="col">Entran</th><th scope="col">Costo</th></tr></thead>
              <tbody>
                <tr><td>Refresco 600 ml</td><td>24</td><td>$14.00</td></tr>
                <tr><td>Aceite 1 L</td><td>12</td><td>$36.00</td></tr>
                <tr><td>Frijol negro 1 kg</td><td>10</td><td>$31.00</td></tr>
              </tbody>
            </table>
          </div>
          <div id="precio-magico" class="price-up">
            <div>
              <h3>Si el costo sube, te avisa</h3>
              <p>
                Con <strong>Precio Mágico</strong>, la foto de la factura también compara costos y te sugiere el precio
                al público para que no pierdas ganancia.
              </p>
            </div>
            <dl>
              <div><dt>Te costaba</dt><dd>$14.00</dd></div>
              <div><dt>Ahora cuesta</dt><dd>$15.50</dd></div>
              <div class="hit"><dt>Precio sugerido</dt><dd>$24.50</dd></div>
            </dl>
          </div>
          <p class="fine">Cada revisión cuenta como un uso del mes, sea de inventario o de precio: Básico 50, Crecimiento 150 y Pro 500.</p>
        </div>
      </section>

      <!-- ═══ GIROS ═══ -->
      <section id="giros" class="giros">
        <div class="wrap">
          <div class="head">
            <h2>Para el tipo de tienda que tienes</h2>
            <p>Por pieza, por kilo, con lote o sin código. Elige la tuya.</p>
          </div>
          <div class="panels">
            <article v-for="(g, i) in GIROS" :key="g.slug" class="panel" :class="{ on: giro === i }">
              <img :src="`/landing/${g.img}.webp`" alt="" width="900" height="1000" loading="lazy" />
              <h3><button type="button" :aria-expanded="giro === i" :aria-controls="`giro-${i}`" @click="giro = i"><span>{{ g.name }}</span></button></h3>
              <div :id="`giro-${i}`" class="panel-info" :inert="giro !== i">
                <p>{{ g.text }}</p>
                <router-link :to="`/${g.slug}`">Ver más para {{ g.name.toLowerCase() }}</router-link>
              </div>
            </article>
          </div>
        </div>
      </section>

      <!-- ═══ PLANES ═══ -->
      <section id="planes" class="plans">
        <div class="wrap">
          <div class="head">
            <h2>Elige según tu tienda</h2>
            <p>
              3 días de prueba sin tarjeta. Clientes nuevos: <strong>los primeros 3 meses a un tercio del precio</strong>
              en el plan mensual. Precios en pesos con IVA.
            </p>
          </div>
          <div class="period" role="group" aria-label="Periodo de pago">
            <button type="button" :aria-pressed="billingInterval === 'month'" @click="billingInterval = 'month'">Mensual</button>
            <button type="button" :aria-pressed="billingInterval === 'year'" @click="billingInterval = 'year'">Anual, ahorras 2 meses</button>
          </div>
          <div class="plan-grid">
            <article v-for="p in plans" :key="p.id" class="plan" :class="{ hot: p.highlight }">
              <h3>{{ p.name }} <span v-if="p.badge">{{ p.badge }}</span></h3>
              <p class="tag">{{ p.tagline }}</p>
              <template v-if="billingInterval === 'month'">
                <p class="price">${{ formatInt(p.promoPrice || p.price) }}<span> al mes</span></p>
                <p class="price-note">
                  <template v-if="p.promoPrice">por {{ p.promoMonths || 3 }} meses, luego ${{ formatInt(p.price) }} al mes</template>
                </p>
              </template>
              <template v-else>
                <p class="price">${{ formatInt(planYearPrice(p)) }}<span> al año</span></p>
                <p class="price-note">equivale a ${{ formatInt(planMonthlyFromYear(p)) }} al mes</p>
              </template>
              <router-link class="btn" :class="p.highlight ? 'lime' : 'dark'" :to="planLink(p.id)">
                {{ loggedIn ? "Ver en facturación" : `Probar ${p.name}` }}
              </router-link>
              <ul>
                <li v-for="(f, j) in p.features" :key="j">{{ f }}</li>
              </ul>
            </article>
          </div>
          <p class="perpetual">
            ¿Prefieres pagar una sola vez? Hay licencia perpetua, sin Inventario Mágico ni Precio Mágico.
            <button type="button" @click="showPerpetual = true">Conocer la licencia perpetua</button>
          </p>
        </div>
      </section>

      <!-- ═══ TESTIMONIOS (se muestran cuando haya reales en `testimonials`) ═══ -->
      <section v-if="testimonials.length" id="testimonios" class="testi">
        <div class="wrap">
          <h2>Tiendas que ya cobran con Mi Tiendita</h2>
          <div class="testi-grid">
            <figure v-for="t in testimonials" :key="t.name">
              <blockquote>“{{ t.quote }}”</blockquote>
              <figcaption>
                <img v-if="t.photo" :src="t.photo" :alt="t.name" width="56" height="56" loading="lazy" />
                <span><strong>{{ t.name }}</strong> {{ t.shop }}, {{ t.city }}</span>
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      <!-- ═══ EQUIPO ═══ -->
      <section id="hardware" class="gear">
        <div class="wrap gear-grid">
          <div>
            <h2>¿Te falta equipo? Te lo vendemos e instalamos</h2>
            <p>Puedes empezar con tu celular, una tablet o la compu del mostrador. Si quieres algo nuevo, nosotros lo dejamos armado.</p>
          </div>
          <dl>
            <div><dt>Tablet para caja</dt><dd>Compacta, para mostradores chicos.</dd></div>
            <div><dt>Impresora de tickets</dt><dd>Térmica de 80 mm, por USB o Bluetooth.</dd></div>
            <div><dt>Escáner de códigos</dt><dd>Para cobrar sin teclear.</dd></div>
            <div><dt>Terminal todo en uno</dt><dd>Pantalla, impresora y escáner juntos.</dd></div>
          </dl>
        </div>
      </section>

      <!-- ═══ PREGUNTAS ═══ -->
      <section id="preguntas" class="faq">
        <div class="wrap faq-grid">
          <div>
            <h2>Antes de abrir</h2>
            <p>Lo que más preguntan los dueños de tienda.</p>
            <WhatsAppHelp label="Preguntar por WhatsApp" :message="PRESALE_MESSAGE" />
          </div>
          <div>
            <details v-for="f in FAQ" :key="f.q">
              <summary>{{ f.q }}</summary>
              <p>{{ f.a }}</p>
            </details>
          </div>
        </div>
      </section>

      <!-- ═══ PROVEEDORES OFICIALES ═══ -->
      <PartnersSection :plans="plans">
        <template #actions>
          <router-link class="btn dark" :to="{ path: '/register', query: { tipo: 'proveedor' } }">Quiero ser proveedor</router-link>
          <a class="btn quiet" :href="partnerWhatsapp" target="_blank" rel="noopener">Preguntar por WhatsApp</a>
        </template>
      </PartnersSection>

      <!-- ═══ CIERRE ═══ -->
      <section class="final">
        <img src="/landing/mostrador.webp" alt="" width="2000" height="1333" loading="lazy" />
        <div class="final-shutter" aria-hidden="true"></div>
        <div class="wrap">
          <h2>Sube la cortina</h2>
          <p>Prueba Mi Tiendita 3 días. Si no te convence, cancelas y no pagas nada.</p>
          <router-link v-if="!loggedIn" class="btn lime" to="/register">Crear mi tienda gratis</router-link>
          <router-link v-else class="btn lime" :to="{ name: homeRoute }">Ir al sistema</router-link>
        </div>
      </section>
    </main>

    <!-- Licencia perpetua: qué es, antes de pedir una cuenta -->
    <Teleport to="body">
      <div v-if="showPerpetual" class="lp-modal-bg" @click.self="showPerpetual = false">
        <div class="lp-modal" role="dialog" aria-modal="true" aria-labelledby="perpetual-title">
          <button type="button" class="lp-modal-x" aria-label="Cerrar" @click="showPerpetual = false">×</button>
          <h3 id="perpetual-title">Licencia perpetua</h3>
          <p>Pagas una vez y usas la caja, el catálogo y los tickets sin cuota mensual.</p>
          <div class="lp-modal-cols">
            <div>
              <h4>Incluye</h4>
              <ul>
                <li>Cobrar desde celular, tablet o PC en el navegador</li>
                <li>Sin instalar nada · 1 sucursal</li>
                <li>Hasta 20 usuarios</li>
                <li>Productos ilimitados</li>
                <li>Tickets de 80 mm, corte de caja e inventario</li>
              </ul>
            </div>
            <div>
              <h4>No incluye</h4>
              <ul>
                <li>Inventario Mágico ni Precio Mágico (la IA)</li>
              </ul>
              <h4>Soporte y actualizaciones</h4>
              <p class="lp-modal-small">Te explicamos precio y condiciones por WhatsApp antes de que decidas.</p>
            </div>
          </div>
          <div class="lp-modal-acts">
            <WhatsAppHelp label="Pregúntanos por WhatsApp" :message="PERPETUAL_MESSAGE" />
            <router-link class="lp-modal-link" to="/descargar" @click="showPerpetual = false">Descargar para PC y Mac</router-link>
            <router-link v-if="loggedIn" class="lp-modal-link" :to="{ name: 'billing' }" @click="showPerpetual = false">
              Ver mi plan actual
            </router-link>
          </div>
        </div>
      </div>
    </Teleport>

    <footer class="foot">
      <div class="wrap">
        <div>
          <p class="foot-brand"><img src="/logo.svg" alt="" width="40" height="40" /><BrandName tone="dark" /></p>
          <p>Punto de venta en la nube para tiendas de barrio.</p>
          <p>Un producto de <a href="https://www.hyperionmkt.com/">Hyperion Software</a></p>
        </div>
        <nav aria-label="Mi Tiendita">
          <router-link to="/login">Ingresar</router-link>
          <router-link to="/register">Registro</router-link>
          <router-link to="/ayuda">Ayuda</router-link>
          <router-link to="/descargar">Descargar para PC y Mac</router-link>
          <a href="/guia-cajero.pdf" download>Guía de cajero</a>
          <router-link to="/terminos">Términos</router-link>
          <router-link to="/privacidad">Privacidad</router-link>
        </nav>
        <nav aria-label="Punto de venta por giro">
          <router-link v-for="v in VERTICALS" :key="v.slug" :to="`/${v.slug}`">{{ v.h1 }}</router-link>
        </nav>
      </div>
    </footer>
  </div>
</template>

<script setup>
import BrandName from "../components/BrandName.vue";
import { computed, onBeforeUnmount, onMounted, reactive, ref, nextTick, watch } from "vue";
import { useRoute } from "vue-router";
import { apiService } from "../apiService";
import { authStore, homeForRole } from "../authStore";
import InventarioMagicoTerm from "../components/InventarioMagicoTerm.vue";
import WhatsAppHelp from "../components/WhatsAppHelp.vue";
import PartnersSection from "../components/landing/PartnersSection.vue";
import { PRICES, VERTICALS } from "../seo/site.mjs";
import { PERPETUAL_MESSAGE, PRESALE_MESSAGE, whatsappLink } from "../support";

const partnerWhatsapp = whatsappLink("Hola, me interesa ser proveedor oficial de Mi Tiendita en mi zona. ¿Cómo funciona?");

const route = useRoute();
const root = ref(null);
const plans = ref([]);
/** Testimonios reales: { name, shop, city, quote, photo? } — con permiso de la persona. Vacío = sección oculta. */
const testimonials = ref([]);
const billingInterval = ref("month");
const loggedIn = computed(() => Boolean(authStore.token));
const showPerpetual = ref(false);
const homeRoute = computed(() => homeForRole());
/** Botón de cada tarjeta: a Facturación si ya entró; si no, al registro diciendo qué plan quiso probar. */
function planLink(planId) {
  if (loggedIn.value) {
    return {
      name: "billing",
      query: billingInterval.value === "year" ? { interval: "year" } : undefined,
    };
  }
  return planId ? { path: "/register", query: { plan: planId } } : "/register";
}

function formatInt(n) {
  return Number(n || 0).toLocaleString("es-MX");
}

function planYearPrice(p) {
  return p.priceYear ?? Math.round(Number(p.price || 0) * 10);
}

function planMonthlyFromYear(p) {
  return p.monthlyFromYear ?? Math.round(planYearPrice(p) / 12);
}

const fallbackPlans = [
  {
    id: "basic",
    name: "Básico",
    tagline: "Para la tiendita que quiere dejar el cuaderno",
    price: 349,
    promoPrice: 116,
    promoMonths: 3,
    priceYear: 3490,
    monthlyFromYear: 291,
    aiQuotaLabel: "50 al mes",
    highlight: false,
    badge: null,
    features: [
      "1 sucursal · 2 usuarios",
      "Hasta 250 productos",
      "Inventario Mágico: lista o foto al catálogo",
      "Precio Mágico: IA ajusta costos y precio al público",
      "50 usos de magia al mes",
      "Tickets 80 mm",
    ],
  },
  {
    id: "growth",
    name: "Crecimiento",
    tagline: "Más cajeros, más productos, más control",
    price: 750,
    promoPrice: 250,
    promoMonths: 3,
    priceYear: 7500,
    monthlyFromYear: 625,
    aiQuotaLabel: "150 al mes",
    highlight: true,
    badge: "Más popular",
    features: [
      "Todo lo del Básico",
      "6 usuarios · 1,500 productos",
      "Inventario Mágico: lista o foto al catálogo",
      "Precio Mágico: IA ajusta costos y precio al público",
      "150 usos de magia al mes",
      "Cobro en pasillo con el celular",
    ],
  },
  {
    id: "pro",
    name: "Pro",
    tagline: "Para tiendas con catálogo grande y proveedores",
    price: 1350,
    promoPrice: 450,
    promoMonths: 3,
    priceYear: 13500,
    monthlyFromYear: 1125,
    aiQuotaLabel: "500 al mes",
    highlight: false,
    badge: null,
    features: [
      "Todo lo de Crecimiento",
      "20 usuarios · productos ilimitados",
      "Inventario Mágico: lista o foto al catálogo",
      "Precio Mágico: IA ajusta costos y precio al público",
      "500 usos de magia al mes",
      "Lee fotos de facturas de proveedores",
    ],
  },
];

// Los precios de la landing salen SIEMPRE de PRICES (src/seo/site.mjs), nunca de la API ni de variables:
// la API solo aporta textos y características. Así lo que se ve es lo que está en el código.
const PROMO_DIVISOR = 3;
function withFixedPrices(list) {
  return list.map((p) => {
    const fixed = PRICES.find((x) => x.id === p.id);
    if (!fixed) return p;
    return {
      ...p,
      price: fixed.month,
      priceYear: fixed.year,
      monthlyFromYear: Math.floor(fixed.year / 12),
      promoPrice: Math.round(fixed.month / PROMO_DIVISOR),
      promoMonths: 3,
    };
  });
}

async function loadPlans() {
  plans.value = withFixedPrices(fallbackPlans);
  try {
    const res = await apiService.getBillingPlans();
    if (res.plans?.length) plans.value = withFixedPrices(res.plans);
  } catch {
    /* se quedan los de respaldo */
  }
}

function scrollToHash() {
  const hash = route.hash?.replace("#", "");
  if (!hash) return;
  nextTick(() => {
    document.getElementById(hash)?.scrollIntoView({ behavior: "smooth", block: "start" });
  });
}

// ── Demostración «Ponle precio»: lo mismo que pregunta la caja la primera vez que se vende un producto ──
const DEMO = [
  { name: "Jitomate", unit: "kilo", hint: "28" },
  { name: "Frijol negro 1 kg", unit: "pieza", hint: "42" },
  { name: "Papel higiénico 4 rollos", unit: "pieza", hint: "36" },
];
const demo = reactive({ sold: [], price: "", error: "" });
const demoItem = computed(() => DEMO[demo.sold.length]);
const demoTotal = computed(() => demo.sold.reduce((sum, s) => sum + s.price, 0));
function demoSave() {
  const price = Math.round(Number(demo.price) * 100) / 100;
  if (!(price > 0)) {
    demo.error = "Escribe el precio.";
    return;
  }
  demo.sold.push({ ...demoItem.value, price });
  demo.price = "";
  demo.error = "";
}
function demoReset() {
  demo.sold = [];
  demo.price = "";
  demo.error = "";
}
const money = (n) => Number(n).toLocaleString("es-MX", { style: "currency", currency: "MXN" });

// ── Demostración sin internet: las ventas se guardan y se suben al volver ──
const net = reactive({ online: true, sales: 12, pending: 0 });
const netText = computed(() => {
  if (net.online) return "Con internet. Todas las ventas están en la nube.";
  if (!net.pending) return "Sin internet. Puedes seguir cobrando.";
  return `Sin internet. La caja sigue: ${net.pending} ${net.pending === 1 ? "venta" : "ventas"} por subir.`;
});
function netSell() {
  net.sales += 1;
  if (!net.online) net.pending += 1;
}
function netToggle() {
  net.online = !net.online;
  if (net.online) net.pending = 0;
}

const GIROS = [
  { name: "Abarrotes", img: "abarrotes", slug: "punto-de-venta-para-abarrotes", text: "Código de barras, granel y fiado. El catálogo ya viene cargado con 181 productos." },
  { name: "Farmacia", img: "farmacia", slug: "punto-de-venta-para-farmacia", text: "Lotes y caducidades a la vista, para vender a tiempo lo que está por vencer." },
  { name: "Carnicería", img: "carniceria", slug: "punto-de-venta-con-bascula", text: "Elige el corte, ponlo en la báscula conectada a tu compu y se agrega solo al ticket." },
  { name: "Ferretería", img: "ferreteria", slug: "punto-de-venta-para-ferreteria", text: "Miles de piezas, venta por metro o por kilo y precios al día con una foto de la factura." },
  { name: "Papelería", img: "papeleria", slug: "punto-de-venta-para-papeleria", text: "Copias, impresiones y artículos sueltos sin código, cobrados en un toque." },
];
const giro = ref(2);

// Las respuestas salen de site.mjs para que digan lo mismo que las páginas por giro
const faqOf = (slug, ...idx) => idx.map((i) => VERTICALS.find((v) => v.slug === slug).faq[i]);
const FAQ = [
  ...faqOf("punto-de-venta-sin-internet", 3),
  ...faqOf("punto-de-venta-para-abarrotes", 1, 3),
  ...faqOf("punto-de-venta-sin-internet", 0, 1),
  ...faqOf("punto-de-venta-con-bascula", 0),
  ...faqOf("punto-de-venta-para-ferreteria", 0),
];

// El encabezado se vuelve sólido en cuanto se empieza a bajar
const pastHero = ref(false);
const heroEnd = ref(null);
const menuOpen = ref(false);
let heroObserver = null;
const closeMenu = (e) => {
  if (e.key === "Escape") {
    menuOpen.value = false;
    showPerpetual.value = false;
  }
};
onBeforeUnmount(() => {
  heroObserver?.disconnect();
  window.removeEventListener("keydown", closeMenu);
});

onMounted(async () => {
  heroObserver = new IntersectionObserver(([e]) => (pastHero.value = !e.isIntersecting && e.boundingClientRect.top < 80), { root: root.value, rootMargin: "-72px 0px 0px 0px" });
  heroObserver.observe(heroEnd.value);
  window.addEventListener("keydown", closeMenu);
  await loadPlans();
  await nextTick();
  scrollToHash();
});

watch(() => route.hash, scrollToHash);
</script>

<style scoped>
/* Colores fijos: la portada no cambia con el tema oscuro ni con los colores de la tienda que inició sesión */
.landing {
  --ink: #1b2227;
  --muted: #505b63;
  --line: #d5dbdf;
  --graphite: #33404a;
  --graphite-deep: #232d35;
  --lime: #d3e65c;
  --steel: #d2d8dc;
  --mist: #eceff1;
  --focus: var(--graphite);
  --slats: repeating-linear-gradient(#bcc4c9 0 44px, #98a3aa 44px 48px); /* láminas de la cortina: franjas sólidas */
  --timber-primary: var(--graphite);
  --timber-accent: var(--lime);
  --timber-ink: var(--ink);
  --timber-muted: var(--muted);
  --timber-line: var(--line);
  --timber-panel: #fff;
  --timber-surface: var(--mist);
  --timber-topbar: var(--ink);
  --timber-success: #1f7a43;
  --font-display: "Archivo", system-ui, sans-serif;
  color-scheme: light;
  position: relative;
  height: 100%;
  overflow: hidden auto;
  background: #fff;
  color: var(--ink);
  font: 500 1.125rem/1.55 var(--font-display);
  letter-spacing: 0;
  scroll-behavior: smooth;
  scrollbar-color: var(--graphite) var(--mist);
}
.landing ::selection { background: var(--lime); color: var(--ink); }
.wrap { width: min(100% - 2.5rem, 83rem); margin-inline: auto; }
section[id], [id="precio-magico"] { scroll-margin-top: 4.5rem; }
h1, h2, h3, p, ul, dl, dd, figure { margin: 0; }
ul { padding: 0; list-style: none; }
h2 { font-size: clamp(2.1rem, 4.4vw, 3.9rem); font-weight: 800; font-stretch: 88%; line-height: 1.02; letter-spacing: -0.035em; text-wrap: balance; }
h3 { font-size: 1.4rem; font-weight: 700; line-height: 1.2; letter-spacing: -0.015em; }
a { color: inherit; text-underline-offset: 0.2em; }
b, dd, .price, td { font-variant-numeric: tabular-nums; }
.landing :is(a, button, summary):focus-visible { outline: 3px solid var(--focus); outline-offset: 3px; border-radius: 6px; }
.nav, .net, .final, .foot, .plan.hot { --focus: var(--lime); }
.fine { color: var(--muted); font-size: 1rem; max-width: 62ch; }
.head { display: grid; gap: 1.2rem; }
.head p { max-width: 60ch; }

.btn {
  display: inline-flex; align-items: center; justify-content: center; min-height: 3.5rem; padding: 0.6rem 1.6rem;
  border: 2px solid transparent; border-radius: 8px; font-weight: 700; font-size: 1.125rem; line-height: 1.2; text-align: center; text-decoration: none; cursor: pointer;
  transition: background-color 0.18s, border-color 0.18s, color 0.18s, transform 0.18s;
}
.btn:active { transform: translateY(1px); }
.btn.sm { white-space: nowrap; min-height: 2.75rem; padding: 0.4rem 1.1rem; font-size: 1rem; }
.btn.lime { background: var(--lime); color: var(--ink); }
.btn.lime:hover { background: #e2f27d; }
.btn.dark { background: var(--graphite); color: #fff; }
.btn.dark:hover { background: var(--graphite-deep); }
.btn.line { border-color: currentColor; color: inherit; background: transparent; }
.btn.line:hover { background: #fff; border-color: #fff; color: var(--ink); }
.btn.quiet { border-color: var(--ink); background: transparent; color: var(--ink); }
.btn.quiet:hover { background: var(--ink); color: #fff; }
.acts { display: flex; flex-wrap: wrap; gap: 0.75rem; }

/* ── Encabezado ── */
.nav { position: sticky; top: 0; z-index: 30; display: flex; align-items: center; gap: 2rem; height: 4.5rem; margin-bottom: -4.5rem; padding-inline: max(1.25rem, calc((100% - 83rem) / 2)); color: #fff; transition: background-color 0.25s; }
.nav.solid { background: var(--ink); }
.nav-brand { display: flex; align-items: center; gap: 0.7rem; margin-right: auto; font-size: 1.5rem; text-decoration: none; }
.nav-links { display: flex; gap: 1.7rem; }
.nav-links a, .nav-login { font-weight: 600; font-size: 1rem; text-decoration: none; padding: 0.6rem 0; white-space: nowrap; }
.nav-links a:hover, .nav-login:hover { text-decoration: underline; text-decoration-thickness: 2px; }
.nav-actions { display: flex; align-items: center; gap: 1.2rem; }
.menu-btn, .only-menu { display: none; }

/* ── Portada ── */
.hero { position: relative; overflow: clip; background: var(--ink); color: #fff; container-type: inline-size; }
.stage { --w: 100cqw; position: relative; height: clamp(24rem, min(42.4cqw, 100svh - 18rem), 60rem); overflow: clip; }
.shot { position: absolute; left: calc(50% - var(--w) / 2); top: calc(var(--w) * -0.01); width: var(--w); max-width: none; height: auto; }
.stage h1 { position: absolute; inset: 0; font-size: 17.5cqw; font-weight: 800; font-stretch: 88%; line-height: 1; letter-spacing: -0.04em; }
.stage h1 span { position: absolute; top: 7.8cqw; left: 2.6cqw; }
.stage h1 span + span { left: 62.5cqw; }
.hero-band { position: relative; background: var(--steel); color: var(--ink); }
.hero-band .btn.dark { background: var(--ink); }
.hero-band .btn.dark:hover { background: var(--graphite); }
.hero-band .btn.line:hover { background: var(--ink); border-color: var(--ink); color: #fff; }
.hero-band .wrap { display: grid; grid-template-columns: 1fr 27rem; gap: 3rem; align-items: start; }
.hero-copy { padding: 2.3rem 0 2.2rem; }
.hero-lead { max-width: 17em; margin-bottom: 0.7rem; font-size: clamp(1.7rem, 2.7vw, 2.5rem); font-weight: 700; line-height: 1.1; letter-spacing: -0.025em; text-wrap: balance; }
.hero-copy .acts { margin-top: 1.4rem; }
.hero-note { margin-top: 0.8rem; font-size: 1rem; }
.sale { margin-top: -8.75rem; margin-bottom: 2rem; padding: 1.2rem 1.6rem 1.6rem; border-radius: 12px; background: #fff; color: var(--ink); box-shadow: 0 26px 50px -14px rgba(12, 18, 22, 0.65); }
.sale li, .mini li { display: flex; justify-content: space-between; gap: 1rem; padding: 0.6rem 0; border-bottom: 1px solid var(--line); font-weight: 600; line-height: 1.3; }
.sale small { display: block; color: var(--muted); font-size: 1rem; font-weight: 500; }
.sale-total { display: flex; justify-content: space-between; align-items: baseline; padding-top: 0.6rem; font-weight: 600; }
.sale-total b { font-size: 2.9rem; line-height: 1.1; letter-spacing: -0.035em; }
.sale-pay { display: flex; justify-content: space-between; margin: 0.2rem 0 1rem; font-size: 1rem; }
.sale-btn { display: grid; place-items: center; height: 3.5rem; border-radius: 8px; background: var(--graphite); color: #fff; font-weight: 700; }
.hero-end { position: absolute; top: 6rem; height: 1px; width: 1px; }
.shutter { position: absolute; inset: 0; z-index: 31; background: var(--slats); border-bottom: 18px solid var(--lime); pointer-events: none; animation: abrir 1.15s cubic-bezier(0.76, 0, 0.2, 1) 0.25s both; }
@keyframes abrir { to { transform: translateY(-101%); visibility: hidden; } }

/* ── Primer día ── */
.day { position: relative; overflow: clip; display: grid; align-items: center; min-height: 52rem; padding: 6rem 0; }
.day-photo { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; }
.day-card { position: relative; width: min(100%, 47rem); padding: clamp(1.5rem, 3.4vw, 3rem); border-radius: 14px; background: #fff; box-shadow: 0 40px 80px -24px rgba(15, 20, 24, 0.7); display: grid; gap: 1.3rem; }
.day-card h2 { font-size: clamp(2rem, 3.6vw, 3.1rem); }
.demo { display: grid; grid-template-columns: 1.25fr 1fr; border: 2px solid var(--ink); border-radius: 10px; overflow: hidden; }
.ask { display: grid; align-content: start; gap: 0.35rem; padding: 1.3rem; min-height: 16.5rem; }
.ask p { font-size: 1rem; line-height: 1.4; }
.ask label { margin-top: 0.5rem; font-weight: 600; font-size: 1rem; }
.ask-row { display: grid; gap: 0.6rem; }
.ask-input { display: flex; align-items: center; gap: 0.3rem; height: 3.5rem; padding: 0 0.9rem; border: 2px solid var(--ink); border-radius: 8px; font-size: 1.6rem; font-weight: 700; }
.ask-input:focus-within { border-color: var(--graphite); box-shadow: 0 0 0 3px #33404a40; }
.ask-input i { font-style: normal; }
.ask-input input { width: 100%; min-width: 0; border: 0; outline: 0; background: none; color: inherit; caret-color: var(--graphite); appearance: textfield; -moz-appearance: textfield; }
.ask-input input::placeholder { color: #75706b; opacity: 1; }
.ask-input input::-webkit-inner-spin-button { display: none; }
.ask .ask-err { color: #b3201a; font-weight: 600; min-height: 1.4em; }
.ask.done { gap: 0.9rem; justify-items: start; }
.mini { display: flex; flex-direction: column; padding: 1.1rem 1.3rem; background: var(--mist); }
.mini li { font-size: 1rem; border-color: #c3ccd1; }
.mini-empty { font-size: 1rem; color: #465159; }
.mini-total { display: flex; justify-content: space-between; align-items: baseline; margin-top: auto; padding-top: 0.8rem; font-weight: 600; }
.mini-total b { font-size: 1.8rem; letter-spacing: -0.03em; }
.row-enter-active { transition: opacity 0.3s, transform 0.35s cubic-bezier(0.16, 1, 0.3, 1); }
.row-enter-from { opacity: 0; transform: translateX(-1.5rem); }

/* ── Sin internet ── */
.net { padding: 7rem 0 6rem; background: var(--ink); color: #fff; }
.net-grid { display: grid; grid-template-columns: 1.25fr 1fr; gap: 3rem clamp(2rem, 6vw, 6rem); align-items: center; }
.net-copy { display: grid; gap: 1.5rem; }
.net-copy > p { max-width: 50ch; }
.net-photo { width: 100%; height: 36rem; object-fit: cover; object-position: 50% 40%; border-radius: 14px; box-shadow: 0 40px 70px -20px #000; }
.till { padding: 1.6rem; border-radius: 12px; background: #3b4954; transition: background-color 0.35s; }
.till.off { background: #0f1417; }
.till-state { display: flex; gap: 0.7rem; align-items: baseline; min-height: 3.2em; font-weight: 600; }
.till-state i { flex: none; width: 0.75rem; height: 0.75rem; border-radius: 3px; background: #8fe0a8; }
.till.off .till-state i { background: var(--lime); }
.till-num { display: flex; align-items: baseline; justify-content: space-between; margin-bottom: 1.2rem; }
.till-num b { font-size: 4rem; line-height: 1; letter-spacing: -0.04em; }
.facts { grid-column: 1 / -1; display: grid; grid-template-columns: repeat(3, 1fr); gap: 2.5rem; padding-top: 2rem; border-top: 1px solid #4b5760; }
.facts p { margin-top: 0.5rem; color: #d2d8dc; max-width: 36ch; }

/* ── Inventario Mágico ── */
.magic { padding: 7rem 0; background: var(--mist); overflow: clip; }
.magic .head, .giros .head, .plans .head { grid-template-columns: 1.3fr 1fr; gap: 1.5rem 4rem; align-items: end; }
.magic-grid { display: grid; grid-template-columns: 1fr auto 1.35fr; gap: clamp(1rem, 3vw, 3rem); align-items: center; margin: 3.5rem 0; }
.note { padding: 2rem 2rem 2.2rem; background: #fff; border-radius: 3px; font: 700 clamp(1.6rem, 2.4vw, 2.1rem)/1.45 "Caveat", cursive; color: var(--graphite); rotate: -3deg; box-shadow: 0 26px 44px -18px rgba(20, 30, 37, 0.5); }
.note p:first-child { color: var(--ink); }
.arrow { color: var(--graphite); }
.stock { width: 100%; border-collapse: separate; border-spacing: 0; padding: 0.6rem 1.6rem 1rem; border-radius: 12px; background: #fff; box-shadow: 0 26px 44px -18px rgba(20, 30, 37, 0.5); }
.stock caption { padding: 0 0 0.8rem; text-align: left; font-size: 1.4rem; font-weight: 700; }
.stock th { font-size: 1rem; font-weight: 600; color: var(--muted); }
.stock :is(th, td) { padding: 0.85rem 0; text-align: right; border-bottom: 1px solid var(--line); }
.stock :is(th, td):first-child { text-align: left; }
.stock td { font-weight: 600; font-size: 1.2rem; }
.stock tr:last-child td { border: 0; }
.price-up { display: grid; grid-template-columns: 1fr 1.35fr; gap: 2rem 4rem; align-items: center; margin-bottom: 2rem; padding: 2rem 0; border-block: 1px solid #bcc6cc; }
.price-up p { margin-top: 0.5rem; }
.price-up dl { display: grid; grid-template-columns: repeat(3, 1fr); gap: 1rem; align-items: end; }
.price-up dt { font-size: 1rem; }
.price-up dd { font-size: clamp(1.6rem, 3vw, 2.6rem); font-weight: 800; letter-spacing: -0.035em; line-height: 1.15; }
.price-up .hit dd { color: var(--graphite); }

/* ── Giros ── */
.giros { padding: 7rem 0; }
.panels { display: flex; gap: 0.75rem; height: 34rem; margin-top: 3rem; }
.panel { position: relative; flex: 1 1 0; min-width: 0; border-radius: 12px; overflow: hidden; color: #fff; background: var(--ink); box-shadow: 0 26px 40px -22px rgba(15, 20, 24, 0.8); transition: flex-grow 0.6s cubic-bezier(0.16, 1, 0.3, 1); }
.panel.on { flex-grow: 3.4; }
.panel img { position: absolute; left: 50%; top: 0; width: max(100%, 34rem); max-width: none; height: 100%; object-fit: cover; translate: -50% 0; }
.panel h3 button { position: absolute; inset: 0; z-index: 1; display: flex; align-items: flex-start; padding: 0.9rem; border: 0; background: none; color: var(--ink); font: 700 1.2rem/1.2 var(--font-display); cursor: pointer; }
.panel h3 span { padding: 0.45rem 0.8rem; border-radius: 6px; background: #fff; }
.panel-info { position: absolute; z-index: 2; left: 1.2rem; bottom: 1.2rem; width: min(26rem, calc(100% - 2.4rem)); padding: 1.3rem 1.5rem; border-radius: 10px; background: #fff; color: var(--ink); box-shadow: 0 20px 40px -14px rgba(0, 0, 0, 0.7); opacity: 0; transform: translateY(1rem); transition: opacity 0.2s, transform 0.4s cubic-bezier(0.16, 1, 0.3, 1); visibility: hidden; }
.panel.on .panel-info { opacity: 1; transform: none; visibility: visible; transition-delay: 0.22s; }
.panel-info a { display: inline-block; margin-top: 0.6rem; font-weight: 700; color: var(--graphite); }

/* ── Planes ── */
.plans { padding: 7rem 0; background: var(--mist); }
.period { display: inline-flex; margin: 2.5rem 0 1.5rem; padding: 4px; border-radius: 10px; background: #fff; border: 1px solid #c3ccd1; }
.period button { min-height: 2.9rem; padding: 0.4rem 1.2rem; border: 0; border-radius: 7px; background: none; color: var(--ink); font-weight: 600; font-size: 1rem; cursor: pointer; }
.period button[aria-pressed="true"] { background: var(--ink); color: #fff; }
.plan-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 19rem), 1fr)); gap: 1.25rem; }
.plan { display: flex; flex-direction: column; padding: 2rem; border-radius: 14px; background: #fff; box-shadow: 0 22px 40px -26px rgba(20, 30, 37, 0.6); }
.plan.hot { background: var(--graphite); color: #fff; box-shadow: 0 34px 54px -22px rgba(15, 22, 27, 0.9); }
.plan h3 { display: flex; justify-content: space-between; align-items: baseline; gap: 1rem; font-size: 1.7rem; }
.plan h3 span { font-size: 1rem; font-weight: 600; letter-spacing: 0; color: var(--lime); }
.plan .tag { min-height: 3.2em; margin-top: 0.3rem; }
.price { margin-top: 0.8rem; font-size: 3.6rem; font-weight: 800; line-height: 1; letter-spacing: -0.04em; }
.price span { font-size: 1.125rem; font-weight: 500; letter-spacing: 0; }
.price-note { min-height: 1.6em; margin: 0.4rem 0 1.3rem; font-size: 1rem; }
.plan ul { margin-top: 1.4rem; }
.plan li { padding: 0.65rem 0; border-top: 1px solid var(--line); font-size: 1.05rem; line-height: 1.4; }
.plan.hot li { border-color: #5d6b76; }
.perpetual { margin-top: 2rem; }
.perpetual button { padding: 0.5rem 0; border: 0; background: none; color: var(--graphite); font-weight: 700; text-decoration: underline; text-underline-offset: 0.2em; cursor: pointer; }

/* ── Testimonios ── */
.testi { padding: 7rem 0 0; }
.testi-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(min(100%, 22rem), 1fr)); gap: 3rem; margin-top: 2.5rem; }
.testi blockquote { margin: 0 0 1.2rem; font-size: 1.5rem; line-height: 1.35; }
.testi figcaption { display: flex; gap: 0.9rem; align-items: center; }
.testi figcaption img { border-radius: 8px; object-fit: cover; }
.testi strong { display: block; }

/* ── Equipo y preguntas ── */
.gear { padding: 7rem 0 5rem; }
.gear-grid, .faq-grid { display: grid; grid-template-columns: 1fr 1.2fr; gap: 2.5rem clamp(2rem, 7vw, 7rem); align-items: start; }
.gear h2, .faq h2 { font-size: clamp(2rem, 3.4vw, 3rem); }
.gear-grid > div > p, .faq-grid > div > p { margin: 1.1rem 0 1.4rem; max-width: 44ch; }
.gear dl > div { display: grid; grid-template-columns: 1fr 1.2fr; gap: 1.5rem; padding: 1.15rem 0; border-bottom: 1px solid var(--line); }
.gear dl > div:first-child { border-top: 1px solid var(--line); }
.gear dt { font-weight: 700; }
.faq { padding: 5rem 0 7rem; }
.faq details { border-bottom: 1px solid var(--line); }
.faq details:first-child { border-top: 1px solid var(--line); }
.faq summary { position: relative; padding: 1.25rem 3rem 1.25rem 0; font-weight: 700; font-size: 1.2rem; line-height: 1.35; cursor: pointer; list-style: none; }
.faq summary::-webkit-details-marker { display: none; }
.faq summary::before, .faq summary::after { content: ""; position: absolute; right: 0.5rem; top: 50%; width: 1.1rem; height: 3px; background: var(--graphite); transition: rotate 0.25s; }
.faq summary::after { rotate: 90deg; }
.faq details[open] summary::after { rotate: 0deg; }
.faq details p { padding: 0 3rem 1.4rem 0; max-width: 62ch; }

/* ── Cierre ── */
.final { position: relative; overflow: clip; display: grid; align-items: end; min-height: 42rem; padding: 6rem 0 5rem; background: var(--ink); color: #fff; }
.final > img { position: absolute; inset: 0; width: 100%; height: 100%; object-fit: cover; object-position: 50% 30%; }
.final-shutter { position: absolute; inset: 0; z-index: 1; pointer-events: none; background: var(--slats); border-bottom: 18px solid var(--lime); transform: translateY(-82%); }
.final .wrap { position: relative; }
.final h2 { font-size: clamp(3.4rem, 11vw, 9.5rem); line-height: 0.95; letter-spacing: -0.04em; }
.final p { margin: 1.3rem 0 1.6rem; font-size: 1.25rem; max-width: 40ch; }

.foot { padding: 4rem 0; background: var(--ink); color: #d2d8dc; font-size: 1rem; }
.foot .wrap { display: grid; grid-template-columns: 1.3fr 1fr 1.3fr; gap: 3rem; }
.foot-brand { display: flex; align-items: center; gap: 0.7rem; margin-bottom: 1rem; font-size: 1.5rem; }
.foot nav { display: grid; justify-items: start; }
.foot nav a { padding: 0.35rem 0; text-decoration: none; }
.foot nav a:hover { color: #fff; text-decoration: underline; }

/* ── Licencia perpetua ── */
.lp-modal-bg { position: fixed; inset: 0; z-index: 60; display: grid; place-items: center; padding: 1.2rem; overflow-y: auto; background: rgba(15, 20, 24, 0.72); }
.lp-modal { --timber-muted: #505b63; position: relative; width: min(100%, 42rem); max-height: 100%; overflow-y: auto; padding: 2rem; border-radius: 14px; background: #fff; color: #1b2227; font: 500 1.05rem/1.5 "Archivo", system-ui, sans-serif; box-shadow: 0 40px 80px -20px #000; }
.lp-modal h3 { padding-right: 3rem; margin-bottom: 0.6rem; font-size: 2rem; }
.lp-modal-x { position: absolute; right: 1rem; top: 1rem; width: 2.75rem; height: 2.75rem; border: 0; border-radius: 8px; background: #eceff1; color: inherit; font-size: 1.6rem; line-height: 1; cursor: pointer; }
.lp-modal-cols { display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin: 1.5rem 0; }
.lp-modal h4 { margin: 0 0 0.4rem; font-size: 1.1rem; font-weight: 700; }
.lp-modal ul + h4 { margin-top: 1.2rem; }
.lp-modal li { padding: 0.3rem 0; }
.lp-modal-acts { display: flex; flex-wrap: wrap; gap: 1rem 1.5rem; align-items: center; }
.lp-modal-link { font-weight: 700; color: #33404a; }

/* ── Movimiento ligado al scroll (donde el navegador lo permite) ── */
@media (prefers-reduced-motion: no-preference) {
  @supports (animation-timeline: view()) {
    .stage h1 { animation: hundir linear both; animation-timeline: scroll(nearest); animation-range: 0 40rem; }
    .note { animation: posar linear both; animation-timeline: view(); animation-range: entry 0% cover 45%; }
    .final-shutter { animation: subir linear both; animation-timeline: view(); animation-range: entry 20% cover 55%; }
  }
}
@keyframes hundir { to { transform: translateY(11cqw); } }
@keyframes posar { from { transform: translate(-3rem, 4rem) rotate(-9deg); } }
@keyframes subir { from { transform: translateY(0); } }
@media (prefers-reduced-motion: reduce) {
  .landing { scroll-behavior: auto; }
  .shutter { display: none; }
  .landing *, .landing *::before, .landing *::after { transition: none !important; }
}

/* ── Pantallas medianas y chicas ── */
@media (max-width: 68rem) {
  .menu-btn { display: block; min-height: 2.75rem; padding: 0.4rem 0.2rem; border: 0; background: none; color: #fff; font-weight: 700; font-size: 1rem; cursor: pointer; }
  .nav-login { display: none; }
  .nav-links { position: absolute; inset: 100% 0 auto; display: none; gap: 0; padding: 0.5rem 1.25rem 1.5rem; background: var(--ink); }
  .nav-links.open { display: grid; }
  .nav-links a { padding: 0.85rem 0; font-size: 1.2rem; border-bottom: 1px solid #4b5760; }
  .only-menu { display: block; }
  .nav { gap: 1rem; }
  .hero-band .wrap { grid-template-columns: 1fr 22rem; gap: 2rem; }
}
@media (min-width: 52.01rem) and (max-height: 52rem) {
  .sale { margin-top: -3.5rem; } /* en laptops bajas el ticket no tapa el titular */
}
@media (max-width: 26rem) {
  .nav-brand { gap: 0.5rem; font-size: 1.25rem; }
  .nav-brand img { width: 34px; height: 34px; }
  .nav-actions { gap: 0.8rem; }
  .btn.sm { padding-inline: 0.8rem; }
}
@media (max-width: 52rem) {
  .stage { --w: 62rem; height: 29rem; }
  .shot { top: 1.2rem; left: calc(50% - var(--w) * 0.505); }
  .stage h1 { inset: 4.9rem 0 auto; display: flex; justify-content: center; gap: 0.2em; font-size: min(25.5cqw, 11rem); }
  .stage h1 span, .stage h1 span + span { position: static; }
  .hero-band .wrap, .net-grid, .magic .head, .giros .head, .plans .head, .price-up, .gear-grid, .faq-grid, .foot .wrap { grid-template-columns: minmax(0, 1fr); }
  .hero-band .wrap { gap: 0; }
  .sale { margin: 0 0 2.5rem; }
  .acts .btn { flex: 1 1 auto; }
  .day { padding: 14rem 0 0; min-height: 0; }
  .day .wrap { width: 100%; }
  .day-photo { height: 20rem; }
  .day-card { border-radius: 14px 14px 0 0; box-shadow: none; padding: 2rem 1.25rem 4rem; }
  .demo { grid-template-columns: minmax(0, 1fr); }
  .ask { min-height: 0; }
  .mini { min-height: 11rem; }
  .net, .magic, .giros, .plans { padding: 4.5rem 0; }
  .net-photo { height: 24rem; order: -1; }
  .facts { grid-template-columns: minmax(0, 1fr); gap: 1.6rem; }
  .magic-grid { grid-template-columns: minmax(0, 1fr); justify-items: center; }
  .note { width: 100%; }
  .arrow { rotate: 90deg; }
  .stock { padding-inline: 1.1rem; }
  .stock td { font-size: 1.05rem; }
  .price-up dl { gap: 0.6rem; }
  .panels { flex-direction: column; height: auto; }
  .panel { flex: none; height: 5rem; transition: height 0.5s cubic-bezier(0.16, 1, 0.3, 1); }
  .panel.on { height: 27rem; }
  .panel img { width: 100%; height: 27rem; top: 50%; translate: -50% -50%; }
  .gear { padding: 4.5rem 0 3rem; }
  .faq { padding: 3rem 0 4.5rem; }
  .gear dl > div { grid-template-columns: minmax(0, 1fr); gap: 0.1rem; }
  .final { min-height: 34rem; }
  .lp-modal-cols { grid-template-columns: minmax(0, 1fr); gap: 1.2rem; }
}
</style>
