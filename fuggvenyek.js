let kecskeElem = document.getElementById("kecske");
let kaposztaElem = document.getElementById("kaposzta");
let farkasElem = document.getElementById("farkas");
let csonakElem = document.getElementById("csonak");
let jobbElem = document.getElementById("jobb");

kecskeElem.addEventListener("mouseover", function () {
  console.log(kecskeElem);
  kecskeElem.classList.add("kiemel");
});
kaposztaElem.addEventListener("mouseover", function () {
  console.log(kaposztaElem);
  kaposztaElem.classList.add("kiemel");
});
farkasElem.addEventListener("mouseover", function () {
  console.log(farkasElem);
  farkasElem.classList.add("kiemel");
});
kecskeElem.addEventListener("mouseout", function () {
  console.log(kecskeElem);
  kecskeElem.classList.remove("kiemel");
});
kaposztaElem.addEventListener("mouseout", function () {
  console.log(kaposztaElem);
  kaposztaElem.classList.remove("kiemel");
});
farkasElem.addEventListener("mouseout", function () {
  console.log(farkasElem);
  farkasElem.classList.remove("kiemel");
});
kecskeElem.addEventListener("click", function () {
  console.log(kecskeElem);
  kecskeElem.classList.add("szegely");
  if (
    farkasElem.classList.contains("szegely") &&
    kecskeElem.classList.contains("szegely")
  ) {
    alert("Vacsi lett a kecske!");
  }
  if (
    kaposztaElem.classList.contains("szegely") &&
    kecskeElem.classList.contains("szegely")
  ) {
    alert("Vacsi lett a káposzta!");
  }
});
kaposztaElem.addEventListener("click", function () {
  console.log(kaposztaElem);
  kaposztaElem.classList.add("szegely");
  if (
    kaposztaElem.classList.contains("szegely") &&
    kecskeElem.classList.contains("szegely")
  ) {
    alert("Vacsi lett a káposzta!");
  }
  csonakElem.append(kaposztaElem);
});
farkasElem.addEventListener("click", function () {
  console.log(farkasElem);
  farkasElem.classList.add("szegely");
  if (
    farkasElem.classList.contains("szegely") &&
    kecskeElem.classList.contains("szegely")
  ) {
    alert("Vacsi lett a kecske!");
  }
  csonakElem.append(farkasElem);
});
csonakElem.addEventListener("click", function () {
  jobbElem.append(farkasElem);
  farkasElem.classList.remove("szegely");
});



