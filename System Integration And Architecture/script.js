// IDs of all form fields; each has a matching "show..." element in the record
const fieldIds = [
  "studentId",
  "fullName",
  "course",
  "yearLevel",
  "subjectName",
  "enrollmentStatus"
];

const enrollmentForm = document.getElementById("enrollmentForm");
const errorMessage = document.getElementById("errorMessage");

// Returns the value of a field without extra spaces
function getFieldValue(fieldId) {
  return document.getElementById(fieldId).value.trim();
}

// Builds the "show..." element ID, e.g. fullName -> showFullName
function getDisplayId(fieldId) {
  return "show" + fieldId.charAt(0).toUpperCase() + fieldId.slice(1);
}

// Copies the student and enrollment details into one record
function displayRecord() {
  fieldIds.forEach(function (fieldId) {
    document.getElementById(getDisplayId(fieldId)).textContent = getFieldValue(fieldId);
  });

  // Color the status: green for Enrolled, yellow for Pending
  const status = getFieldValue("enrollmentStatus");
  document.getElementById("showEnrollmentStatus").className = status.toLowerCase();

  document.getElementById("emptyMessage").hidden = true;
  document.getElementById("record").hidden = false;
}

enrollmentForm.addEventListener("submit", function (event) {
  event.preventDefault(); // stop the page from reloading

  // Validation: reject fields that are blank or contain only spaces
  const hasBlankField = fieldIds.some(function (fieldId) {
    return getFieldValue(fieldId) === "";
  });

  if (hasBlankField) {
    errorMessage.textContent = "Please fill in all fields before submitting.";
    return;
  }

  errorMessage.textContent = "";
  displayRecord();
});
