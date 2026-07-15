$(document).ready(function () {

$("#loginForm").submit(function (e) {

e.preventDefault();

const email=$("#email").val();

const password=$("#password").val();

$.ajax({

url:API_URL+"/auth/login",

method:"POST",

contentType:"application/json",

data:JSON.stringify({

email,

password

}),

success:function(response){

localStorage.setItem("token",response.token);

alert("Login Successful");

window.location.href="dashboard.html";

},

error:function(err){

$("#message").text(

err.responseJSON.message

);

}

});

});

$("#registerForm").submit(function(e){

e.preventDefault();

const name=$("#name").val();

const email=$("#regEmail").val();

const password=$("#regPassword").val();

const role=$("#role").val();

$.ajax({

url:API_URL+"/auth/register",

method:"POST",

contentType:"application/json",

data:JSON.stringify({

name,

email,

password,

role

}),

success:function(){

$("#registerMessage").css("color","green");

$("#registerMessage").text(

"Registration Successful"

);

setTimeout(()=>{

window.location.href="login.html";

},1500);

},

error:function(err){

$("#registerMessage").text(

err.responseJSON.message

);

}

});

});

});

function logout(){

localStorage.removeItem("token");

window.location.href="login.html";

}