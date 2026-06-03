function screenApplicant() {
 // Prompt user for input
 let age = prompt("Enter the applicant's age:");
 let exp = prompt("Enter years of experience:");
 // Convert to numbers
 age = Number(age);
 exp = Number(exp);
 let resultDiv = document.getElementById("result");
 // Basic validation
 if (isNaN(age) || isNaN(exp) || age <= 0 || exp < 0) {
    resultDiv.innerHTML = "Invalid input. Please enter numeric values.";
    resultDiv.style.color = "red";
    return;
 }
 // Fetch selection criteria from XML
 fetch("jobCriteria.xml")
 .then(response => response.text())
 .then(data => {
 let parser = new DOMParser();
 let xml = parser.parseFromString(data, "text/xml");
 let minAge = Number(xml.getElementsByTagName("minimumAge")[0].textContent);
 let minExp = Number(xml.getElementsByTagName("minimumExperience")[0].textContent);
 // Job selection logic
 if (age >= minAge && exp >= minExp) {
    resultDiv.innerHTML =
    `Age: ${age}<br>Experience: ${exp} years<br><br><strong>Applicant Status: Selected </strong>`;
    resultDiv.style.color = "green";
 } else {
    resultDiv.innerHTML =
    `Age: ${age}<br>Experience: ${exp} years<br><br><strong>Applicant Status: Not Selected </strong>`;
    resultDiv.style.color = "red";
 }
 });
}
