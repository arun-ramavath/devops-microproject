const http = require("http");

const server = http.createServer((req, res) => {
    res.write("Microproject deployed using Jenkins and AWS High Availability");
    res.end();
});

server.listen(3000, () => {
    console.log("Server running on port 3000");
});