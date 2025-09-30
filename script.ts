document.addEventListener('DOMContentLoaded' , () => {
	const inputCity = (document.getElementById("city-input") as HTMLInputElement);
	const getWeatherBtn = (document.getElementById("get-weather-btn") as HTMLButtonElement);
	const weatherInfo = (document.getElementById("weather-info") as HTMLDivElement);
	const cityName = (document.getElementById("city-name") as HTMLHeadingElement);
	const cityTemperature = (document.getElementById("temperature") as HTMLParagraphElement);
	const cityDescription = (document.getElementById("description") as HTMLParagraphElement);
	const errorMsg = (document.getElementById("error-message") as HTMLParagraphElement);

	const API_KEY: string = "9c9ad430b5b5e3fc27b1c46b05fc9718";

	type WeatherApiResponse = {
    cod?: string | number;
    name: string;
    main: {
      temp: number;
    };
    weather: {
      description: string;
    }[];
 	};

	getWeatherBtn.addEventListener('click', async () => {
		const enteredInput = inputCity.value.trim();
		if (!enteredInput) return;	
		try {
			const receivedData = await fetchDetails(enteredInput);
			if (!receivedData || receivedData.cod === "404") {
				showError();
				weatherInfo.classList.add('hidden');
				return;
			}
			displayDetails(receivedData);
		} catch (error) {
			console.log("Error fetching data from api");
			showError();
		}
	})

	async function fetchDetails(city : string) : Promise <WeatherApiResponse | undefined>{
		const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;
		const response = await fetch(url);
		if (!response.ok) return;
		const actualFetchedData :  WeatherApiResponse = await response.json();
		return actualFetchedData;
	}

	function displayDetails(data : WeatherApiResponse) : void {
		console.log(data);
		const {main,name,weather} = data;
		cityName.textContent = name;
		cityTemperature.textContent = `Temperature : ${main.temp}`;
		cityDescription.textContent = `Weather : ${weather[0].description}`;
		weatherInfo.classList.remove('hidden');
		errorMsg.classList.add('hidden');
	}

	function showError(){
		errorMsg.classList.remove('hidden')
	}
})