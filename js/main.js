const filterForm = document.getElementById("filterForm");
const minYearInput = document.getElementById("minYear");
const maxYearInput = document.getElementById("maxYear");
const maxMileageInput = document.getElementById("maxMileage");
const minPriceInput = document.getElementById("minPrice");
const maxPriceInput = document.getElementById("maxPrice");

const makeOptions = document.getElementById("makeOptions");
const colorOptions = document.getElementById("colorOptions");

const carContainer = document.getElementById("carContainer");
const noResultsMessage = document.getElementById("noResultsMessage");
const resultsCount = document.getElementById("resultsCount");
const resetBtn = document.getElementById("resetBtn");

// Build make checkboxes from data
function renderMakeOptions() {
  const uniqueMakes = [...new Set(usedCars.map(car => car.make))].sort();

  makeOptions.innerHTML = "";

  uniqueMakes.forEach(make => {
    const label = document.createElement("label");
    label.className = "checkbox-item";

    label.innerHTML = `
      <input type="checkbox" name="make" value="${make}">
      <span>${make}</span>
    `;

    makeOptions.appendChild(label);
  });
}

// Build color checkboxes from data
function renderColorOptions() {
  const uniqueColors = [...new Set(usedCars.map(car => car.color))].sort();

  colorOptions.innerHTML = "";

  uniqueColors.forEach(color => {
    const label = document.createElement("label");
    label.className = "checkbox-item";

    label.innerHTML = `
      <input type="checkbox" name="color" value="${color}">
      <span>${color}</span>
    `;

    colorOptions.appendChild(label);
  });
}

// Display cars on page
function displayCars(carsToShow) {
  carContainer.innerHTML = "";

  if (carsToShow.length === 0) {
    noResultsMessage.textContent = "No cars match your filters. Please try again.";
    resultsCount.textContent = "0 cars found";
    return;
  }

  noResultsMessage.textContent = "";
  resultsCount.textContent = `${carsToShow.length} car(s) found`;

  carsToShow.forEach(car => {
    const carCard = document.createElement("article");
    carCard.className = "car-card";

    carCard.innerHTML = `
      <h3>${car.year} ${car.make} ${car.model}</h3>
      <p class="price">$${car.price.toLocaleString()}</p>
      <p class="car-detail"><strong>Mileage:</strong> ${car.mileage.toLocaleString()} miles</p>
      <p class="car-detail"><strong>Color:</strong> ${car.color}</p>
      <p class="car-detail"><strong>Gas Mileage:</strong> ${car.gasMileage}</p>
    `;

    carContainer.appendChild(carCard);
  });
}

// Read all checked values for a checkbox group
function getCheckedValues(name) {
  return Array.from(document.querySelectorAll(`input[name="${name}"]:checked`))
    .map(input => input.value);
}

// Filter logic
function filterCars() {
  const minYear = minYearInput.value ? Number(minYearInput.value) : null;
  const maxYear = maxYearInput.value ? Number(maxYearInput.value) : null;
  const maxMileage = maxMileageInput.value ? Number(maxMileageInput.value) : null;
  const minPrice = minPriceInput.value ? Number(minPriceInput.value) : null;
  const maxPrice = maxPriceInput.value ? Number(maxPriceInput.value) : null;

  const selectedMakes = getCheckedValues("make");
  const selectedColors = getCheckedValues("color");

  const filteredCars = usedCars.filter(car => {
    const matchesMinYear = minYear === null || car.year >= minYear;
    const matchesMaxYear = maxYear === null || car.year <= maxYear;
    const matchesMaxMileage = maxMileage === null || car.mileage <= maxMileage;
    const matchesMinPrice = minPrice === null || car.price >= minPrice;
    const matchesMaxPrice = maxPrice === null || car.price <= maxPrice;
    const matchesMake =
      selectedMakes.length === 0 || selectedMakes.includes(car.make);
    const matchesColor =
      selectedColors.length === 0 || selectedColors.includes(car.color);

    return (
      matchesMinYear &&
      matchesMaxYear &&
      matchesMaxMileage &&
      matchesMinPrice &&
      matchesMaxPrice &&
      matchesMake &&
      matchesColor
    );
  });

  displayCars(filteredCars);
}

// Submit filters
filterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  filterCars();
});

// Reset filters
resetBtn.addEventListener("click", function () {
  filterForm.reset();

  document
    .querySelectorAll('input[type="checkbox"]')
    .forEach(box => (box.checked = false));

  noResultsMessage.textContent = "";
  displayCars(usedCars);
});

// Initial page setup
renderMakeOptions();
renderColorOptions();
displayCars(usedCars);