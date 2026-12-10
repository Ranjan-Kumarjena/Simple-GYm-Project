// ----- Data -----
var oldMembers = 995; // 140 + 230 + 285 + 340

var plans = [
  { name: "Monthly",   price: 40 },
  { name: "Quarterly", price: 105 },
  { name: "Yearly",    price: 380 }
];

var trainers = [
  { name: "Ranjan Kumar Jena", skill: "Strength & powerlifting", price: 30 },
  { name: "Ashotosh Parida",   skill: "Yoga & mobility",         price: 22 },
  { name: "Aditya Jena",       skill: "Boxing & conditioning",   price: 28 },
  { name: "Sourava Panda",     skill: "Weight loss & HIIT",      price: 26 }
];

// Load saved members from the browser (or start empty)
var members = JSON.parse(localStorage.getItem("members")) || [];

// ----- Switch pages -----
function showPage(id) {
  var pages = document.querySelectorAll(".page");
  for (var i = 0; i < pages.length; i++) {
    pages[i].classList.remove("show");
  }
  document.getElementById(id).classList.add("show");
}

// ----- Show plans, trainers, plan dropdown -----
function loadData() {
  var plansHTML = "";
  var optionsHTML = "";
  for (var i = 0; i < plans.length; i++) {
    plansHTML += "<div class='box'><b>" + plans[i].name + "</b> - $" + plans[i].price + "</div>";
    optionsHTML += "<option value='" + i + "'>" + plans[i].name + " - $" + plans[i].price + "</option>";
  }
  document.getElementById("plans").innerHTML = plansHTML;
  document.getElementById("plan").innerHTML = optionsHTML;

  var trainerHTML = "";
  for (var j = 0; j < trainers.length; j++) {
    trainerHTML += "<div class='box'><b>" + trainers[j].name + "</b><br>" +
                   trainers[j].skill + "<br>$" + trainers[j].price + " / session</div>";
  }
  document.getElementById("trainerList").innerHTML = trainerHTML;
}

// ----- Show members and total -----
function showMembers() {
  document.getElementById("total").textContent = oldMembers + members.length;

  var list = "";
  for (var i = 0; i < members.length; i++) {
    list += "<li>" + members[i].name + " (" + members[i].plan + ")</li>";
  }
  document.getElementById("memberList").innerHTML = list || "<li>No new members yet</li>";
}

// ----- Add a member -----
function addMember() {
  var name = document.getElementById("name").value.trim();
  var planIndex = document.getElementById("plan").value;

  if (name === "") {
    document.getElementById("msg").textContent = "Please enter a name.";
    return;
  }

  members.push({ name: name, plan: plans[planIndex].name });
  localStorage.setItem("members", JSON.stringify(members));

  document.getElementById("msg").textContent = name + " joined the " + plans[planIndex].name + " plan!";
  document.getElementById("name").value = "";
  showMembers();
}

// ----- Start -----
loadData();
showMembers();
