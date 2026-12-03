// pull vars from html
const list = document.getElementById("list");
const newRow = document.getElementById("new-row");
const uGPA = document.getElementById("unweighted-gpa");
const wGPA = document.getElementById("weighted-gpa");
const totCredit = document.getElementById("tot-credit");

// add rows
newRow.addEventListener("click", () =>
{
    const rowTemp = list.querySelector(".details");
    const cloneRow = rowTemp.cloneNode(true);
    cloneRow.querySelector(".name").value = "";
    cloneRow.querySelector(".grade").value = "";
    cloneRow.querySelector(".credits").value = "";
    cloneRow.querySelector(".scale").value = "";
    list.appendChild(cloneRow);
} );

// delete rows
list.addEventListener("click", (e) =>
{
    if (e.target.classList.contains("del-row"))
    {
        if (list.querySelectorAll(".details").length > 1)
        {
            e.target.closest(".details").remove();
        }
    }
} );

// grade -> GPA conversions
const gradeToPoint = 
{
    "A+": 4.0,
    "A": 4.0,
    "A-": 3.7,
    "B+": 3.3,
    "B": 3.0,
    "B-": 2.7,
    "C+": 2.3,
    "C": 2.0,
    "C-": 1.7,
    "D+": 1.3,
    "D": 1.0,
    "D-": 0.7,
    "F": 0.0
};

function calcGPA()
{
    let totCred = 0;
    let uPoint = 0;
    let wPoint = 0;

    list.querySelectorAll(".details").forEach((row) =>
    {
        // get user's number inputs
        const grade = row.querySelector(".grade").value;
        const credits = parseFloat(row.querySelector(".credits").value);
        const scale = parseFloat(row.querySelector(".scale").value);

        // error checks:
        // blank row, ignore
        if (!grade && isNaN(credits) && isNaN(scale))
            {
                return row.style.border = "";
            }
        // partial row, visual, ignore
        if (!grade || isNaN(credits) || credits < 0 || isNaN(scale))
            {
                return row.style.border = "2px solid red";
            }
        // complete row, calculate
        row.style.border = "";
    } );
}