const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');
const { req_puzzle, status_puzzle } = require('./minigames/puzzle/req_puzzle');
const {req_hangman, status_hangman} = require('./minigames/hangman/req_hangman');
const {req_gameplate, status_gameplate} = require('./minigames/gameplate/req_gameplate')
const { renderCardflip } = require('./minigames/cardflip/cardflip.module');

const staticDir = __dirname;
const saveHint = require('./saveHint');

// Handle Requests
const traite_requete = function (req, res) {
  const requete = url.parse(req.url, true);
  const pathname = requete.pathname;
  console.log(pathname);

  try {
    const filePath = path.join(staticDir, pathname);
    const extname = path.extname(filePath);
    const contentTypeMap = {
      '.js': 'application/javascript',
      '.css': 'text/css',
      '.png': 'image/png',
      '.jpg': 'image/jpeg',
      '.html': 'text/html',
      '.webp': 'image/webp',
    };

    const contentType = contentTypeMap[extname] || 'text/html';

    // Switch for routing
    switch (true) {
      // Static file handling
      case fs.existsSync(filePath) && fs.lstatSync(filePath).isFile():
        res.writeHead(200, { 'Content-Type': contentType });
        fs.createReadStream(filePath).pipe(res);
        return;

      // Cardflip game route
      case pathname === '/minigames/cardflip':
        const renderedHtml = renderCardflip();
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(renderedHtml);
        return;

      // Puzzle game route
      case pathname === '/minigames/puzzle':
        req_puzzle(req, res);
        return;
      case pathname === '/minigames/puzzle/win':
        status_puzzle(req, res);
        return;

        // Hangman game route
      case pathname === '/minigames/hangman':
        req_hangman(req, res);
        return;
      case pathname === '/minigames/hangman/win':
        status_hangman(req, res);
        return;


        // Gameplate game route
      case pathname === '/minigames/gameplate':
        req_gameplate(req, res);
        return;
      case pathname === '/minigames/gameplate/win':
        status_gameplate(req, res);
        return;


      // Redirect to the home page
      case pathname === '/':
        res.writeHead(302, { Location: '/home/home.html' });
        res.end();
        return;

      // Save hint handling (matches URLs starting with `/saveHint`)
      case req.url.startsWith('/saveHint'):
        saveHint(req, res);
        return;

      // Default 404 response for unhandled routes
      default:
        res.writeHead(404, { 'Content-Type': 'text/html' });
        res.end('<h1>404 Not Found</h1>');
        return;
    }
  } catch (e) {
    console.error('Erreur : ', e.stack);
    console.error('Erreur : ', e.message);
    res.writeHead(500, { 'Content-Type': 'text/html' });
    res.end('<h1>500 Server Error</h1>');
  }
};

// Start Server
(function () {
  'use strict';
  const port = 4000;
  const server = http.createServer(traite_requete);
  server.listen(port, () => {
    console.log(`Serveur en écoute sur : http://localhost:${port}`);
  });
})();
