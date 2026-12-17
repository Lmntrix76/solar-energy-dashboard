// Replace with your actual API key
const apiKey = '283b26051c7f7a147333797385cc50d2';  
const lat = -29.8579;  // Latitude of the location
const lon = 31.0292;   // Longitude of the location

// Build the URL for the OpenWeather API
const url = `https://api.openweathermap.org/data/2.5/onecall?lat=${lat}&lon=${lon}&exclude=hourly,daily&appid=${apiKey}`;

// Fetch weather data from the OpenWeather API
fetch(url)
    .then(response => {
        // Check if the response status is OK (status code 200)
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.json();  // Parse the JSON data from the response
    })
    .then(data => {
        // Handle the successful data response
        console.log('Weather Data:', data); // Log the full weather data for debugging

        // Accessing current weather data
        const currentWeather = data.current;
        const temperature = currentWeather.temp - 273.15;  // Convert from Kelvin to Celsius
        const description = currentWeather.weather[0].description;
        const humidity = currentWeather.humidity;
        const windSpeed = currentWeather.wind_speed;

        // Display weather data on the webpage
        const weatherInfo = `
            <h2>Current Weather:</h2>
            <p>Temperature: ${temperature.toFixed(2)}°C</p>
            <p>Description: ${description}</p>
            <p>Humidity: ${humidity}%</p>
            <p>Wind Speed: ${windSpeed} m/s</p>
        `;

        // Update the weather-info div with the fetched data
        document.getElementById('weather-info').innerHTML = weatherInfo;
    })
    .catch(error => {
        // Handle any errors during the fetch request
        console.error('Error fetching weather data:', error);
        document.getElementById('weather-info').innerHTML = '<p>Error fetching weather data. Please try again later.</p>';
    });

    function toggleDarkMode() {
        document.body.classList.toggle('dark-mode');
    }
    

    // Solar Energy Output Chart
const ctx = document.getElementById('solarChart').getContext('2d');
const solarChart = new Chart(ctx, {
    type: 'line',
    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],  // Example labels
        datasets: [{
            label: 'Energy Output (kWh)',
            data: [50, 55, 60, 70, 80, 85, 90, 100, 95, 85, 80, 75],  // Example data
            borderColor: 'rgba(75, 192, 192, 1)',
            borderWidth: 1,
            fill: false
        }]
    },
    options: {
        responsive: true,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

// Battery Status Chart
const ctx2 = document.getElementById('batteryChart').getContext('2d');
const batteryChart = new Chart(ctx2, {
    type: 'doughnut',
    data: {
        labels: ['Used', 'Remaining'],
        datasets: [{
            label: 'Battery Storage',
            data: [60, 40],  // Example data
            backgroundColor: ['#FF5733', '#33FF57'],
            borderWidth: 1
        }]
    },
    options: {
        responsive: true
    }
});

// Define the correct credentials (for demonstration purposes, you can change these)
const correctUsername = 'admin';  // Correct username
const correctPassword = 'password123';  // Correct password

// Get references to the login elements
const loginForm = document.getElementById('loginForm');
const loginContainer = document.getElementById('loginContainer');
const dashboard = document.getElementById('dashboard');

// Handle login form submission
loginForm.addEventListener('submit', function(event) {
    event.preventDefault();  // Prevent form from submitting and reloading the page

    // Get the username and password values from the form
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;

    // Check if the username and password match the correct credentials
    if (username === correctUsername && password === correctPassword) {
        // Hide the login form
        loginContainer.style.display = 'none';

        // Show the dashboard
        dashboard.style.display = 'block';
    } else {
        // If login fails, show an error message
        alert('Invalid username or password! Please try again.');
    }
});

// Logout function to go back to the login page
function logout() {
    // Hide the dashboard
    dashboard.style.display = 'none';

    // Show the login form
    loginContainer.style.display = 'block';
}

fetch(url)
    .then(response => {
        // Check the status code first
        if (!response.ok) {
            throw new Error('Network response was not ok');
        }
        return response.text();  // Get the raw response as text to debug
    })
    .then(text => {
        console.log(text);  // Log raw response to see what's returned
    })
    .catch(error => {
        console.error('Error fetching weather data:', error);
        document.getElementById('weather-info').innerHTML = '<p>Error fetching weather data. Please try again later.</p>';
    });
   
