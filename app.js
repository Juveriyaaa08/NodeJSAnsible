const http = require('http');

const server = http.createServer((req, res) => {
    res.writeHead(200, {'Content-Type': 'text/plain'});
    res.end('Node JS application from Juveriya Bhatkar...using ansible..');
});

server.listen(3000, () => {
    console.log('Server running on port 3000!');
});
