// MENU BUTTON

const menuBtn = document.getElementById("menu-btn");

const navbar = document.getElementById("navbar");

// TOGGLE MENU

menuBtn.addEventListener("click", () => {

  navbar.classList.toggle("active");

});
// ================= IMAGE SLIDER =================

const slides = document.querySelectorAll(".slide");

let currentSlide = 0;

function showSlide(){

  slides.forEach((slide) => {

    slide.classList.remove("active");

  });

  slides[currentSlide].classList.add("active");

  currentSlide++;

  if(currentSlide >= slides.length){

    currentSlide = 0;

  }

}

// AUTO SLIDE

setInterval(showSlide, 3000);
// ================= ADMISSION FORM =================

const form = document.getElementById("admission-form");

form.addEventListener("submit", async(e)=>{

  e.preventDefault();

  const name = document.getElementById("name").value;

  const email = document.getElementById("email").value;

  const course = document.getElementById("course").value;

  const response = await fetch("http://localhost:5000/admission",{

    method:"POST",

    headers:{
      "Content-Type":"application/json"
    },

    body:JSON.stringify({

      name,
      email,
      course

    })

  });

  const data = await response.json();

  alert(data.message);

});
// ================= SIGNUP =================

const signupForm = document.getElementById("signup-form");

if(signupForm){

  signupForm.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const name =
    document.getElementById("signup-name").value;

    const email =
    document.getElementById("signup-email").value;

    const password =
    document.getElementById("signup-password").value;

    const response = await fetch(

      "http://localhost:5000/signup",

      {

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          name,
          email,
          password

        })

      }

    );

    const data = await response.json();

    alert(data.message);

  });

}

// ================= LOGIN =================

const loginForm = document.getElementById("login-form");

if(loginForm){

  loginForm.addEventListener("submit", async(e)=>{

    e.preventDefault();

    const email =
    document.getElementById("login-email").value;

    const password =
    document.getElementById("login-password").value;

    const response = await fetch(

      "http://localhost:5000/login",

      {

        method:"POST",

        headers:{
          "Content-Type":"application/json"
        },

        body:JSON.stringify({

          email,
          password

        })

      }

    );

    const data = await response.json();

    if(data.success){

      // SAVE TOKEN

      localStorage.setItem(

        "token",
        data.token

      );

      alert("Login Successful");

      window.location.href = "dashboard.html";

    }

    else{

      alert(data.message);

    }

  });

}
// ================= ADMIN PANEL =================

const studentTable =
document.getElementById("student-table");

if(studentTable){

  fetchStudents();

}

async function fetchStudents(){

  const response = await fetch(

    "http://localhost:5000/students"

  );

  const students = await response.json();

  // TOTAL COUNTER

  document.getElementById(

    "total-users"

  ).innerText = students.length;

  document.getElementById(

    "total-admissions"

  ).innerText = students.length;

  // TABLE DATA

  studentTable.innerHTML = "";

  students.forEach((student)=>{

    studentTable.innerHTML += `

      <tr>

        <td>${student.name}</td>

        <td>${student.email}</td>

        <td>${student.course}</td>

        <td>

          <button
          class="delete-btn"
          onclick="deleteStudent('${student._id}')">

            Delete

          </button>

        </td>

      </tr>

    `;

  });

}

// DELETE FUNCTION

async function deleteStudent(id){

  const response = await fetch(

    `http://localhost:5000/students/${id}`,

    {

      method:"DELETE"

    }

  );

  const data = await response.json();

  alert(data.message);

  fetchStudents();

}
// ================= CHATBOT =================

const chatIcon =
document.getElementById("chat-icon");

const chatbox =
document.getElementById("chatbox");

const closeChat =
document.getElementById("close-chat");

const sendBtn =
document.getElementById("send-btn");

const chatInput =
document.getElementById("chat-input");

const chatBody =
document.getElementById("chat-body");

// OPEN CHAT

if(chatIcon){

  chatIcon.addEventListener("click", ()=>{

    chatbox.style.display = "flex";

  });

}

// CLOSE CHAT

if(closeChat){

  closeChat.addEventListener("click", ()=>{

    chatbox.style.display = "none";

  });

}

// SEND MESSAGE

if(sendBtn){

  sendBtn.addEventListener("click", sendMessage);

}

function sendMessage(){

  const message = chatInput.value.trim();

  if(message === "") return;

  // USER MESSAGE

  const userDiv =
  document.createElement("div");

  userDiv.classList.add("user-message");

  userDiv.innerText = message;

  chatBody.appendChild(userDiv);

  // AUTO REPLY

  setTimeout(()=>{

    const botDiv =
    document.createElement("div");

    botDiv.classList.add("bot-message");

    botDiv.innerText = getBotReply(message);

    chatBody.appendChild(botDiv);

    chatBody.scrollTop =
    chatBody.scrollHeight;

  },1000);

  chatInput.value = "";

}

// BOT REPLY

function getBotReply(message){

  const msg = message.toLowerCase();

  if(msg.includes("course")){

    return "We offer BCA, B.Tech, MBA and many more courses.";

  }

  else if(msg.includes("admission")){

    return "Admissions are currently open for 2026.";

  }

  else if(msg.includes("placement")){

    return "Top companies visit our campus every year.";

  }

  else if(msg.includes("fee")){

    return "Please contact admission office for fee details.";

  }

  else{

    return "Please contact university support for more details.";

  }

}
// ================= COUNTER =================

const counters =
document.querySelectorAll(".counter");

counters.forEach((counter)=>{

  counter.innerText = "0";

  const updateCounter = ()=>{

    const target =
    +counter.getAttribute("data-target");

    const current =
    +counter.innerText;

    const increment = target / 100;

    if(current < target){

      counter.innerText =

      `${Math.ceil(current + increment)}`;

      setTimeout(updateCounter,20);

    }

    else{

      counter.innerText = target;

    }

  };

  updateCounter();

});
// ================= DARK MODE =================

const themeToggle =
document.getElementById("theme-toggle");

if(themeToggle){

  themeToggle.addEventListener("click", ()=>{

    document.body.classList.toggle("dark-mode");

    // SAVE MODE

    if(document.body.classList.contains("dark-mode")){

      localStorage.setItem("theme","dark");

    }

    else{

      localStorage.setItem("theme","light");

    }

  });

}

// LOAD SAVED THEME

window.addEventListener("load", ()=>{

  const savedTheme =
  localStorage.getItem("theme");

  if(savedTheme === "dark"){

    document.body.classList.add("dark-mode");

  }

});
themeToggle.innerHTML =
document.body.classList.contains("dark-mode")

? '<i class="fa-solid fa-sun"></i>'

: '<i class="fa-solid fa-moon"></i>';