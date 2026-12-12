let students = [];

try {
  const savedStudents = localStorage.getItem("students");

  if (savedStudents !== null) {
    const parsedStudents = JSON.parse(savedStudents);

    if (Array.isArray(parsedStudents)) {
      students = parsedStudents;
    }
  } else {
    students = [
      { name: "علی رضایی", status: "" },
      { name: "محمد احمدی", status: "" },
      { name: "حسین کریمی", status: "" }
    ];
  }
} catch (error) {
  console.log("خطا در خواندن اطلاعات دانشجویان:", error);
}

console.log(students);

function saveStudents() {
  localStorage.setItem("students", JSON.stringify(students));
}
function escapeHTML(text) {
  return String(text)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

function showStudents() {
  let list = document.getElementById("studentList");
  list.innerHTML = "";

  students.forEach((student, index) => {
    list.innerHTML += `
      <div class="student">
        <strong>${escapeHTML(student.name)}</strong>
        <button onclick="setStatus(${index}, 'حاضر')">حاضر</button>
        <button onclick="setStatus(${index}, 'غایب')">غایب</button>
        
        <span class="${student.status === 'حاضر' ? 'present' : student.status === 'غایب' ? 'absent' : ''}">
  ${student.status}
</span>
        <button class="edit-btn" onclick="editStudent(${index})">ویرایش</button>
<button class="delete-btn" onclick="deleteStudent(${index})">حذف</button>
        
      </div>`
      
    ;
  });
  updateWelcomeMessage();

  updateStats();
}

function setStatus(index, status) {
  students[index].status = status;
  saveStudents();
  showStudents();
}
function deleteStudent(index) {
  students.splice(index, 1);
  saveStudents();
  showStudents();
}
function editStudent(index) {
  let newName = prompt("نام جدید دانشجو را وارد کنید:");

  if (newName === null || newName.trim() === "") {
    return;
  }

  students[index].name = newName.trim();

  saveStudents();
  showStudents();
}

function updateStats() {
  let present = students.filter(s => s.status === "حاضر").length;
  let absent = students.filter(s => s.status === "غایب").length;

  document.getElementById("total").innerText = students.length;
  document.getElementById("present").innerText = present;
  document.getElementById("absent").innerText = absent;
}

showStudents();
document.getElementById("searchInput").addEventListener("input", function() {
  let searchText = this.value.trim();

  let rows = document.querySelectorAll(".student");

  rows.forEach(function(row) {
    let name = row.querySelector("strong").innerText;

    if (name.includes(searchText)) {
      row.style.display = "";
    } else {
      row.style.display = "none";
    }
  });
});

document.getElementById("addStudentBtn").addEventListener("click", function() {
  let nameInput = document.getElementById("newStudentName");

  let studentName = nameInput.value.trim();

  if (studentName === "") {
    alert("لطفاً نام دانشجو را وارد کنید");
    return;
  }

  students.push({
    name: studentName,
    status: ""
  });

  saveStudents();
  showStudents();

  nameInput.value = "";
});
document.getElementById("resetAttendanceBtn").addEventListener("click", function() {

  students.forEach(function(student) {
    student.status = "";
  });

  saveStudents();
  showStudents();

});
function updateDateTime() {
  let now = new Date();

  document.getElementById("dateTime").innerHTML =
    now.toLocaleDateString("fa-IR") + " | " +
    now.toLocaleTimeString("fa-IR");
}

updateDateTime();

setInterval(updateDateTime, 1000);
function updateWelcomeMessage() {
  let count = students.length;

  document.getElementById("welcomeMessage").innerHTML =
    "به سیستم حضور و غیاب خوش آمدید 🌹<br>" +
    "تعداد دانشجویان ثبت‌شده: " + count;
}

updateWelcomeMessage();
// تغییر حالت روز و شب
const themeToggle = document.getElementById("themeToggle");

// بارگذاری تم ذخیره‌شده
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeToggle.textContent = "☀️ حالت روز";
}

// تغییر تم با کلیک
themeToggle.addEventListener("click", function () {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("theme", "dark");
    themeToggle.textContent = "☀️ حالت روز";
  } else {
    localStorage.setItem("theme", "light");
    themeToggle.textContent = "🌙 حالت شب";
  }
});
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
  navigator.serviceWorker.register("/attendance-management/service-worker.js")
      .then(() => console.log("برنامه آماده اجرای آفلاین است"))
      .catch(error => console.log("خطا در ثبت Service Worker:", error));
  });
}
navigator.serviceWorker.getRegistrations().then(registrations => {
  alert(
    "تعداد Service Worker های ثبت‌شده: " + registrations.length +
    "\n" +
    registrations.map(r =>
      "Scope: " + r.scope +
      "\nActive: " + (r.active ? "بله" : "خیر")
    ).join("\n\n")
  );
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker.getRegistrations().then(registrations => {
    alert(
      "تعداد ثبت‌شده: " + registrations.length +
      "\n" +
      registrations.map(r =>
        "آدرس: " + r.scope +
        "\nوضعیت فعال: " + (r.active ? "بله" : "خیر")
      ).join("\n\n")
    );
  });
}

