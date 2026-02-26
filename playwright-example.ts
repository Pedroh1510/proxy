import { chromium, Browser, BrowserContext } from 'playwright';

// ===========================================
// Configuração do Proxy
// ===========================================
const PROXY_CONFIG = {
  server: 'http://localhost:3128',  // ou IP do servidor
  username: 'meuusuario',           // mesmo do docker-compose.yml
  password: 'minhasenha123',
};

// ===========================================
// Exemplo 1: Uso básico
// ===========================================
async function exemploBasico() {
  const browser: Browser = await chromium.launch({
    proxy: PROXY_CONFIG,
  });

  const page = await browser.newPage();
  await page.goto('https://httpbin.org/ip');

  const body = await page.textContent('body');
  console.log('IP visto pelo site:', body);

  await browser.close();
}

// ===========================================
// Exemplo 2: Múltiplos contextos isolados
// (cada contexto tem sua própria sessão)
// ===========================================
async function exemploMultiplosContextos() {
  const browser: Browser = await chromium.launch({
    proxy: PROXY_CONFIG,
  });

  // Contexto 1
  const context1: BrowserContext = await browser.newContext({
    proxy: PROXY_CONFIG,
  });
  const page1 = await context1.newPage();
  await page1.goto('https://httpbin.org/ip');

  // Contexto 2 (sessão separada, mesmo proxy)
  const context2: BrowserContext = await browser.newContext({
    proxy: PROXY_CONFIG,
  });
  const page2 = await context2.newPage();
  await page2.goto('https://httpbin.org/headers');

  await browser.close();
}

// ===========================================
// Exemplo 3: Com verificação do proxy
// ===========================================
async function verificarProxy() {
  const browser = await chromium.launch({ proxy: PROXY_CONFIG });
  const page = await browser.newPage();

  try {
    const response = await page.goto('https://httpbin.org/ip', {
      timeout: 15000,
    });

    if (response?.ok()) {
      const data = await response.json();
      console.log('✅ Proxy funcionando! IP:', data.origin);
    }
  } catch (err) {
    console.error('❌ Erro ao conectar pelo proxy:', err);
  } finally {
    await browser.close();
  }
}

// Rode o exemplo desejado:
verificarProxy();
