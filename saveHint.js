const fs = require('fs');

function saveHint(req, res) {
  if (req.url.startsWith('/saveHint')) {
    const query = new URL(req.url, `http://${req.headers.host}`).searchParams;
    const hintType = query.get('hintType');

    if (!hintType) {
      res.writeHead(400, { 'Content-Type': 'text/plain' });
      res.end('Hint type is missing');
      return;
    }

    // Read the hints JSON file
    fs.readFile('./data/hints.json', 'utf-8', (err, data) => {
      if (err) {
        if (!res.headersSent) {
          res.writeHead(500, { 'Content-Type': 'text/plain' });

          res.end('Error loading hints');
        }
        return; // Stop further execution
      }

      const allHints = JSON.parse(data);
      const theHint = allHints.find((m) => m.name === hintType);

      if (!theHint) {
        if (!res.headersSent) {
          res.writeHead(404, { 'Content-Type': 'text/plain' });
          res.end('Hint not found');
        }
        return; // Stop further execution
      }

      // Read the inventory JSON file
      fs.readFile('./inventory/inventory.json', 'utf-8', (err, data) => {
        if (err && err.code !== 'ENOENT') {
          if (!res.headersSent) {
            res.writeHead(500, { 'Content-Type': 'text/plain' });
            res.end('Error loading inventory');
          }
          return; // Stop further execution
        }

        const inventory = data ? JSON.parse(data) : [];
        const hintExists = inventory.find((hint) => hint.name === hintType);

        if (!hintExists) {
          // Get the next ID and create a new entry
          let nextId;

          if (inventory.length > 0) {
            nextId = inventory[inventory.length - 1].id + 1;
          } else {
            nextId = 1;
          }

          const newEntry = {
            id: nextId,
            name: theHint.name,
            hint: theHint.hint,
            createdDate: new Date().toISOString(),
            image: theHint.image,
          };

          inventory.push(newEntry);

          // Write the updated inventory back to the file
          fs.writeFile(
            './inventory/inventory.json',
            JSON.stringify(inventory, null, 2),
            (err) => {
              if (err) {
                if (!res.headersSent) {
                  res.writeHead(500, { 'Content-Type': 'text/plain' });
                  res.end('Error saving inventory');
                }
                return; // Stop further execution
              }

              // Respond with success
              if (!res.headersSent) {
                res.writeHead(200, { 'Content-Type': 'text/plain' });
                res.end(
                  `Hint "${newEntry.name}" saved successfully with ID: ${newEntry.id}`
                );
              }
            }
          );
        } else {
          console.log('Hint already registered');
        }
      });
    });
  } else {
    if (!res.headersSent) {
      res.writeHead(404, { 'Content-Type': 'text/plain' });
      res.end('Not found');
    }
  }
}

module.exports = saveHint;
