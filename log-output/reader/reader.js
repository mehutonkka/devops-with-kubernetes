const http = require('http');

const PORT = process.env.PORT || 3000;

const fs = require("fs");



const server = http.createServer(async (req, res) => {
    
    
    if (req.method == 'GET' && req.url == '/') {
        try {
            const content = fs.readFileSync("/usr/src/app/files/log.txt", "utf-8");
            const response = await fetch("http://ping-pong-svc:3456/pings");
            if (!response.ok) {
                throw new Error(`http error: ${response.status}`);
            }
            const pings = await response.text();

            res.writeHead(200, { 'Content-Type': 'text/plain' });
            res.end(content + `\nPing / Pongs: ${pings}`);
        } catch (error) {
            res.writeHead(500);
            res.end("error getting status: " + error.message);
            
        }
        return;
    }

    res.writeHead(404);
    res.end('Not Found');
});

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`);
});
