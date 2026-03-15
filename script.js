const units = {
  length: ["meter", "kilometer", "mile"],
  weight: ["gram", "kilogram", "pound"],
  area: ["square meter", "square kilometer", "square mile"],
  volume: ["liter", "milliliter", "gallon"],
  temperature: ["celsius", "fahrenheit", "kelvin"]
};

function updateUnits() {
  const type = document.getElementById("type").value;
  const fromUnit = document.getElementById("fromUnit");
  const toUnit = document.getElementById("toUnit");

  fromUnit.innerHTML = "";
  toUnit.innerHTML = "";

  units[type].forEach(u => {
    fromUnit.innerHTML += `<option value="${u}">${u}</option>`;
    toUnit.innerHTML += `<option value="${u}">${u}</option>`;
  });
}

updateUnits();

function convert() {
  const type = document.getElementById("type").value;
  const value = parseFloat(document.getElementById("inputValue").value);
  const from = document.getElementById("fromUnit").value;
  const to = document.getElementById("toUnit").value;
  const resultDiv = document.getElementById("result");

  if (isNaN(value)) {
    resultDiv.textContent = "Please enter a valid number.";
    return;
  }

  let result;

  switch (type) {
    case "length": result = convertLength(value, from, to); break;
    case "weight": result = convertWeight(value, from, to); break;
    case "area": result = convertArea(value, from, to); break;
    case "volume": result = convertVolume(value, from, to); break;
    case "temperature": result = convertTemperature(value, from, to); break;
  }

  let displayValue = parseFloat(result.toFixed(8));

  if (displayValue % 1 === 0) displayValue = displayValue.toFixed(0);

  resultDiv.textContent = `Result: ${displayValue} ${to}`;
}

function convertLength(value, from, to) {
  const toMeters = { meter: 1, kilometer: 1000, mile: 1609.34 };
  return value * toMeters[from] / toMeters[to];
}

function convertWeight(value, from, to) {
  const toGrams = { gram: 1, kilogram: 1000, pound: 453.592 };
  return value * toGrams[from] / toGrams[to];
}

function convertArea(value, from, to) {
  const toSqMeters = { "square meter": 1, "square kilometer": 1e6, "square mile": 2.59e6 };
  return value * toSqMeters[from] / toSqMeters[to];
}

function convertVolume(value, from, to) {
  const toLiters = { liter: 1, milliliter: 0.001, gallon: 3.78541 };
  return value * toLiters[from] / toLiters[to];
}

function convertTemperature(value, from, to) {
  let celsius;
  if (from === "celsius") celsius = value;
  else if (from === "fahrenheit") celsius = (value - 32) * 5 / 9;
  else if (from === "kelvin") celsius = value - 273.15;

  if (to === "celsius") return celsius;
  if (to === "fahrenheit") return (celsius * 9 / 5) + 32;
  if (to === "kelvin") return celsius + 273.15;
}
