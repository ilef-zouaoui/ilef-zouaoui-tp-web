// RECUPERATION DES ELEMENTS HTML

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const error = document.getElementById("error");
const empty = document.getElementById("empty");

const filters = document.querySelectorAll(".filter");

let currentFilter = "all";

let tasks = JSON.parse(
    localStorage.getItem("tasks")
) || [];


// DATE DU JOUR

document.getElementById("today").textContent =
    new Date().toLocaleDateString("fr-FR", {
        weekday: "long",
        day: "numeric",
        month: "long",
        year: "numeric"
    });


// SAUVEGARDE LOCALSTORAGE

function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


// AFFICHAGE DES TACHES

function displayTasks() {

    list.innerHTML = "";

    let filteredTasks = tasks.filter(function(task) {

        if (currentFilter === "active") {
            return !task.done;
        }

        if (currentFilter === "done") {
            return task.done;
        }

        return true;
    });

    filteredTasks.forEach(function(task) {

        const li = document.createElement("li");

        li.className = "task";

        if (task.done) {
            li.classList.add("done");
        }

        // CHECKBOX

        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.checked = task.done;
        checkbox.setAttribute("aria-label", "Terminer la tâche");

        checkbox.addEventListener("change", function() {

            task.done = checkbox.checked;

            saveTasks();
            displayTasks();

        });

        // TEXTE DE LA TACHE

        const span = document.createElement("span");

        span.className = "task-text";
        span.textContent = task.text;

        // BOUTONS

        const actions = document.createElement("div");
        actions.className = "actions";

        // MODIFIER

        const editBtn = document.createElement("button");

        editBtn.className = "edit-btn";
        editBtn.textContent = "✏️";
        editBtn.title = "Modifier";

        editBtn.addEventListener("click", function() {

            const newText = prompt(
                "Modifier votre tâche :",
                task.text
            );

            if (newText !== null && newText.trim() !== "") {

                task.text = newText.trim();

                saveTasks();
                displayTasks();

            }

        });

        // SUPPRIMER

        const deleteBtn = document.createElement("button");

        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "🗑️";
        deleteBtn.title = "Supprimer";

        deleteBtn.addEventListener("click", function() {

            tasks = tasks.filter(function(t) {
                return t.id !== task.id;
            });

            saveTasks();
            displayTasks();

        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(checkbox);
        li.appendChild(span);
        li.appendChild(actions);

        list.appendChild(li);

    });

    empty.hidden = filteredTasks.length > 0;

    updateCounters();

}


// AJOUTER UNE TACHE

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const text = input.value.trim();

    if (text === "") {

        error.textContent = "Veuillez saisir une tâche.";
        return;

    }

    error.textContent = "";

    const newTask = {
        id: Date.now(),
        text: text,
        done: false
    };

    tasks.push(newTask);

    saveTasks();

    currentFilter = "all";

    filters.forEach(function(btn) {
        btn.classList.remove("active");
    });

    document.querySelector('[data-filter="all"]')
        .classList.add("active");

    displayTasks();

    input.value = "";
    input.focus();

});


// COMPTER LES TACHES

// COMPTER LES TACHES

function updateCounters() {

    const total = tasks.length;

    const done = tasks.filter(function(task) {
        return task.done;
    }).length;

    const remaining = total - done;

    document.getElementById("total").textContent = total;

    document.getElementById("completed").textContent = done;

    document.getElementById("remaining").textContent = remaining;

    document.getElementById("count").textContent = remaining;

    // BARRE DE PROGRESSION

    const percentage = total === 0
        ? 0
        : Math.round((done / total) * 100);

    document.getElementById("progress-bar").style.width =
        percentage + "%";

    document.getElementById("progress-text").textContent =
        percentage + "% terminé";
}


// FILTRER LES TACHES

filters.forEach(function(button) {

    button.addEventListener("click", function() {

        filters.forEach(function(btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        currentFilter = button.dataset.filter;

        displayTasks();

    });

});


// PREMIER AFFICHAGE

displayTasks();