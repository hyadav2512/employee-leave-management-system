const app = require('../app');

module.exports = (req, res) => {
  const requestUrl = new URL(req.url, 'http://localhost');
  const nestedPath = requestUrl.searchParams.get('__vercel_path');

  if (nestedPath !== null) {
    requestUrl.searchParams.delete('__vercel_path');
    req.url = `/api/${nestedPath}${requestUrl.search}`;
  }

  return app(req, res);
};
