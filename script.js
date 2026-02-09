let currentScreen = 1;

function nextScreen() {
  document.getElementById(`screen${currentScreen}`).classList.add("hidden");
  currentScreen++;
  document.getElementById(`screen${currentScreen}`).classList.remove("hidden");
}

function yesClicked() {
  document.getElementById("screen5").classList.add("hidden");
  document.getElementById("screen6").classList.remove("hidden");
}

function noClicked() {
  alert("Please..!!!! select Yes 🥺❤️");
  document.getElementById("screen5").classList.add("hidden");
  document.getElementById("screen5").classList.remove("hidden");
}
