
export default {
  bootstrap: () => import('./main.server.mjs').then(m => m.default),
  inlineCriticalCss: true,
  baseHref: 'C:/Program Files/Git/',
  locale: undefined,
  routes: [
  {
    "renderMode": 2,
    "route": "/Program%20Files/Git"
  }
],
  entryPointToBrowserMapping: undefined,
  assets: {
    'index.csr.html': {size: 20980, hash: 'd3720a6f0794350987d5d6b5e26b1e33ed8fcdb4f33affff71aa42070ee71839', text: () => import('./assets-chunks/index_csr_html.mjs').then(m => m.default)},
    'index.server.html': {size: 21288, hash: '357601b1079c3c8f9b5b929171936de181034e836422e2f7367f5267083fea0f', text: () => import('./assets-chunks/index_server_html.mjs').then(m => m.default)},
    'styles-UUBLXYGC.css': {size: 80, hash: 'z5HlrZ2x984', text: () => import('./assets-chunks/styles-UUBLXYGC_css.mjs').then(m => m.default)}
  },
};
