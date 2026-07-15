const token = localStorage.getItem("token");

if (!token) {

    window.location.href = "login.html";

}

$("#wasteForm").submit(function(e){

    e.preventDefault();

    const data = {

        wasteID: Number($("#wasteID").val()),

        category: $("#category").val(),

        quantity: Number($("#quantity").val()),

        location: $("#location").val()

    };

    $.ajax({

        url: API_URL + "/waste",

        method: "POST",

        headers:{

            Authorization:"Bearer " + token

        },

        contentType:"application/json",

        data:JSON.stringify(data),

        success:function(response){

            $("#result").css("color","green");

            $("#result").html(

                "<h3>Waste Added Successfully</h3>" +

                "<br><b>Blockchain Transaction:</b><br>" +

                response.transactionHash

            );

            $("#wasteForm")[0].reset();

        },

        error:function(err){

            $("#result").css("color","red");

            $("#result").html(

                err.responseJSON.message

            );

        }

    });

});

function logout(){

    localStorage.removeItem("token");

    window.location.href="login.html";

}