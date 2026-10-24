const http = require('http');

const PORT = process.env.PORT || 3000;

const fs = require("fs");

const counterPath = "/usr/src/app/shared-files/pingpong.txt";

const server = http.createServer((req, res) => {
    const content = fs.readFileSync("/usr/src/app/files/log.txt", "utf-8");
    let counter = 0;
    if (fs.existsSync(counterPath)) {
        counter = parseInt(fs.readFileSync(counterPath, "utf-8"), 10);
    }
    if (req.method == 'GET' && req.url == '/') {
        res.writeHead(200, { 'Content-Type': 'text/plain' });
        res.end(content + `\nPing / Pongs: ${counter}`);
        return;
    }

    res.writeHead(404);
    res.end('Not Found');
});

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`);
});
