let users = [];

function addUser() {
    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;

    if (name === "" || email === "") {
        alert("Please fill all fields");
        return;
    }

    let user = {
        name: name,
        email: email
    };

    users.push(user);
    displayUsers();

    document.getElementById("name").value = "";
    document.getElementById("email").value = "";
}

function displayUsers() {
    let list = document.getElementById("userList");
    list.innerHTML = "";

    users.forEach((user) => {
        let li = document.createElement("li");
        li.textContent = `${user.name} - ${user.email}`;
        list.appendChild(li);
    });
}
