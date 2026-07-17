var table = document.getElementById("beerTable");
var noResult = document.getElementById("noResult");
function toggleForm() {
  var form = document.getElementById("addForm");
  if (form.style.display === "block") {
    form.style.display = "none";
  } else {
    form.style.display = "block";
  }
}
function addBeer() {
  var tapNo = document.getElementById("tapNo").value;
  var beerName = document.getElementById("beerName").value;
  var beerStyle = document.getElementById("beerStyle").value;
  var abv = document.getElementById("abv").value;
  var price = document.getElementById("price").value;
  var status = document.getElementById("status").value;

  if (tapNo == "" || beerName == "" || beerStyle == "" || abv == "" || price == "") {
    alert("please fill all the fields first");
    return;
  }
  var statusClass = status.toLowerCase();

  var newRow = table.insertRow();

  newRow.insertCell(0).innerHTML = tapNo;
  newRow.insertCell(1).innerHTML = beerName;
  newRow.insertCell(2).innerHTML = beerStyle;
  newRow.insertCell(3).innerHTML = abv + "%";
  newRow.insertCell(4).innerHTML = "&#8377;" + price;

  var statusCell = newRow.insertCell(5);
  statusCell.innerHTML = status;
  statusCell.className = statusClass;

  var deleteCell = newRow.insertCell(6);
  deleteCell.innerHTML = "<button onclick='deleteRow(this)'>x</button>";

  document.getElementById("tapNo").value = "";
  document.getElementById("beerName").value = "";
  document.getElementById("beerStyle").value = "";
  document.getElementById("abv").value = "";
  document.getElementById("price").value = "";
  toggleForm();
}
function deleteRow(btn) {
  var row = btn.parentNode.parentNode;
  table.deleteRow(row.rowIndex);
}

function searchBeer() {
  var query = document.getElementById("searchBox").value;
  query = query.toLowerCase();

  var rows = table.getElementsByTagName("tr");
  var matchCount = 0;

  for (var i = 1; i < rows.length; i++) {
    var name = rows[i].cells[1].innerHTML.toLowerCase();
    var style = rows[i].cells[2].innerHTML.toLowerCase();

    if (name.indexOf(query) !== -1 || style.indexOf(query) !== -1) {
      rows[i].style.display = "";
      matchCount++;
    } else {
      rows[i].style.display = "none";
    }
  }
  if (matchCount === 0) {
    noResult.style.display = "block";
  } else {
    noResult.style.display = "none";
  }
}