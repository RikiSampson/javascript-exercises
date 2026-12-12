const convertToCelsius = function(tempFar) {
  return Math.round((tempFar-32)*50/9)/10; 
};

const convertToFahrenheit = function(tempCel) {
  return Math.round(18*tempCel + 320)/10; 
};

// Do not edit below this line
module.exports = {
  convertToCelsius,
  convertToFahrenheit
};
