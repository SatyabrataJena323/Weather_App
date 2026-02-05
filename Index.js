const http = require("http");
const fs = require("fs");
var requests = require("requests");

const homeFile = fs.readFileSync("Home.html", "utf-8");

const replaceVal = (tempVal, orgVal) => {
    // Convert Kelvin to Celsius
    const tempCelsius = (kelvin) => (kelvin - 273.15).toFixed(1);
    
    let temperature = tempVal.replace("{%tempval%}", tempCelsius(orgVal.main.temp));
    temperature = temperature.replace("{%tempmin%}", tempCelsius(orgVal.main.temp_min));
    temperature = temperature.replace("{%tempmax%}", tempCelsius(orgVal.main.temp_max));
    temperature = temperature.replace("{%location%}", orgVal.name);
    temperature = temperature.replace("{%country%}", orgVal.sys.country);
    temperature = temperature.replace("{%tempstatus%}", orgVal.weather[0].main);
    return temperature;
};

const server = http.createServer((req, res) => {
    if (req.url == "/") {
        requests("https://api.openweathermap.org/data/2.5/weather?q=bangalore&appid=3504810544e93c1f2cb46904450d0ec3")
        .on("data", (chunk) => {
            const objData = JSON.parse(chunk);
            const arrData = [objData];
            const realTimeData = arrData.map(val => replaceVal(homeFile, val)).join("");
            res.write(realTimeData);
        })
        .on("end", (err) => {
            if (err) return console.log("Connection closed due to errors", err);
            res.end();
        });
    }
});

server.listen(8000, "127.0.0.1", () => {
    console.log("Server is running on port 8000");
});
