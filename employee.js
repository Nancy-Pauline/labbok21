// script.js

const parser = new DOMParser();
const serializer = new XMLSerializer();

// In-memory XML database
let employeeXML = `<employees></employees>`;


// Render all employees from XML into the table
function displayEmployees() {
  const xmlDoc = parser.parseFromString(employeeXML, "application/xml");
  const employees = xmlDoc.getElementsByTagName("employee");
  const tableBody = document.querySelector("#employeeTable tbody");

  tableBody.innerHTML = ""; // clear existing rows

  Array.from(employees).forEach((employee) => {
    const id         = employee.getElementsByTagName("id")[0].textContent;
    const name       = employee.getElementsByTagName("name")[0].textContent;
    const age        = employee.getElementsByTagName("age")[0].textContent;
    const department = employee.getElementsByTagName("department")[0].textContent;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>${id}</td>
      <td>${name}</td>
      <td>${age}</td>
      <td>${department}</td>
    `;
    tableBody.appendChild(row);
  });

}

// Add employee button handler
document.getElementById("addEmployeeBtn").addEventListener("click", () => {
  const id = prompt("Enter Employee ID:");
  if (!id || !id.trim()) {
    alert("Employee ID is required!");
    return;
  }

  // --- Prompt & Validate Name ---
  const name = prompt("Enter Employee Name:");
  if (!name || !name.trim()) {
    alert("Employee Name is required!");
    return;
  }

  // --- Prompt & Validate Age ---
  const age = prompt("Enter Employee Age:");
  if (!age || isNaN(age) || Number(age) <= 0) {
    alert("Please enter a valid age!");
    return;
  }

  // --- Prompt & Validate Department ---
  const department = prompt("Enter Employee Department:");
  if (!department || !department.trim()) {
    alert("Department is required!");
    return;
  }

  // --- Update XML Database ---
  const xmlDoc = parser.parseFromString(employeeXML, "application/xml");

  const newEmployee     = xmlDoc.createElement("employee");

  const idEl            = xmlDoc.createElement("id");
  idEl.textContent      = id.trim();
  newEmployee.appendChild(idEl);

  const nameEl          = xmlDoc.createElement("name");
  nameEl.textContent    = name.trim();
  newEmployee.appendChild(nameEl);

  const ageEl           = xmlDoc.createElement("age");
  ageEl.textContent     = age.trim();
  newEmployee.appendChild(ageEl);

  const deptEl          = xmlDoc.createElement("department");
  deptEl.textContent    = department.trim();
  newEmployee.appendChild(deptEl);

  xmlDoc.documentElement.appendChild(newEmployee);

  employeeXML = serializer.serializeToString(xmlDoc);

  displayEmployees();
});

displayEmployees();