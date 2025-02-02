const fs = require('fs');

function resetInventory(res) {
  fs.writeFile('./inventory/inventory.json', JSON.stringify([]), (err) => {
    if (err) {
      if (!res.headersSent) {
        res.writeHead(500, { 'Content-Type': 'text/plain' });
        res.end('Error saving inventory');
      }
      return;
    }

    if (!res.headersSent) {
      res.writeHead(200, { 'Content-Type': 'text/plain' });
      res.end('Inventory reset successfully');
    }
  });
}

module.exports = resetInventory;
