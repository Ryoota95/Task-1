let index = new URLSearchParams(window.location.search).get("id");

let data = JSON.parse(localStorage.getItem("projectData")) || [];
let project = data[index];

document.querySelector("#detailproject").innerHTML = `
<div class="card p-2" style="width: 100%; max-width: 600px;">
  <div class="d-flex gap-3">
    
    <img src="${project.gambar}" class="card-img-top" alt="" style="width: 200px; height:auto;">

    <div class="card-body">
        <h5 class="card-title">${project.nama}</h5>
        <p><strong>Mulai:</strong> ${project.mulai}</p>
        <p><strong>Selesai:</strong> ${project.selesai}</p>
        <p><strong>Teknologi:</strong> ${project.teknologi}</p>
        <p><strong>Deskripsi:</strong> ${project.deskripsi}</p>
    </div>

  </div>
</div>
`;
    


