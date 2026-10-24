const http = require('http');

const fs = require("fs");

const PORT = process.env.PORT || 3000;

const counterPath = "/usr/src/app/shared-files/pingpong.txt";

const server = http.createServer((req, res) => {
    let counter = 0;

    if (fs.existsSync(counterPath)) {
        counter = parseInt(fs.readFileSync(counterPath, "utf-8"), 10);
    }
    if (req.method === 'GET' && req.url === '/pingpong') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(`pong ${counter}`);
        fs.writeFileSync(counterPath, `${counter + 1}\n`);
        return;
    }

    res.writeHead(404);
    res.end('Not Found');
});

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`);
});