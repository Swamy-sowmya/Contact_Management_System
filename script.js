function registerUser() {
  const username = document.getElementById("reg-username").value;
  const password = document.getElementById("reg-password").value;
  localStorage.setItem("user", JSON.stringify({ username, password }));
  alert("Registered successfully!");
  window.location.href = "login.html";
}

function loginUser() {
  const username = document.getElementById("log-username").value;
  const password = document.getElementById("log-password").value;
  const user = JSON.parse(localStorage.getItem("user"));
  if (user && user.username === username && user.password === password) {
    alert("Login successful!");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid credentials");
  }
}

function addContact() {
  const contact = {
    id: Date.now(),
    firstname: document.getElementById("contact-firstname").value,
    lastname: document.getElementById("contact-lastname").value,
    phone: document.getElementById("contact-phone").value,
    email: document.getElementById("contact-email").value,
    cid : document.getElementById("contact-cid").value,
    branch: document.getElementById("contact-branch").value,
    address: document.getElementById("contact-address").value,
    street: document.getElementById("contact-street").value,
    category: document.getElementById("contact-category").value,
  };
  const contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  contacts.push(contact);
  localStorage.setItem("contacts", JSON.stringify(contacts));
  alert("Contact added!");
  window.location.href = "dashboard.html";
}

function loadContacts() {
  const container = document.getElementById("contact-list");
  const contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  container.innerHTML = contacts.map(c => `
    <div style="margin-bottom: 15px;">
      <strong>${c.name}</strong> (${c.category})<br>
      Phone: ${c.phone}, Email: ${c.email}<br>
      Branch: ${c.branch}, Address: ${c.address}<br>
      <button onclick="editContact(${c.id})">Edit</button>
    </div>
  `).join('');
}

function loadContactToUpdate() {
  const id = localStorage.getItem("editId");
  const contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  const contact = contacts.find(c => c.id == id);
  if (contact) {
    document.getElementById("contact-firstname").value = contact.firstname;
    document.getElementById("contact-lastname").value = contact.lastname;
    document.getElementById("contact-phone").value = contact.phone;
    document.getElementById("contact-email").value = contact.email;
    document.getElementById("contact-branch").value = contact.branch;
    document.getElementById("contact-cid").value = contact.cid; 
    document.getElementById("contact-address").value = contact.address;
    document.getElementById("contact-street").value = contact.street;
    document.getElementById("contact-category").value = contact.category;
  }
}

function updateContact() {
  const id = localStorage.getItem("editId");
  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];
  contacts = contacts.map(c =>
    c.id == id
      ? {
          ...c,
          firstname: document.getElementById("contact-firstname").value,
          lastname: document.getElementById("contact-lastname").value,
          phone: document.getElementById("contact-phone").value,
          email: document.getElementById("contact-email").value,
          branch: document.getElementById("contact-branch").value,
          cid: document.getElementById("contact-cid").value,
          address: document.getElementById("contact-address").value,
          street: document.getElementById("contact-street").value,
          category: document.getElementById("contact-category").value,
        }
      : c
  );
  localStorage.setItem("contacts", JSON.stringify(contacts));
  alert("Contact updated!");
  localStorage.removeItem("editId");
  window.location.href = "dashboard.html";
}

function editContact(id) {
  localStorage.setItem("editId", id);
  window.location.href = "update-contact.html";
}