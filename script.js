
let user = localStorage.getItem("user");

if (!user && !window.location.pathname.includes("login.html")) {
    window.location.href = "login.html";
}

let tasks = [];
if (user) {
    tasks = JSON.parse(localStorage.getItem(user + "_tasks")) || [];
}

document.addEventListener("DOMContentLoaded", function () {
    
    if (localStorage.getItem("theme") === "dark") {
        document.body.classList.add("dark");
    }

    let welcome = document.getElementById("welcome");
    if (welcome && user) {
        welcome.innerHTML = `Welcome ${user} <i class="fa-solid fa-heart"></i>`;
    }

    render();
    loadStats();
    updateThemeIcon(); 
});

function save() {
    localStorage.setItem(user + "_tasks", JSON.stringify(tasks));
}

function addTask() {
    let text = document.getElementById("taskInput")?.value;
    let date = document.getElementById("taskDate")?.value;
    let priority = document.getElementById("priority")?.value;

    if (!text || text.trim() === "") {
        alert("Please write a task first!");
        return;
    }

    tasks.push({
        text: text,
        date: date,
        priority: priority,
        done: false
    });

    save();
    render();
    
    document.getElementById("taskInput").value = "";
}

function render() {
    let list = document.getElementById("taskList");
    if (!list) return;

    list.innerHTML = "";

    tasks.forEach((t, i) => {
        let li = document.createElement("li");

        li.innerHTML = `
            <div class="task-info" onclick="toggle(${i})">
                <span class="task-text">${t.text}</span>
                ${t.date ? '<span class="task-date"><i class="fa-regular fa-calendar-days"></i> ' + t.date + '</span>' : ""}
            </div>
            <button class="delete-btn" onclick="del(${i})"><i class="fa-solid fa-trash-can"></i></button>
        `;

        if (t.done) {
            li.classList.add("completed-task");
        }

        if (t.priority === "high") {
            li.classList.add("high-priority");
        }

        list.appendChild(li);
    });

    updateProgress();
    loadStats();
}

function toggle(i) {
    tasks[i].done = !tasks[i].done;
    save();
    render();

    if (tasks[i].done) {
        showToast("Great job! Task completed! ✨");
    }
}

function del(i) {
    if(confirm("Are you sure you want to delete this task?")) {
        tasks.splice(i, 1);
        save();
        render();
    }
}

function loadStats() {
    let total = tasks.length;
    let done = tasks.filter(t => t.done).length;

    if (document.getElementById("total")) {
        document.getElementById("total").innerText = total;
        document.getElementById("done").innerText = done;
        document.getElementById("pending").innerText = total - done;
    }
    
    let progressText = document.getElementById("progress-text");
    if (progressText) {
        let percent = total ? Math.round((done / total) * 100) : 0;
        progressText.innerText = `You have completed ${percent}% of your tasks`;
    }
}

function updateProgress() {
    let total = tasks.length;
    let done = tasks.filter(t => t.done).length;
    let percent = total ? Math.round((done / total) * 100) : 0;

    let bar = document.getElementById("progressBar");
    if (bar) {
       
        bar.style.width = percent + "%"; 
    }
}

function toggleTheme() {
    document.body.classList.toggle("dark");
    localStorage.setItem(
        "theme",
        document.body.classList.contains("dark") ? "dark" : "light"
    );
    updateThemeIcon();
}

function updateThemeIcon() {
    let btns = document.querySelectorAll(".theme-toggle");
    btns.forEach(btn => {
        if (document.body.classList.contains("dark")) {
            btn.innerHTML = '<i class="fa-solid fa-sun"></i>';
        } else {
            btn.innerHTML = '<i class="fa-solid fa-moon"></i>';
        }
    });
}

function login() {
    let name = document.getElementById("username")?.value.trim();
    if (!name) {
        alert("Please enter your name!");
        return;
    }
    localStorage.setItem("user", name);
    window.location.href = "index.html";
}

function logout() {
    localStorage.removeItem("user");
    window.location.href = "login.html";
}

function showToast(msg) {
    let div = document.createElement("div");
    div.className = "toast";
    div.innerText = msg;
    document.body.appendChild(div);
    setTimeout(() => {
        div.style.opacity = "0";
        setTimeout(() => div.remove(), 500);
    }, 2000);
}