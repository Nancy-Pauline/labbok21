const parser = new DOMParser();
// XML database storing user credentials
const userXML = `
<users>
    <user>
        <username>admin</username>
        <password>admin123</password>
        </user>
        <user>
        <username>john_doe</username>
        <password>password123</password>
    </user>
</users>
`;
// Parse the XML string
const xmlDoc = parser.parseFromString(userXML, "application/xml");
// Login validation
document.getElementById("loginBtn").addEventListener("click", () => {
    const username = document.getElementById("username").value.trim();
    const password = document.getElementById("password").value.trim();
    const message = document.getElementById("message");
    if (!username || !password) {
        message.textContent = "Please enter both username and password.";
        message.style.color = "red";
        return;
    }
    const users = xmlDoc.getElementsByTagName("user");
    let isValid = false;
    // Validate credentials
    for (let user of users) {
        const storedUsername =
        user.getElementsByTagName("username")[0].textContent;
        const storedPassword =
        user.getElementsByTagName("password")[0].textContent;
        if (username === storedUsername && password === storedPassword) {
            isValid = true;
            break;
        }
    }
    // Display result
    if (isValid) {
        message.textContent = "Login successful!";
        message.style.color = "green";
    } else {
        message.textContent = "Invalid username or password.";
        message.style.color = "red";
    }
});