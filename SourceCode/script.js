let $ = document
const firstValue = $.querySelector(".C")
const secondValue = $.querySelector(".F")
const converter = $.querySelector("#converter")
const result = $.querySelector(".result")
const convertButton = $.querySelector(".convertButton")
const resetButton = $.querySelector(".resetButton")
const changeButton = $.querySelector(".changeButton")




function convert() {
    // console.log("convert")
    // چک میکنیم که محتوای اینپوت خالی یا حروف و کلمه نباشد
    // و اگر بود ارور میده اگرم نبود تبدیل انجام میشه

    if (converter.value.trim() === "" || isNaN(converter.value)) {
        result.innerHTML = "Insert Correct Value"
        result.style.color = "#993300"
        converter.value = ""
        
        setTimeout(() => {
            result.innerHTML = ""
        }, 3000)

    } else {
        if (firstValue.innerHTML === "°C") {  // C to F 

            let resultValue = (converter.value * 1.8) + 32  // => فرمول تبدیل سانتی به فارنهایت و ذخیره در متغییر جدید
            result.style.color = "#rgb(255, 255, 102)"
            result.innerHTML = converter.value + "°C To " + resultValue.toFixed(2) + "°F" // نمایش مقدار جدید در ریزالت

        } else {  // F to C

            let resultValue = (converter.value - 32) * 5 / 9   // => فرمول تبدیلد فارنهایت به سانتی و ذخیره در متغییر جدید 
            result.style.color = "#rgb(255, 255, 102)"
            result.innerHTML = converter.value + "°F To " + resultValue.toFixed(2) + "°C"
        }

        setTimeout(() => {
            result.innerHTML = ""
            converter.value = ""
        }, 5000)
    }

}

function reset() {
    // console.log("reset")
    // موقع کلیک روی دکمه ریست محتوا اینپوت و ریزالت خالی میشه
    result.innerHTML = ""
    converter.value = ""
}

function swap() {
    // console.log("swap")
    // تغییر دو مقدار سانتی و فارن در عنوان 
    // و پلیسهولدر اینپوت 
    // و تغییر تایتل سایت

    if (firstValue.innerHTML === "°C") {
        firstValue.innerHTML = "°F"
        secondValue.innerHTML = "°C"
        converter.setAttribute("placeholder", "°F")
        document.title = "Change °F to °C "
    } else {
        firstValue.innerHTML = "°C"
        secondValue.innerHTML = "°F"
        converter.setAttribute("placeholder", "°C")
        document.title = "Change °C to °F "
    }
}

convertButton.addEventListener("click", convert)
resetButton.addEventListener("click", reset)
changeButton.addEventListener("click", swap)