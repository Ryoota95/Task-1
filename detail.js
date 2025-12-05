let data = JSON.parse(localStorage.getItem("projectData"));

document.querySelector("#detailproject").innerHTML = `
<div class="card p-2" style="width: 100%; max-width: 600px;">
  <div class="d-flex gap-3">
    
    <img src="${data.gambar}" class="card-img-top" alt="" style="width: 200px; height:auto;">

    <div class="card-body">
        <h5 class="card-title">${data.nama}</h5>
        <p><strong>Mulai:</strong> ${data.mulai}</p>
        <p><strong>Selesai:</strong> ${data.selesai}</p>
        <p><strong>Teknologi:</strong> ${data.teknologi}</p>
        <p><strong>Deskripsi:</strong> ${data.deskripsi}</p>
    </div>

  </div>
</div>
`;
    


