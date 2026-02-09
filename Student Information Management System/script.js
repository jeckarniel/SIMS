let students = JSON.parse(localStorage.getItem("students")) || []

const notification = document.getElementById("notification")

const btnAdd = document.getElementById("btnAdd")
const btnView = document.getElementById("btnView")
const btnSearch = document.getElementById("btnSearch")
const btnUpdate = document.getElementById("btnUpdate")
const btnDelete = document.getElementById("btnDelete")
const btnExit = document.getElementById("btnExit")

const saveStudentBtn = document.getElementById("saveStudent")
const searchStudentBtn = document.getElementById("searchStudentBtn")
const updateStudentBtn = document.getElementById("updateStudentBtn")
const deleteStudentBtn = document.getElementById("deleteStudentBtn")

function save() {
  localStorage.setItem("students", JSON.stringify(students))
}

function notify(message, type) {
  notification.textContent = message
  notification.className = "show " + type
  setTimeout(() => {
    notification.className = ""
  }, 2500)
}

function hideAll() {
  document.getElementById("addSection").classList.add("hidden")
  document.getElementById("viewSection").classList.add("hidden")
  document.getElementById("searchSection").classList.add("hidden")
  document.getElementById("updateSection").classList.add("hidden")
  document.getElementById("deleteSection").classList.add("hidden")
}

function showSection(section) {
  hideAll()

  if (section === "add") {
    document.getElementById("addSection").classList.remove("hidden")
  }

  if (section === "view") {
    document.getElementById("viewSection").classList.remove("hidden")
    displayStudents()
  }

  if (section === "search") {
    document.getElementById("searchSection").classList.remove("hidden")
  }

  if (section === "update") {
    document.getElementById("updateSection").classList.remove("hidden")
  }

  if (section === "delete") {
    document.getElementById("deleteSection").classList.remove("hidden")
  }
}

function addStudent() {
  const id = document.getElementById("id").value.trim()
  const name = document.getElementById("name").value.trim()
  const course = document.getElementById("course").value.trim()
  const year = document.getElementById("year").value.trim()
  const age = document.getElementById("age").value.trim()

  if (!id || !name || !course || !year || !age) return

  const exists = students.find(s => s.id === id)

  if (exists) {
    notify("Student ID already exists", "error")
    return
  }

  students.push({ id, name, course, year, age })
  save()

  notify("Student successfully added", "success")

  document.getElementById("id").value = ""
  document.getElementById("name").value = ""
  document.getElementById("course").value = ""
  document.getElementById("year").value = ""
  document.getElementById("age").value = ""
}

function displayStudents() {
  const body = document.getElementById("tableBody")
  body.innerHTML = ""

  students.forEach(s => {
    const row = document.createElement("tr")

    const tdId = document.createElement("td")
    const tdName = document.createElement("td")
    const tdCourse = document.createElement("td")
    const tdYear = document.createElement("td")
    const tdAge = document.createElement("td")

    tdId.textContent = s.id
    tdName.textContent = s.name
    tdCourse.textContent = s.course
    tdYear.textContent = s.year
    tdAge.textContent = s.age

    row.appendChild(tdId)
    row.appendChild(tdName)
    row.appendChild(tdCourse)
    row.appendChild(tdYear)
    row.appendChild(tdAge)

    body.appendChild(row)
  })
}

function searchStudent() {
  const query = document.getElementById("searchInput").value.toLowerCase()
  const body = document.getElementById("searchBody")
  body.innerHTML = ""

  const results = students.filter(
    s => s.id.toLowerCase().includes(query) || s.name.toLowerCase().includes(query)
  )

  if (results.length === 0) {
    notify("Student not found", "error")
    return
  }

  results.forEach(s => {
    const row = document.createElement("tr")

    const tdId = document.createElement("td")
    const tdName = document.createElement("td")
    const tdCourse = document.createElement("td")
    const tdYear = document.createElement("td")
    const tdAge = document.createElement("td")

    tdId.textContent = s.id
    tdName.textContent = s.name
    tdCourse.textContent = s.course
    tdYear.textContent = s.year
    tdAge.textContent = s.age

    row.appendChild(tdId)
    row.appendChild(tdName)
    row.appendChild(tdCourse)
    row.appendChild(tdYear)
    row.appendChild(tdAge)

    body.appendChild(row)
  })
}

function updateStudent() {
  const id = document.getElementById("updateId").value.trim()
  const course = document.getElementById("updateCourse").value.trim()
  const year = document.getElementById("updateYear").value.trim()
  const age = document.getElementById("updateAge").value.trim()

  const student = students.find(s => s.id === id)

  if (!student) {
    notify("Student not found", "error")
    return
  }

  if (course) student.course = course
  if (year) student.year = year
  if (age) student.age = age

  save()
  notify("Student successfully updated", "success")

  document.getElementById("updateId").value = ""
  document.getElementById("updateCourse").value = ""
  document.getElementById("updateYear").value = ""
  document.getElementById("updateAge").value = ""
}

function deleteStudent() {
  const id = document.getElementById("deleteId").value.trim()

  const index = students.findIndex(s => s.id === id)

  if (index === -1) {
    notify("Student not found", "error")
    return
  }

  students.splice(index, 1)
  save()

  notify("Student successfully deleted", "success")

  document.getElementById("deleteId").value = ""
  displayStudents()
}

function exitSystem() {
  document.body.innerHTML = "<h1 style='text-align:center;margin-top:60px'>System Closed</h1>"
}

btnAdd.addEventListener("click", () => showSection("add"))
btnView.addEventListener("click", () => showSection("view"))
btnSearch.addEventListener("click", () => showSection("search"))
btnUpdate.addEventListener("click", () => showSection("update"))
btnDelete.addEventListener("click", () => showSection("delete"))
btnExit.addEventListener("click", exitSystem)

saveStudentBtn.addEventListener("click", addStudent)
searchStudentBtn.addEventListener("click", searchStudent)
updateStudentBtn.addEventListener("click", updateStudent)
deleteStudentBtn.addEventListener("click", deleteStudent)
