const apiKey = "2b1ed80011507270463a977e3f140607";

const searchBtn = document.getElementById("searchBtn");
const cityInput = document.getElementById("city");
const loading = document.getElementById("loading");

// Search button
searchBtn.addEventListener("click", getWeather);

// Enter key search
cityInput.addEventListener("keypress", function(event){
    if(event.key === "Enter"){
        getWeather();
    }
});

// Default city
window.onload = function(){
    cityInput.value = "Chennai";
    updateTime();
    setInterval(updateTime,1000);
    loadHistory();
    getWeather();
};

// Live Date & Time
function updateTime(){
    const now = new Date();
    document.getElementById("dateTime").innerHTML =
    now.toLocaleString();
}

// Fetch Weather
async function getWeather(){

    const city = cityInput.value.trim();

    if(city===""){
        alert("Please Enter City");
        return;
    }

    loading.innerHTML="Loading...";

    const url =
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${apiKey}&units=metric`;

    try{

        const response = await fetch(url);

        const data = await response.json();

        if(!response.ok){
            throw new Error(data.message);
        }

        loading.innerHTML="";

        document.getElementById("cityName").innerHTML=data.name;
        document.getElementById("temperature").innerHTML=
        Math.round(data.main.temp)+"°C";

        document.getElementById("description").innerHTML=
        data.weather[0].description;

        document.getElementById("humidity").innerHTML=
        data.main.humidity+"%";

        document.getElementById("wind").innerHTML=
        data.wind.speed+" m/s";

        const icon=data.weather[0].icon;

        document.getElementById("weatherIcon").src=
        `https://openweathermap.org/img/wn/${icon}@2x.png`;

        changeBackground(data.weather[0].main);

        healthAdvice(data.main.temp,data.weather[0].main);

        saveHistory(city);

    }

    catch(error){

        loading.innerHTML="";
        alert(error.message);

    }

}

// Background Change
function changeBackground(weather){

    if(weather==="Clear"){
        document.body.style.background=
        "linear-gradient(135deg,#FFD54F,#FF9800)";
    }

    else if(weather==="Clouds"){
        document.body.style.background=
        "linear-gradient(135deg,#B0BEC5,#78909C)";
    }

    else if(weather==="Rain"){
        document.body.style.background=
        "linear-gradient(135deg,#42A5F5,#1E88E5)";
    }

    else if(weather==="Thunderstorm"){
        document.body.style.background=
        "linear-gradient(135deg,#616161,#212121)";
    }

    else{
        document.body.style.background=
        "linear-gradient(135deg,#4facfe,#00f2fe)";
    }

}

// Health Advice
function healthAdvice(temp,weather){

    let advice="";

    if(temp>=35){

        advice="🥤 Drink more water and avoid afternoon heat.";

    }

    else if(weather==="Rain"){

        advice="☔ Carry an umbrella before going outside.";

    }

    else if(weather==="Clouds"){

        advice="😊 Pleasant weather for outdoor activities.";

    }

    else{

        advice="🌤 Enjoy your day!";

    }

    document.getElementById("advice").innerHTML=advice;

}

// Save Search History
function saveHistory(city){

    let history=
    JSON.parse(localStorage.getItem("history")) || [];

    history=history.filter(item=>item!==city);

    history.unshift(city);

    history=history.slice(0,5);

    localStorage.setItem("history",
    JSON.stringify(history));

    loadHistory();

}

// Load Search History
function loadHistory(){

    const history=
    JSON.parse(localStorage.getItem("history")) || [];

    const list=document.getElementById("historyList");

    list.innerHTML="";

    history.forEach(city=>{

        const li=document.createElement("li");

        li.innerHTML=city;

        li.onclick=function(){

            cityInput.value=city;

            getWeather();

        };

        list.appendChild(li);

    });

}