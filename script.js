// pull vars from html
const list = document.getElementById("list");
const newRow = document.getElementById("new-row");
const wGPA = document.getElementById("weighted-gpa");
const totCredit = document.getElementById("tot-credit");
const uGPA = document.getElementById("unweighted-gpa");

// add rows
newRow.addEventListener("click", () => {
    const rowTemp = list.querySelector(".details");
    const cloneRow = rowTemp.cloneNode(true);
    cloneRow.querySelector(".name").value = "";
    cloneRow.querySelector(".grade").value = "";
    cloneRow.querySelector(".credits").value = "";
    cloneRow.querySelector(".scale").value = "";
    list.appendChild(cloneRow);
});

// delete rows
list.addEventListener("click", (e) => {
if (e.target.classList.contains("del-row")) {
    if (list.querySelectorAll(".details").length > 1) {
        e.target.closest(".details").remove();
    }
}
});