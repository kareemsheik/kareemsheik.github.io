
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: '/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/"
  },
  {
    "renderMode": 2,
    "route": "/chat"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 429, hash: '7817830f9e33e18a75c4dbd8ecbb66b8e5bff6aa1fae3a55841fe7fc6f6f8d24', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 942, hash: '260a92bd1c6e3e32f38ae6cc9a2c4b27db2fab0b8752bbf98292580858704651', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'index.html': {size: 14593, hash: 'bc80d7c3bb263627d579a21bed098a651a9a051ffe073bcfee8b96c73a8debd7', text: () => import('./assets-chunks/index_html.mjs').then(m => m.default)},
    'chat/index.html': {size: 14593, hash: 'bc80d7c3bb263627d579a21bed098a651a9a051ffe073bcfee8b96c73a8debd7', text: () => import('./assets-chunks/chat_index_html.mjs').then(m => m.default)},
    'styles-5INURTSO.css': {size: 0, hash: 'menYUTfbRu8', text: () => import('./assets-chunks/styles-5INURTSO_css.mjs').then(m => m.default)}
  },
};
