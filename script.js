const celsiusValue = document.querySelector(".celsius-value");
const fahreheitValue = document.querySelector(".fahreheit-value");
const kelvinValue = document.querySelector(".kelvin-value");

// Form Function
const toFahrenheit = function (celsius) {
  console.log((celsius * 1.8 + 32).toFixed(2));
  return (celsius * 1.8 + 32).toFixed(2);
};

const toKelvin = function (fahreheit) {
  console.log((fahreheit - 32) * (5 / 9) + 273.15);
  return ((fahreheit - 32) * (5 / 9) + 273.15).toFixed(2);
};

const toCelsius = function (fahreheit) {
  console.log(((fahreheit - 32) / 1.8).toFixed(2));
  return ((fahreheit - 32) / 1.8).toFixed(2);
};

/* 

ADDEVENLISTENER!!!!!!!!


*/

// Celsius
celsiusValue.addEventListener("input", function () {
  const temp = this.value;
  //   to fahrenheit
  const totalFahrenheit = toFahrenheit(temp);
  fahreheitValue.value = totalFahrenheit;
  // to kelvin
  const totalKelvin = toKelvin(toFahrenheit(temp));
  kelvinValue.value = totalKelvin;
});

// Fahrenheit
fahreheitValue.addEventListener("input", function () {
  // to celsius
  const temp = this.value;
  console.log(this);

  const totalCelsius = toCelsius(temp);
  celsiusValue.value = totalCelsius;
  //    to kelvin
  const totalKelvin = toKelvin(temp);
  kelvinValue.value = totalKelvin;
});

// Kelvin
kelvinValue.addEventListener("input", function () {
  // to celsius
  const temp = this.value;
  const totalCelsius = temp - 273;
  celsiusValue.value = totalCelsius;
  //   to fahrenheit
  const totalFarenheit = ((temp - 273.15) * 1.8 + 32).toFixed(2);
  fahreheitValue.value = totalFarenheit;
});
