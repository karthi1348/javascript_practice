let username;
username = String(username);
document.getElementById("submit").onclick = function(){
    username = document.getElementById("username").value;
    document.getElementById("title").textContent = `hello ${username}`;
};