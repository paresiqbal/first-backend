const http = require("http");

const server = http.createServer((req, res) => {
    res.setHeader("Content-Type", "Text/html")

    if(req.url == "/") {
        res.statusCode = 200
        res.end("Hello warga Indonesia yang tidak berbahagia")
    } else if (req.url === "/about"){
        res.statusCode = 200
        res.end("This is about page")
    } else if (req.url === "/contact-me") {
        res.statusCode = 200
        res.end("Contact me in this page")
    } else {
        res.statusCode = 404
        res.end("Anda tersesat wahai anak muda?")
    }
})

const PORT = 3000;
server.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`)
})

