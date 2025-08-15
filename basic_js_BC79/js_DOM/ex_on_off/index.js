let bulbOffUrl = 'https://sleepy-circle-123.surge.sh/BAT_TAT_DEN/pic_bulboff.gif';
let bulbOnUrl = 'https://sleepy-circle-123.surge.sh/BAT_TAT_DEN/pic_bulbon.gif';
let imgTag = document.querySelector("img")
let bulbOn = document.querySelector("#btn_on");
let bulbOff = document.querySelector("#btn_off");
bulbOn = addEventListener("click", function () {
    imgTag.src = bulbOnUrl;

});

bulbOff = addEventListener("click", function () {
    imgTag.src = bulbOffUrl;

});