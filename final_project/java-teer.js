const volunteerForm = document.querySelector("#volunteer-form");
const summaryBox = document.querySelector("#volunteer-summary");

if (volunteerForm && summaryBox) {
  volunteerForm.addEventListener("change", function () {
    const name = document.querySelector("#name")?.value || "Volunteer";
    const role = document.querySelector("#role")?.value || "not selected";
    const availability = document.querySelector("input[name='availability']:checked")?.value || "not selected";

    summaryBox.textContent = `${name}, you selected ${role} and are available: ${availability}.`;
  });
}