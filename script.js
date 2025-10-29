// we want to wait for the page to load before executing the script
document.addEventListener("DOMContentLoaded", function(){

//create our own adafruitIO object

const IO = new AdafruitIO("arianna2345", "aio_MScO99ycsgQY1LW51Z0AxGzz3EfN");

//CODE TO RUN WEHN THE HTML PAGE IS LOADed
const buttonColor = document.getElementById("button-color");

//listen to button click for color
buttonColor.addEventListener("click", function(){
        //we get a hook on the input color element
    const inputColor = document.getElementById("color-input");
    console.log(inputColor.value);

    //change your body background color with input value

    document.body.style.backgroundColor = inputColor.value;

    IO.postData("color", inputColor.value);
});

// button to set a updated temperature
const buttonTemperature = document.getElementById("button-temperature");

// we listen to the click on the temperature button
buttonTemperature.addEventListener("click", function(){
    let currentTemperature = Math.floor(Math.random()*20);
        
        console.log(currentTemperature);

        IO.getData("temperature", function(data) {
        console.log(data.feed, data.json [0].value);
        
        //we create a link to the span
        const temperatureDisplay = document.getElementById("temperature-display")
        temperatureDisplay.innerHTML = data.json [0].value;
        });

});

    //script for the shopping list
    const buttonShoppingList = document.getElementById("button-list");

    buttonShoppingList.addEventListener("click", function(){
        const newListItem = document.getElementById("input-list");
        console.log(newListItem.value);
        const containerList = document.getElementById("container-list");
        containerList.innerHTML += `<li>${newListItem.value}<\li>`;
    });

});


