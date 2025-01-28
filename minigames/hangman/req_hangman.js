"use strict";

const fs = require("fs");
const path = require("path");

const nunjucks = require("nunjucks");

nunjucks.configure(path.join(__dirname), {
  autoescape: true,
  noCache: true,
});

function req_hangman(req, res) {
    let page = fs.readFileSync('hangman.html', 'utf-8')
    page = nunjucks.renderString(page);
    return page;
}

const minigameStatus = path.join(__dirname, "..", 'minigames_Status.json');

function status_hangman(req, res) {
    const hint = { hangman: true };

   try {
           let minigameData = {};
   
           if (fs.existsSync(minigameStatus)) {
               const minigameContent = fs.readFileSync(minigameStatus, "utf-8");
   
               if (minigameContent.trim() !== "") {
                   minigameData = JSON.parse(minigameContent);
               }
           }
   
           // Merge the new status into the data
           minigameData = { ...minigameData, ...hint };
   
           fs.writeFileSync(minigameStatus, JSON.stringify(minigameData, null, 2), "utf-8");
   
           console.log("Game status successfully written to minigames_Status.json.");
           res.writeHead(200, { "Content-Type": "application/json" });
           res.end(JSON.stringify({ success: true }));
       }
       catch (err) {
           console.error("Error writing to minigames_Status.json:", err);
   
           res.writeHead(500, { "Content-Type": "application/json" });
           res.end(JSON.stringify({ error: "Failed to save data" }));
           return;
       }
    
}

module.exports = {req_hangman, status_hangman};
