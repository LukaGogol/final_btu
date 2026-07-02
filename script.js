const burger = document.getElementById("burger");
const navLinks = document.getElementById("navLinks");

burger.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => navLinks.classList.remove("open"));
});

const API_URL = "https://randomuser.me/api/?results=6&nat=us,gb,fr";

const teamGrid = document.getElementById("teamGrid");

const roles = ["მარკეტინგის კონსულტანტი", "დიზაინერი", "ფინანსური ანალიტიკოსი", "პროექტის მენეჯერი", "სტრატეგი", "კონსულტანტი"];

async function loadTeam() {
teamGrid.innerHTML = '<p class="loading">იტვირთება გუნდი...</p>';

  try {
    const response = await fetch(API_URL);

    if (!response.ok) throw new Error("სერვერმა ვერ უპასუხა");

    const data = await response.json();

    teamGrid.innerHTML = "";

    data.results.forEach((person, index) => {
      const name = person.name.first + " " + person.name.last;
      const photo = person.picture.large;
      const city = person.location.city + ", " + person.location.country;
      const role = roles[index % roles.length];
      const card = document.createElement("div");
      card.className = "member";

      card.innerHTML = `
        <img src="${photo}" alt="${name}">
        <h4>${name}</h4>
        <div class="role">${role}</div>
        <div class="info">${city}</div>
      `;

      teamGrid.appendChild(card);
    });

  } catch (error) {
    teamGrid.innerHTML = '<p class="loading">გუნდის ჩატვირთვა ვერ მოხერხდა. სცადე ხელახლა.</p>';
  }
}

loadTeam();

document.getElementById("reloadBtn").addEventListener("click", loadTeam);


const header = document.querySelector(".header");
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
  if (window.scrollY > 60) {
    header.classList.add("scrolled");
    toTop.classList.add("show"); 
  } else {
    header.classList.remove("scrolled");
    toTop.classList.remove("show");
  }
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});


const cookieBox = document.getElementById("cookieBox");
const cookieAccept = document.getElementById("cookieAccept");

if (localStorage.getItem("cookiesAccepted") === "yes") {
  cookieBox.classList.add("hidden");
}

cookieAccept.addEventListener("click", () => {
  cookieBox.classList.add("hidden");                 
  localStorage.setItem("cookiesAccepted", "yes");   
});