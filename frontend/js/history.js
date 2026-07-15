const token = localStorage.getItem("token");

if (!token) {

    window.location.href = "login.html";

}

let wasteList = [];

loadWaste();

function loadWaste() {

    $.ajax({

        url: API_URL + "/waste",

        method: "GET",

        headers: {

            Authorization: "Bearer " + token

        },

        success: function(data) {

            wasteList = data;

            renderTable(data);

        },

        error: function() {

            alert("Unable to load waste records");

        }

    });

}

function renderTable(data){

    $("#historyTable").html("");

    data.forEach(function(w){

        $("#historyTable").append(`

<tr>

<td>${w.wasteID}</td>

<td>${w.category}</td>

<td>${w.quantity}</td>

<td>${w.location}</td>

<td>${w.status}</td>

<td>

<a target="_blank"

href="https://sepolia.etherscan.io/tx/${w.transactionHash}">

View

</a>

</td>

<td>

<select onchange="updateStatus('${w._id}',this.value)">

<option>Select</option>

<option>Collected</option>

<option>Transported</option>

<option>Recycled</option>

<option>Disposed</option>

</select>

</td>

</tr>

`);

    });

}

$("#searchBox").on("keyup",function(){

    const value=$(this).val().toLowerCase();

    const filtered=wasteList.filter(function(w){

        return w.wasteID.toString().includes(value);

    });

    renderTable(filtered);

});

$("#statusFilter").change(function(){

    const status=$(this).val();

    if(status===""){

        renderTable(wasteList);

        return;

    }

    const filtered=wasteList.filter(function(w){

        return w.status===status;

    });

    renderTable(filtered);

});

function updateStatus(id,status){

    if(status==="Select") return;

    $.ajax({

        url:API_URL+"/waste/"+id,

        method:"PUT",

        headers:{

            Authorization:"Bearer "+token

        },

        contentType:"application/json",

        data:JSON.stringify({

            status

        }),

        success:function(res){

            alert("Status Updated");

            loadWaste();

        },

        error:function(err){

            alert(err.responseJSON.message);

        }

    });

}

function logout(){

    localStorage.removeItem("token");

    window.location.href="login.html";

}