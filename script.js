"use strict";

const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

menuBtn.addEventListener("click", function () {
  navLinks.classList.toggle("active");
});

const aboutElements = document.querySelectorAll(".reveal");

const aboutObserver = new IntersectionObserver(
  function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("show");

        aboutObserver.unobserve(entry.target);
      }
    });
  },
  {
    threshold: 0.2,
  },
);

aboutElements.forEach(function (element) {
  aboutObserver.observe(element);
});

const getCountryData = async function (country) {
  try {
    document.querySelector(".country-message").textContent =
      "Searching for country...";

    document.querySelector(".country-result").innerHTML = "";

    const response = await fetch(
      `https://countries.dev/name/${encodeURIComponent(country)}`,
    );

    if (!response.ok) {
      throw new Error("Country not found. Please try another name.");
    }

    const data = await response.json();

    const countryData = data[0];
    console.log(countryData);

    const countryName = countryData.name;
    const capital = countryData.capital ? countryData.capital : "Not available";

    const languages = countryData.languages
      ? countryData.languages.map((language) => language.name).join(", ")
      : "Not available";

    const currencies = countryData.currencies
      ? Object.values(countryData.currencies)
          .map((currency) => currency.name)
          .join(", ")
      : "Not available";

    document.querySelector(".country-result").innerHTML = `
      <div class="country-card">
        <img
          src="${countryData.flags.png}"
          alt="Flag of ${countryName}"
          class="country-flag"
        >

        <div class="country-info">
          <h2>${countryName}</h2>
          
          <div class="country-details">
            <p><strong>Capital:</strong> ${capital}</p>
            <p><strong>Region:</strong> ${countryData.region}</p>
            <p><strong>Population:</strong> ${countryData.population.toLocaleString()}</p>
            <p><strong>Languages:</strong> ${languages}</p>
            <p><strong>Currency:</strong> ${currencies}</p>
          </div>
        </div>
      </div>
    `;

    document.querySelector(".country-message").textContent = "";
  } catch (err) {
    document.querySelector(".country-message").textContent = err.message;

    document.querySelector(".country-result").innerHTML = "";
  }
};

// Get the country entered by the user
document
  .querySelector(".country-search")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const country = document.querySelector("#country-input").value.trim();

    if (country) {
      getCountryData(country);
    }
  });

const nav = document.querySelector(".navbar");

const stickyNav = function () {
  if (window.innerWidth <= 768) {
    if (window.scrollY > 100) {
      nav.classList.add("sticky");
    } else {
      nav.classList.remove("sticky");
    }
  } else {
    nav.classList.remove("sticky");
  }
};

window.addEventListener("scroll", stickyNav);
window.addEventListener("resize", stickyNav);

// Open and close menu
menuBtn.addEventListener("click", function () {
  document.body.classList.toggle("nav-open");
});

// Close when navigation link is clicked
navLinks.addEventListener("click", function (e) {
  if (e.target.closest("a")) {
    document.body.classList.remove("nav-open");
  }
});

// Close when anywhere outside navbar is clicked
document.addEventListener("click", function (e) {
  if (
    document.body.classList.contains("nav-open") &&
    !e.target.closest(".navbar")
  ) {
    document.body.classList.remove("nav-open");
  }
});

const themeToggle = document.getElementById("themeToggle");

// Check saved theme
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
}

// Toggle theme
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
  } else {
    localStorage.setItem("theme", "light");
  }
});
