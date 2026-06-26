const request = require("request");
const readline = require('node:readline');
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

rl.question('What is the the country you want to know about \n', (answer) => {
  const r2 = answer.toLowerCase()
  const watherurl = "http://api.weatherapi.com/v1/current.json?key=217c0b31c6614e2f919125808262606&q="+r2+"&aqi=no";
  const geourl = "https://geocoding-api.open-meteo.com/v1/search?name=" + r2 + "&count=1&language=en&format=json"

  console.log("The information of " + answer + " is")
   request({url : geourl , json : true}, (error, response) =>{
        if(error){
            console.log(error)
            rl.close();
            return;
        }else if (response.body.message){
            console.log(response.body.message)
            rl.close();
            return;
        }else if (!response.body.results || response.body.results.length === 0){
            console.log("Unable to find location");
            rl.close();
            return;
        }else {
            console.log("The Latiude is : "+response.body.results[0].latitude)
            console.log("The Longitude is : "+response.body.results[0].longitude)
        }
    

        request({ url : watherurl , json : true }, (error, response) => {
            if(error){
                console.log(error)
                rl.close();
                return;
            }else if (response.body.error){
                console.log(response.body.error.message)
                rl.close();
                return;
            }else{
                console.log("The Temperature is : "+response.body.current.temp_c);
                rl.close();
                return;
            }

        
    });
})
});

