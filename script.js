document.addEventListener("DOMContentLoaded", () => {
    const todoInput = document.getElementById("todoinput");
    const addBtn = document.getElementById("addBtn");
    const searchInput = document.getElementById("searchInput");
    const searchBtn = document.getElementById("searchBtn");
    const todoContainer = document.getElementById("todocontainer");

    // Load wishes
    let wishes = JSON.parse(localStorage.getItem("wishlist")) || [];

    function save() {
        localStorage.setItem("wishlist", JSON.stringify(wishes));
    }

    function render(list) {
        todoContainer.innerHTML = "";
        if (!list.length) {
            todoContainer.innerHTML = `<p class="empty">No wishes found</p>`;
            return;
        }

        list.forEach((w, index) => { // Add index for deletion
            let div = document.createElement("div");
            div.className = "item";
            div.innerHTML = `
                <div class="left">
                    <h3>${w.text}</h3>
                </div>
                <div class="right">
                    <button class="deleteBtn">Delete</button>
                </div>
            `;
            div.querySelector(".deleteBtn").addEventListener("click", () => {
                wishes.splice(index, 1); // Delete by index
                save();
                render(wishes);
            });
            todoContainer.appendChild(div);
        });
    }

    addBtn.addEventListener("click", () => {
        const text = todoInput.value.trim();
        if (!text) return;
        wishes.push({ text });
        save();
        render(wishes);
        todoInput.value = "";
    });

    searchBtn.addEventListener("click", () => {
        const q = searchInput.value.toLowerCase();
        const filtered = wishes.filter((w) => w.text.toLowerCase().includes(q));
        render(filtered);
    });

    searchInput.addEventListener("keyup", (e) => {
        if (e.key === "Enter") searchBtn.click();
    });

    render(wishes);
});

