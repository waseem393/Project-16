let users = JSON.parse(localStorage.getItem("dashboardUsers")) || [];

function saveUsers() {
  localStorage.setItem("dashboardUsers", JSON.stringify(users));
}

function showSection(section) {
  document.getElementById("dashboardSection").style.display =
    section === "dashboard" ? "block" : "none";
  document.getElementById("usersSection").style.display =
    section === "users" ? "block" : "none";
}

function addUser() {
  const username = document.getElementById("username").value.trim();
  const email = document.getElementById("email").value.trim();

  if (!username || !email) return alert("Fill all fields");

  users.push({ id: Date.now(), username, email });
  saveUsers();
  renderUsers();

  document.getElementById("username").value = "";
  document.getElementById("email").value = "";
}

function deleteUser(id) {
  users = users.filter(user => user.id !== id);
  saveUsers();
  renderUsers();
}

function searchUsers() {
  const query = document.getElementById("searchUser").value.toLowerCase();
  const filtered = users.filter(user =>
    user.username.toLowerCase().includes(query) ||
    user.email.toLowerCase().includes(query)
  );
  renderUsers(filtered);
}

function renderUsers(filteredUsers = users) {
  const table = document.getElementById("userTable");
  table.innerHTML = "";

  filteredUsers.forEach(user => {
    const row = `
      <tr>
        <td>${user.username}</td>
        <td>${user.email}</td>
        <td>
          <button onclick="deleteUser(${user.id})">Delete</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });

  document.getElementById("totalUsers").innerText = users.length;
}

function toggleDarkMode() {
  document.body.classList.toggle("dark");
}

window.onload = renderUsers;
