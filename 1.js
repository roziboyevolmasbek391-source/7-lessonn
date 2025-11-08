const box = document.querySelector(".box");
const form = document.querySelector(".form")
const inputs = document.querySelectorAll(".inputs")
const addbtn = document.getElementById("addbtn")
const url = "http://localhost:3600/tasks";


const render = (data) => {
    box.innerHTML = data
        .map((item) => {
            return ` <div class="card">
        <h1>"${item.title}"</h1>
        <p>"${item.description}"</p>
        <button id="${item.id}" class="delete_item">Delete</button>
        <button id="${item.id}" class="edit_item">Edit</button>
        </div>`
        })
        .join("");
};


const getData = () => {
    fetch(url)
        .then((res) => res.json())
        .then((data) => {
            render(data);
        })
        .catch((err) => console.error("Xatolik:", err));
};


getData();

box.addEventListener("click", (e) => {
    const el = e.target
    if (el.className === "delete_item") {
        fetch(`${url}/${el.id}`, {
            method: "DELETE",
        })
            .then((res) => res.json())
            .then(() => {
                getData();
            });
    }
    if (el.className === "edit_item") {
        const title = prompt("Title")
        const description = prompt("Description")

        fetch(`${url}/${el.id}`, {
            method: "PATCH",
            headers: {
                "Content-Type": "application/json",
            },
            body: JSON.stringify({ title: title, description: description })
        })
            .then((res) => res.json())
            .then(() => {
                getData();
            })

    }
})



//-------------------------------------------//
form.addEventListener("submit", (e) => {
    e.preventDefault()
    let obj = {}
    for (let i of inputs) {
        obj[i.name] = i.value;
        i.value = "";
    }
    fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(obj),
    })
        .then((res) => res.json())
        .then(() => {
            getData();
        });
})
// -----------------------------------------//
