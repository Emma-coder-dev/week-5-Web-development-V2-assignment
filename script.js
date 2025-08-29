// Mastering JavaScript Fundamentals — script.js
// This file contains four parts with clear comments.

// ---------------------------
// Part 0: Small Utilities
// ---------------------------
/** Formats a string to Title Case */
function toTitleCase(input) {
  return String(input)
    .toLowerCase()
    .split(/\s+/)
    .map(word => word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

/** Parses a comma-separated string of numbers into an array of numbers */
function parseNumberList(value) {
  return String(value)
    .split(/,\s*/)
    .filter(Boolean)
    .map(Number)
    .filter(n => !Number.isNaN(n));
}

// ---------------------------
// Part 1: Variables, Data Types, Operators, Conditionals
// ---------------------------
const basicsForm = document.getElementById("basicsForm");
const nameInput = document.getElementById("nameInput");
const ageInput = document.getElementById("ageInput");
const favNumInput = document.getElementById("favNumInput");
const basicsOutput = document.getElementById("basicsOutput");

if (basicsForm) {
  basicsForm.addEventListener("submit", (event) => {
    event.preventDefault();

    // Variable declarations
    const userName = nameInput.value.trim(); // string
    const userAge = Number(ageInput.value); // number
    const favoriteNumber = Number(favNumInput.value); // number

    // Basic validation using conditionals
    if (!userName || Number.isNaN(userAge) || Number.isNaN(favoriteNumber)) {
      basicsOutput.textContent = "Please fill in all fields with valid values.";
      return;
    }

    // Operators and conditionals example
    const isAdult = userAge >= 18; // comparison
    const isEvenFav = favoriteNumber % 2 === 0; // modulo
    const doubled = favoriteNumber * 2; // arithmetic

    const messageLines = [
      `Hello, ${userName}!`,
      `You are ${userAge} years old, which means you are ${isAdult ? "an adult" : "not an adult"}.`,
      `Your favorite number (${favoriteNumber}) is ${isEvenFav ? "even" : "odd"}.`,
      `If we double it, we get ${doubled}.`
    ];

    basicsOutput.textContent = messageLines.join(" \n");
    console.log("[Part 1] Basics result:", { userName, userAge, favoriteNumber, isAdult, isEvenFav, doubled });
  });
}

// ---------------------------
// Part 2: Functions — Reusable Logic
// ---------------------------
// Function 1: calculate total of a list of numbers
function calculateTotal(numbers) {
  return numbers.reduce((sum, n) => sum + n, 0);
}

// Function 2: toggle a CSS class on an element by id
function toggleById(id, className = "hidden") {
  const el = document.getElementById(id);
  if (el) {
    el.classList.toggle(className);
    return true;
  }
  return false;
}

const numbersInput = document.getElementById("numbersInput");
const calcTotalBtn = document.getElementById("calcTotalBtn");
const totalOutput = document.getElementById("totalOutput");

const titleInput = document.getElementById("titleInput");
const formatTitleBtn = document.getElementById("formatTitleBtn");
const titleOutput = document.getElementById("titleOutput");

if (calcTotalBtn) {
  calcTotalBtn.addEventListener("click", () => {
    const nums = parseNumberList(numbersInput.value);
    const total = calculateTotal(nums);
    totalOutput.textContent = nums.length ? `Total: ${total}` : "Enter some numbers first.";
  });
}

if (formatTitleBtn) {
  formatTitleBtn.addEventListener("click", () => {
    const formatted = toTitleCase(titleInput.value || "");
    titleOutput.textContent = formatted || "Type a sentence above.";
  });
}

// ---------------------------
// Part 3: Loops — forEach, for, while
// ---------------------------
const renderTopicsBtn = document.getElementById("renderTopicsBtn");
const topicsList = document.getElementById("topicsList");
const startCountdownBtn = document.getElementById("startCountdownBtn");
const countdownOutput = document.getElementById("countdownOutput");
const whileDemoBtn = document.getElementById("whileDemoBtn");
const whileOutput = document.getElementById("whileOutput");

if (renderTopicsBtn) {
  renderTopicsBtn.addEventListener("click", () => {
    const topics = ["Variables", "Conditionals", "Functions", "Loops", "DOM"]; // array
    topicsList.innerHTML = "";
    // forEach loop to create list items
    topics.forEach(topic => {
      const li = document.createElement("li");
      li.textContent = topic;
      topicsList.appendChild(li);
    });
  });
}

if (startCountdownBtn) {
  startCountdownBtn.addEventListener("click", () => {
    countdownOutput.textContent = "";
    // for loop to count down
    for (let i = 5; i >= 0; i--) {
      countdownOutput.textContent += (i === 0 ? "Lift off!" : `${i}...`) + " ";
    }
  });
}

if (whileDemoBtn) {
  whileDemoBtn.addEventListener("click", () => {
    let rows = 5;
    let stars = "";
    // while loop to build a simple pattern
    while (rows > 0) {
      stars += "★".repeat(rows) + "\n";
      rows--;
    }
    whileOutput.textContent = stars;
  });
}

// ---------------------------
// Part 4: DOM Manipulation — Events, Classes, Text, Creating Elements
// ---------------------------
const themeToggle = document.getElementById("themeToggle");
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light");
  });
}

const toggleBoxBtn = document.getElementById("toggleBoxBtn");
if (toggleBoxBtn) {
  toggleBoxBtn.addEventListener("click", () => toggleById("toggleBox"));
}

const addItemBtn = document.getElementById("addItemBtn");
const newItemInput = document.getElementById("newItemInput");
const dynamicList = document.getElementById("dynamicList");
if (addItemBtn) {
  addItemBtn.addEventListener("click", () => {
    const text = (newItemInput.value || "").trim();
    if (!text) return;
    const li = document.createElement("li");
    li.textContent = text;
    dynamicList.appendChild(li);
    newItemInput.value = "";
  });
}

const changeTextBtn = document.getElementById("changeTextBtn");
const changeTextTarget = document.getElementById("changeTextTarget");
if (changeTextBtn) {
  changeTextBtn.addEventListener("click", () => {
    changeTextTarget.textContent = "Text updated! DOM manipulation successful.";
  });
}

// End of file


