function generateTable() {
  let number = document.getElementById("numberInput").value;
  let result = document.getElementById("result");
  let resultBox = document.querySelector(".result-box");

  result.innerHTML = "";

  if (number === "") {
    alert("Please enter a number: ");
    resultBox.style.display = "none";
    return;
  }

  resultBox.style.display = "block";

  for (let i = 1; i <= 10; i++) {
    let li = document.createElement("li");
    li.textContent = number + " " + "x" + " " + i + " = " + number * i;
    result.appendChild(li);
  }
}
