const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;

const cache = "/usr/src/app/cache";

const imagePath = path.join(cache, 'image.jpg');

const cacheTimer = 10 * 60 * 1000;

if (!fs.existsSync(cache)) {
    fs.mkdirSync(cache, { recursive: true });
}

const downloadImage = async () => {
    const response = await fetch('https://picsum.photos/1200');
    
    if (!response.ok) {
        throw new Error(`image download failed: ${response.status}`);
    }

    const buffer = await response.arrayBuffer();
    fs.writeFileSync(imagePath, Buffer.from(buffer));
};

const isImageOld = () => {
    if (!fs.existsSync(imagePath)) {
        return true;
    }

    const stats = fs.statSync(imagePath);
    const age = Date.now() - stats.mtimeMs;

    return age > cacheTimer;
};

const server = http.createServer(async (req, res) => {
    if (req.method == 'GET' && req.url == '/') {
        res.writeHead(200, { 'Content-Type': 'text/html' });
        res.end(`
            <html>
                <body>
                    <h1>todo app</h1>
                    <img src="/image" width="200" />
                    <br />
                    <input type="text" maxlength="140" placeholder="Enter a new todo (max 140 characters)" />
                    <button type="button">Send</button>
                    <p>todo listings</p>
                    <ul>
                        <li>do kubernetes course</li>
                        <li>todo 2</li>
                        <li>todo 3</li>
                    </ul>
                </body>
            </html>
        `);
        return;
    }

    if (req.method == 'GET' && req.url == '/image') {
        try {
            if (isImageOld()) {
                await downloadImage();
            }

            const image = fs.readFileSync(imagePath);
            res.writeHead(200, { 'Content-Type': 'image/jpeg' });

            res.end(image);
        } catch (error) {
            console.error(error);
            res.writeHead(500);
            res.end('image load failed');
        }
        return;
    }

    res.writeHead(404);
    res.end('Not Found');
});

server.listen(PORT, () => {
    console.log(`Server started in port ${PORT}`);
});