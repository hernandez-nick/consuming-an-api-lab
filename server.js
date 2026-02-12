require('dotenv').config();

const express = require('express');
const app = express();



app.get('/', (req, res) => {
    res.send('Welcome to the Weather API!');
});

app.post('/weather', async (req, res) => {
    const zipCode = req.body.zipCode;
    const apiKey = process.env.OPENWEATHER_API_KEY;
    const apiUrl = `https://api.openweathermap.org/data/2.5/weather?zip=${zipCode}&appid=${apiKey}`;

    try {
        const response = await fetch(apiUrl);
        const data = await response.json();
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: 'Failed to fetch weather data' });
    }
});


app.listen(3000, () => {
  console.log('Server is running on port 3000');
});