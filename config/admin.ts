import type { AdminConfig } from '@strapi/strapi';

const config: AdminConfig = {
  auth: {
    secret: process.env.ADMIN_JWT_SECRET || 'dev-secret-key',
  },
  apiToken: {
    salt: process.env.API_TOKEN_SALT || 'dev-salt',
  },
  transfer: {
    token: {
      salt: process.env.TRANSFER_TOKEN_SALT || 'dev-transfer-salt',
    },
  },
  url: process.env.ADMIN_URL || '/admin',
  serveAdminPanel: process.env.SERVE_ADMIN_PANEL !== 'false',
};

export default config;

