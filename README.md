# 🦑 Squid Proxy Auto-Hospedado com Docker

Proxy HTTP/HTTPS auto-hospedado com autenticação, pronto para uso com Playwright.

---

## 📁 Estrutura dos arquivos

```
squid-proxy/
├── docker-compose.yml      # Sobe o serviço
├── Dockerfile              # Imagem do Squid
├── squid.conf              # Configuração do Squid
├── entrypoint.sh           # Cria usuário e inicia o Squid
└── playwright-example.ts   # Exemplos de uso com Playwright
```

---

## 🚀 Como usar

### 1. Configure usuário e senha

Edite o `docker-compose.yml`:

```yaml
environment:
  - PROXY_USER=meuusuario      # ← seu usuário
  - PROXY_PASS=minhasenha123   # ← sua senha
```

### 2. Suba o container

```bash
docker compose up -d --build
```

### 3. Verifique se está rodando

```bash
# Ver status
docker compose ps

# Ver logs em tempo real
docker compose logs -f

# Testar o proxy manualmente
curl -x http://meuusuario:minhasenha123@localhost:3128 https://httpbin.org/ip
```

---

## 🎭 Usando com Playwright

```typescript
import { chromium } from 'playwright';

const browser = await chromium.launch({
  proxy: {
    server: 'http://localhost:3128',
    username: 'meuusuario',
    password: 'minhasenha123',
  }
});

const page = await browser.newPage();
await page.goto('https://httpbin.org/ip');
```

Se o servidor estiver em outro host (VPS), substitua `localhost` pelo IP do servidor.

---

## ⚙️ Configurações importantes

| Variável     | Padrão      | Descrição              |
|--------------|-------------|------------------------|
| `PROXY_USER` | `usuario`   | Nome de usuário        |
| `PROXY_PASS` | `senha123`  | Senha do proxy         |

### Porta padrão
O proxy roda na porta **3128**. Para mudar, edite o `docker-compose.yml`:

```yaml
ports:
  - "8080:3128"  # expõe na porta 8080
```

---

## 🛡️ Segurança

- Autenticação obrigatória para todas as requisições
- Headers `X-Forwarded-For` e `Via` removidos (não vaza IP real)
- Cache desativado (sem armazenamento de dados)
- Firewall: libere apenas a porta 3128 para IPs confiáveis

```bash
# Exemplo com UFW (Ubuntu)
sudo ufw allow from SEU_IP to any port 3128
```

---

## 🔧 Comandos úteis

```bash
# Parar o proxy
docker compose down

# Reiniciar
docker compose restart

# Ver logs de acesso
docker compose exec squid-proxy tail -f /var/log/squid/access.log

# Trocar senha sem recriar o container
docker compose exec squid-proxy htpasswd /etc/squid/passwords meuusuario
docker compose restart
```
