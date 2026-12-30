<script setup lang="ts">
const commands = [
  ['unns serve', 'Run the server'],
  ['unns admin <username>', 'Add an administrator'],
  ['unns dev', 'Try UNNE on this computer'],
];

const features = [
  ['One website', 'Administrators see all tunnels, clients and traffic. Clients see their own tunnels, devices and webhooks.', '/server/admin-panel'],
  ['Clients and limits', 'Tunnels, devices and traffic for each client. Every tunnel type is allowed, on request, or hidden.', '/server/users'],
  ['Sign-in with a code', 'No tokens to hand out. A sign-in works on one computer, and you can revoke it at any time.', '/cli/sign-in'],
  ['Reserved addresses', 'Keep a subdomain or a port for one client, and limit who may open it.', '/server/addresses'],
  ['Identity provider', 'Sign in with your company’s own accounts through OpenID Connect.', '/server/identity-provider'],
  ['Notifications', 'A message in Telegram or a request to your address when something happens.', '/server/notifications'],
  ['Webhooks', 'Requests from other services are answered and kept even while the client’s computer is off.', '/server/webhooks'],
  ['API', 'Everything the website does, for your own programs.', '/api/'],
];

const ports = [
  ['HTTPS', '443', 'Visitors, the website and the API'],
  ['Computers', '443 or 8443', 'Connections from unne. A port of their own behind nginx'],
  ['HTTP', '80', 'Sends visitors to HTTPS'],
  ['Port tunnels', '20000–29999', 'Databases, SSH, remote desktop and others'],
];
</script>

<template>
  <div class="server-home">
    <div class="hero">
      <img src="/icon.svg" alt="" class="hero-icon" />
      <h1>UNNE Server</h1>
      <p class="hero-desc">
        Runs on your own machine with a public address, takes visitors and passes them to tunnels. One program, one settings file, one SQLite database.
      </p>
      <div class="hero-actions">
        <a href="/server/installation" class="btn btn-primary">Installation</a>
        <a href="/guide/try" class="btn">Try it on one computer</a>
      </div>
    </div>

    <div class="terminal-section">
      <h2>Commands</h2>
      <div class="terminal">
        <div v-for="[command, text] in commands" :key="command" class="tl">
          <span class="tw">{{ command.padEnd(26) }}</span><span class="td">{{ text }}</span>
        </div>
      </div>
    </div>

    <div class="features">
      <h2>What it does</h2>
      <div class="features-grid">
        <a v-for="[title, text, link] in features" :key="title" :href="link" class="feature-card">
          <h3>{{ title }}</h3>
          <p>{{ text }}</p>
        </a>
      </div>
    </div>

    <div class="ports-section">
      <h2>Ports</h2>
      <table>
        <thead><tr><th>For</th><th>Port</th><th></th></tr></thead>
        <tbody>
          <tr v-for="[name, port, text] in ports" :key="name"><td>{{ name }}</td><td><code>{{ port }}</code></td><td>{{ text }}</td></tr>
        </tbody>
      </table>
      <p class="more">All of them can be changed in <a href="/server/configuration">server.toml</a>.</p>
    </div>
  </div>
</template>

<style scoped>
.server-home {
  max-width: 52rem;
  margin: 0 auto;
  padding: 0 1.5rem 4rem;
}

/* Hero */
.hero {
  text-align: center;
  padding: 3rem 0 2rem;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 1rem;
}

.hero-icon {
  width: 3rem;
  height: 3rem;
}

.hero h1 {
  font-size: 2.5rem;
  font-weight: 800;
  letter-spacing: -0.02em;
  margin: 0;
  border: none;
}

.hero-desc {
  color: var(--vp-c-text-2);
  max-width: 32rem;
  font-size: 1.1rem;
  line-height: 1.6;
  text-wrap: balance;
}

.hero-actions {
  display: flex;
  gap: 1rem;
  margin-top: 0.5rem;
}

.btn {
  display: inline-flex;
  align-items: center;
  padding: 0.6rem 1.4rem;
  border-radius: 8px;
  font-size: 0.9375rem;
  font-weight: 600;
  text-decoration: none;
  border: 1px solid var(--vp-c-divider);
  color: var(--vp-c-text-1);
  transition: all 0.2s;
}

.btn:hover { border-color: var(--vp-c-text-3); }

.btn-primary {
  background: #0029CC;
  color: #fff;
  border-color: #0029CC;
}

.btn-primary:hover { background: #0035e0; }

/* Terminal */
.terminal-section {
  margin-top: 3rem;
}

.terminal-section h2 {
  border: none;
  margin: 0 0 1rem;
}

.terminal {
  overflow-x: auto;
  background: #111;
  border-radius: 12px;
  padding: 1.25rem 1.5rem;
  font-family: 'SF Mono', 'Cascadia Code', 'Fira Code', ui-monospace, monospace;
  font-size: 0.8125rem;
  line-height: 1.55;
  color: #ccc;
  outline: 1px solid rgba(255,255,255,0.08);
}

.tl { white-space: pre; }
.tl-s { height: 0.3rem; }
.tw { color: #fff; }
.tb { color: #4d9eff; }
.td { color: rgba(255,255,255,0.4); }
.tg { }

/* Features */
.features {
  margin-top: 3rem;
}

.features h2 {
  border: none;
  margin: 0 0 1rem;
}

.features-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 640px) {
  .features-grid { grid-template-columns: 1fr 1fr; }
}

@media (min-width: 960px) {
  .features-grid { grid-template-columns: 1fr 1fr 1fr; }
}

.feature-card {
  padding: 1.25rem;
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
}

a.feature-card {
  color: inherit;
  text-decoration: none;
  transition: border-color 0.2s;
}

a.feature-card:hover { border-color: var(--vp-c-text-3); }

.more {
  margin-top: 1rem;
  font-size: 0.875rem;
}

.feature-card h3 {
  font-size: 1rem;
  font-weight: 600;
  margin: 0 0 0.5rem;
}

.feature-card p {
  font-size: 0.875rem;
  color: var(--vp-c-text-2);
  line-height: 1.5;
  margin: 0;
}

/* Ports */
.ports-section {
  margin-top: 3rem;
}

.ports-section h2 {
  border: none;
  margin: 0 0 1rem;
}

table {
  width: 100%;
  border-collapse: collapse;
}

th, td {
  text-align: left;
  padding: 0.6rem 1rem;
  border-bottom: 1px solid var(--vp-c-divider);
  font-size: 0.875rem;
}

th {
  font-weight: 600;
  color: var(--vp-c-text-2);
}
</style>
