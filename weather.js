const express = require('express');
const router = express.Router();
const axios = require('axios');

const WEATHER_API_KEY = process.env.WEATHER_API_KEY;

router.get('/', async (req, res) => {
  try {
    const { lat, lon } = req.query;

    if (WEATHER_API_KEY && lat && lon) {
      const weatherData = await axios.get(
        `https://api.openweathermap.org/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${WEATHER_API_KEY}&units=metric`
      );

      const data = weatherData.data;

      return res.json({
        location: data.name,
        temperature: data.main.temp,
        condition: data.weather[0].main,
        humidity: data.main.humidity,
        wind_speed: data.wind.speed,
        pressure: data.main.pressure,
        datetime: new Date().toISOString()
      });
    }

    res.json({
      location: 'Maharashtra, India',
      temperature: 28.5,
      condition: 'Partly Cloudy',
      humidity: 65,
      wind_speed: 12.5,
      pressure: 1013,
      datetime: new Date().toISOString()
    });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching weather data' });
  }
});

router.get('/forecast', async (req, res) => {
  try {
    const forecast = [];
    for (let i = 0; i < 7; i++) {
      const date = new Date();
      date.setDate(date.getDate() + i);

      forecast.push({
        date: date.toISOString().split('T')[0],
        temperature: 25 + Math.floor(Math.random() * 10),
        condition: i % 2 === 0 ? 'Sunny' : 'Cloudy',
        humidity: 60 + Math.floor(Math.random() * 20),
        wind_speed: 10 + Math.floor(Math.random() * 10)
      });
    }

    res.json(forecast);
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Error fetching forecast data' });
  }
});

module.exports = router;
