require('dotenv').config();
const express = require('express');
const axios = require('axios');
const path = require('path');
const app = express();

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'ejs');
app.use(express.static(path.join(__dirname, 'public')));

const viloyatlar = [
    { nomi: "Toshkent", q: "Tashkent" },
    { nomi: "Samarqand", q: "Samarkand" },
    { nomi: "Buxoro", q: "Bukhara" },
    { nomi: "Andijon", q: "Andijan" },
    { nomi: "Namangan", q: "Namangan" },
    { nomi: "Farg'ona", q: "Fergana" },
    { nomi: "Nukus", q: "Nukus" },
    { nomi: "Qarshi", q: "Karshi" },
    { nomi: "Termiz", q: "Termez" },
    { nomi: "Jizzax", q: "Jizzakh" },
    { nomi: "Guliston", q: "Guliston" },
    { nomi: "Navoiy", q: "Navoi" }
];

const WEATHER_API_KEY = process.env.API_KEY;
app.get('/', async (req, res) => {
    try {
        const bugun = new Date();
        // O'zbekcha sana formati
        const sana = bugun.toLocaleDateString('uz-UZ', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
        const vaqt = bugun.toLocaleTimeString('uz-UZ');
        const oltin = "1,154,200"; 
        
        const weatherData = await Promise.all(viloyatlar.map(async (v) => {
            try {
                const url = `https://api.openweathermap.org/data/2.5/weather?q=${v.q}&units=metric&lang=uz&appid=${WEATHER_API_KEY}`;
                const response = await axios.get(url);
                return {
                    shahar: v.nomi,
                    temp: Math.round(response.data.main.temp),
                    holat: response.data.weather[0].description,
                    ikonka: response.data.weather[0].icon,
                    namlik: response.data.main.humidity,
                    shamol: response.data.wind.speed
                };
            } catch (e) {
                return { shahar: v.nomi, temp: '?', holat: "Yuklanmoqda...", ikonka: "50d", namlik: 0, shamol: 0 };
            }
        }));

        // BU YERDA HAMMA O'ZGARUVCHILARNI YUBORYAPMIZ
        res.render('index', { 
            obhavo: weatherData, 
            oltin: oltin, 
            sana: sana, 
            vaqt: vaqt 
        });
    } catch (error) {
        console.error(error);
        res.status(500).send("Xatolik yuz berdi");
    }
});

const PORT = 3000;
app.listen(PORT, () => console.log(`🚀 Server yondi: http://localhost:${PORT}`));