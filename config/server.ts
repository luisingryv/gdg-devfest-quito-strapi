import type { ServerConfig } from '@strapi/strapi';

const config: ServerConfig = {
  host: process.env.HOST || '0.0.0.0',
  port: parseInt(process.env.PORT || '1337', 10),
  app: {
    keys: process.env.APP_KEYS?.split(',') || ['dev-key-1', 'dev-key-2'],
  },
  url: process.env.STRAPI_URL || 'http://localhost:1337',
  proxy: process.env.PROXY === 'true',
  cron: {
    enabled: process.env.CRON_ENABLED !== 'false',
  },
  admin: {
    url: process.env.ADMIN_URL || '/admin',
    serveAdminPanel: process.env.SERVE_ADMIN_PANEL !== 'false',
  },
};

export default config;

