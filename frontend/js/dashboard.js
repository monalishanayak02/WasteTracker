const token = localStorage.getItem("token");
const payload=JSON.parse(atob(token.split(".")[1]));

$("#username").text(payload.id);
if(!token){

window.location="login.html";

}

loadDashboard();

function loadDashboard(){

$.ajax({

url:API_URL+"/waste",

method:"GET",

headers:{

Authorization:"Bearer "+token

},

success:function(data){

$("#totalWaste").text(data.length);

let collected=0;

let recycled=0;

let transported=0;

let categories={};

data.forEach(w=>{

if(w.status==="Collected")

collected++;

if(w.status==="Recycled")

recycled++;

if(w.status==="Transported")

transported++;

categories[w.category]=(categories[w.category]||0)+1;

});

$("#collectedWaste").text(collected);

$("#recycledWaste").text(recycled);

$("#transportedWaste").text(transported);

drawStatusChart(collected,recycled,transported);

drawCategoryChart(categories);

}

});

}

function drawStatusChart(c,r,t){

new Chart(document.getElementById("statusChart"),{

type:"pie",

data:{

labels:["Collected","Recycled","Transported"],

datasets:[{

data:[c,r,t]

}]

}

});

}

function drawCategoryChart(cat){

new Chart(document.getElementById("categoryChart"),{

type:"bar",

data:{

labels:Object.keys(cat),

datasets:[{

label:"Waste",

data:Object.values(cat)

}]

}

});

}

function logout(){

localStorage.removeItem("token");

window.location="login.html";

}
function exportCSV(){

window.open(API_URL+"/waste/export");

}