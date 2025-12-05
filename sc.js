let submitExample = document.querySelector("#submitExample");
let exampleprojectname = document.querySelector("#exampleprojectname");
let startDate = document.querySelector("#startDate");
let endDate = document.querySelector("#endDate");
let description = document.querySelector("#description");
let nodejs = document.querySelector("#nodejs");
let nextjs = document.querySelector("#nextJs");
let reactJs = document.querySelector("#reactJs");
let typeScript = document.querySelector("#typeScript");
let uploadImage = document.querySelector("#uploadImage");


submitExample.addEventListener("submit", function(){
    

    let apa_yg_kecek = '';

    if(nodejs.checked){
        apa_yg_kecek  += ' nodejs ,'
    }

    if(nextjs.checked){
        apa_yg_kecek  += ' Next JS ,'
    }

    if(reactJs.checked){
        apa_yg_kecek  += ' React JS ,'
    }
    if(typeScript.checked){
        apa_yg_kecek += 'typescript'
    }

    console.log(`Nama Project ${exampleprojectname.value}`);
    console.log(`project dibuat ${startDate.value}`)
    console.log(`project selesai ${endDate.value}`)
    console.log(` deskripsinya "${description.value}"`)
    console.log(`teknologi yang gigunakan ${apa_yg_kecek}`)
    console.log(`${uploadImage.value}`)

   

     let data = {
        nama: exampleprojectname.value,
        mulai: startDate.value,
        selesai: endDate.value,
        deskripsi: description.value,
        teknologi: apa_yg_kecek,
        gambar: uploadImage.value
    };

    localStorage.setItem("projectData", JSON.stringify(data));

    console.log("data disimpan");
  

})

  let data = JSON.parse(localStorage.getItem("projectData"));

    if(data){ document.querySelector("#hasilProject").innerHTML = `
    <div class="card" style="width: 18rem;">
        <img src="${data.gambar}" class="card-img-top" alt="">
        <div class="card-body">
            <h5 class="card-title">${data.nama}</h5>
            <p><strong>Mulai:</strong> ${data.mulai}</p>
            <p><strong>Selesai:</strong> ${data.selesai}</p>
            <p><strong>Teknologi:</strong> ${data.teknologi}</p>
            <a href="detail.html" style="color: blue; font-size: 20px;">Lihat Project</a>
        </div>
    </div>
    `;
    }

