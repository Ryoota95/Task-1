let index = new URLSearchParams(window.location.search).get("id");
let data = JSON.parse(localStorage.getItem("projectData"))[index];

document.querySelector("#exampleprojectname").value = data.nama;
document.querySelector("#startDate").value = data.mulai;
document.querySelector("#endDate").value = data.selesai;
document.querySelector("#description").value = data.deskripsi;
document.querySelector("#uploadImage").value = data.gambar;

document.querySelector("#nodejs").checked = data.teknologi.includes("nodejs");
document.querySelector("#nextJs").checked = data.teknologi.includes("Next JS");
document.querySelector("#reactJs").checked = data.teknologi.includes("React JS");
document.querySelector("#typeScript").checked = data.teknologi.includes("typescript");

document.querySelector("#editForm").addEventListener("submit", function(e){
    e.preventDefault();

    let tech = "";
    if(document.querySelector("#nodejs").checked) tech += "nodejs, ";
    if(document.querySelector("#nextJs").checked) tech += "Next JS, ";
    if(document.querySelector("#reactJs").checked) tech += "React JS, ";
    if(document.querySelector("#typeScript").checked) tech += "typescript";

    let updated = {
        nama: document.querySelector("#exampleprojectname").value,
        mulai: document.querySelector("#startDate").value,
        selesai: document.querySelector("#endDate").value,
        deskripsi: document.querySelector("#description").value,
        teknologi: tech,
        gambar: document.querySelector("#uploadImage").value
    };

    let list = JSON.parse(localStorage.getItem("projectData"));
    list[index] = updated;
    localStorage.setItem("projectData", JSON.stringify(list));
    window.location.href = "day6.html"; // balik ke home
});
