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


submitExample.addEventListener("submit", function(e){
    e.preventDefault();
    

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

   

     let dataBaru = {
        nama: exampleprojectname.value,
        mulai: startDate.value,
        selesai: endDate.value,
        deskripsi: description.value,
        teknologi: apa_yg_kecek,
        gambar: uploadImage.value
    };


    let projectList = JSON.parse(localStorage.getItem("projectData")) || [];

    projectList.push(dataBaru);

    localStorage.setItem("projectData", JSON.stringify(projectList));
    
    submitExample.reset();
    renderProject();
    


    
  

})

function renderProject(){
  let data = JSON.parse(localStorage.getItem("projectData")) || [];

    document.querySelector("#hasilProject").innerHTML = `
    <div class="container text-center">
  <div class="row">
    <div class="col">
    ${data.map((item, index) => {
        return `
   
        <div class="card" style="width: 13rem;">
         <img src="${item.gambar}" class="card-img-top" alt="">
          <div class="card-body">
            <h5 class="card-title">${item.nama}</h5>
            <p><strong>Mulai:</strong> ${item.mulai}</p>
            <p><strong>Selesai:</strong> ${item.selesai}</p>
            <p><strong>Teknologi:</strong> ${item.teknologi}</p>
            <a href="detail.html?id=${index}" style="color: blue; font-size: 20px; margin-right: 20px;">Lihat Project</a>
            <a href="edit.html?id=${index}" class="btn btn-warning btn-sm mt-2">Edit</a>
            <button onclick="deleteProject(${index})" class="btn btn-danger btn-sm mt-2">Delete</button>
         
        </div>
        </div>  
       
    `;
    }).join("")}; 
    </div>
    </div>
    </div>  
    `;
}


function deleteProject(index) {
  let projectList = JSON.parse(localStorage.getItem("projectData")) || [];

  projectList.splice(index, 1);

  localStorage.setItem("projectData", JSON.stringify(projectList));

      renderProject();
}

    renderProject();