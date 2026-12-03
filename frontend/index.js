
var users = [
    {
        "name": "John",
        "gender": "male",
        "image": "john.jpeg"
    },
    {
        "name": "John Doe",
        "gender": "Female",
        "image": "john Doe.jpeg"
    }
];

var curId = 0;

// In index.html
// <button onclick="toggleUser()"> Toggle User </button>

function toggleUser() {
    curId = (curId + 1) % users.length;

    var userImage = document.getElementById("img");
    var userName = document.getElementById("h3");
    var userGender = document.getElementById("p");

    userImage.src = users[curId].image;
    userName.innerHTML = users[curId].name;
    userGender.innerHTML = users[curId].gender;
}


function randomUser(){

    fetch("https://randomuser.me/api/")
        .then(function(res){
            return res.json();
        })
        .then(function(data){

            var userImage = document.getElementById("img");
            var userName = document.getElementById("h3");
            var userGender = document.getElementById("p");

            userImage.src = data.results[0].picture.large;
            userName.innerHTML = data.results[0].name.first + " " + data.results[0].name.last;
            userGender.innerHTML = data.results[0].gender;

        })
        .catch(function(err){
            console.log(err);
        })

}

