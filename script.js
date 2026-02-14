function unlock() {
  document.getElementById("lock").style.display = "none";
  document.getElementById("card").classList.remove("hidden");
  document.getElementById("bgm").play();
}

function showLetter() {
  document.getElementById("letter").innerHTML =
    "I don’t know what the future holds,<br>but I know I want it with you 💞";
}