
let savedList = JSON.parse(localStorage.getItem("gym_saved")) || [];
const searchInput = document.getElementById("search-input");
const mainSection = document.querySelector("main");
const cards = document.querySelectorAll(".card");
const savedContainer = document.getElementById("saved-container");
const countSpan = document.getElementById("saved-count");
const rowTemplate = document.getElementById("saved-template");
const contactForm = document.querySelector("form");
const themeBtn = document.getElementById("theme-btn");
function updateStorage() {
    localStorage.setItem("gym_saved", JSON.stringify(savedList));
    render();
}
function render() {
    const saveButtons = document.querySelectorAll(".save-btn");
    for (let i = 0; i < saveButtons.length; i++) {
        const btnName = saveButtons[i].dataset.name;
        if (savedList.includes(btnName)) {
            saveButtons[i].classList.add("saved-done");
            saveButtons[i].textContent = "Saved";
        } else {
            saveButtons[i].classList.remove("saved-done");
            saveButtons[i].textContent = "Save Service";
        }
    }
    if (!savedContainer || !countSpan || !rowTemplate) {
        return;
    }
    countSpan.textContent = savedList.length;
    savedContainer.innerHTML = "";

    const fragment = document.createDocumentFragment();

    if (savedList.length === 0) {
        const emptyText = document.createElement("p");
        emptyText.textContent = "No saved services yet.";
        fragment.append(emptyText);
    } else {
        for (let i = 0; i < savedList.length; i++) {
            const name = savedList[i];
            const clone = rowTemplate.content.cloneNode(true);
            const itemDiv = clone.querySelector(".saved-row");
            const titleSpan = clone.querySelector(".saved-title");

            itemDiv.setAttribute("data-service", name);
            itemDiv.dataset.active = "yes";
            titleSpan.textContent = name;

            fragment.append(clone);
        }
    }
    savedContainer.append(fragment);
}
if (searchInput) {
    searchInput.addEventListener("input", function (e) {
        const text = e.target.value.toLowerCase().trim();
        let found = 0;

        for (let i = 0; i < cards.length; i++) {
            const cardText = cards[i].textContent.toLowerCase();
            if (cardText.includes(text)) {
                cards[i].style.display = "";
                found++;
            } else {
                cards[i].style.display = "none";
            }
        }
        const nextBox = searchInput.nextElementSibling;
        if (nextBox) {
            nextBox.textContent = "Showing " + found + " service(s)";
        }
    });
}
if (mainSection) {
    mainSection.addEventListener("click", function (e) {
        const saveBtn = e.target.closest(".save-btn");
        if (saveBtn) {
            const cardBox = saveBtn.parentElement;
            const titleEl = cardBox.children[0].querySelector("h3");
            const serviceName = saveBtn.dataset.name || titleEl.textContent.trim();

            if (!savedList.includes(serviceName)) {
                savedList.push(serviceName);
                updateStorage();
            }
            return;
        }
        const removeBtn = e.target.closest(".remove-btn");
        if (removeBtn) {
            const row = removeBtn.parentElement;
            const serviceName = row.getAttribute("data-service");
            savedList = savedList.filter(function (item) {
                return item !== serviceName;
            });
            row.remove();
            updateStorage();
        }
    });
}
if (localStorage.getItem("gym_theme") === "light") {
    document.body.classList.add("light-mode");
    if (themeBtn) {
        themeBtn.textContent = "Dark Mode";
        themeBtn.dataset.mode = "light";
    }
}
if (themeBtn) {
    themeBtn.addEventListener("click", function () {
        document.body.classList.toggle("light-mode");
        const isLight = document.body.classList.contains("light-mode");

        if (isLight) {
            themeBtn.textContent = "Dark Mode";
            themeBtn.dataset.mode = "light";
            localStorage.setItem("gym_theme", "light");
        } else {
            themeBtn.textContent = "Light Mode";
            themeBtn.dataset.mode = "dark";
            localStorage.setItem("gym_theme", "dark");
        }
    });
}
document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && searchInput) {
        searchInput.value = "";
        for (let i = 0; i < cards.length; i++) {
            cards[i].style.display = "";
        }
        const nextBox = searchInput.nextElementSibling;
        if (nextBox) {
            nextBox.textContent = "";
        }
    }
});
if (contactForm) {
    contactForm.addEventListener("submit", function (e) {
        e.preventDefault();

        const formData = new FormData(contactForm);
        const fullName = formData.get("name").trim();
        const email = formData.get("email").trim();
        const plan = formData.get("membership");

        let msgBox = document.getElementById("form-msg");
        if (!msgBox) {
            msgBox = document.createElement("p");
            msgBox.id = "form-msg";
            msgBox.style.marginTop = "15px";
            msgBox.style.fontWeight = "bold";
            contactForm.append(msgBox);
        }
        if (fullName.length < 3) {
            msgBox.textContent = "Please enter your full name (at least 3 letters).";
            msgBox.style.color = "#ff6b6b";
            return;
        }
        if (!email.includes("@") || !email.includes(".")) {
            msgBox.textContent = "Please enter a valid email address.";
            msgBox.style.color = "#ff6b6b";
            return;
        }
        msgBox.textContent = "Thank you " + fullName + "! Your " + plan + " request has been sent.";
        msgBox.style.color = "#51cf66";
        contactForm.reset();
    });
}
render();