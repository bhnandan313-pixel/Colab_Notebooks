const doctors = [

{
    id:1,
    name:"Dr. Sarah Johnson",
    department:"Cardiology",
    experience:15,
    hospital:true,
    home:true,
    fee:60,
    image:"images/doc1.jpg"
},

{
    id:2,
    name:"Dr. David Wilson",
    department:"Neurology",
    experience:11,
    hospital:true,
    home:false,
    fee:70,
    image:"images/doc2.jpg"
},

{
    id:3,
    name:"Dr. Emily Brown",
    department:"Dentistry",
    experience:8,
    hospital:true,
    home:true,
    fee:40,
    image:"images/doc3.jpg"
},

{
    id:4,
    name:"Dr. Michael Lee",
    department:"Pediatrics",
    experience:12,
    hospital:true,
    home:true,
    fee:50,
    image:"images/doc4.jpg"
}

];

const container = document.getElementById("doctorContainer");

function displayDoctors(list){

container.innerHTML="";

list.forEach(doc=>{

container.innerHTML += `

<div class="col-lg-4 col-md-6 mb-4">

<div class="card doctor-card h-100">

<img src="${doc.image}" class="card-img-top">

<div class="card-body">

<h4>${doc.name}</h4>

<p><strong>${doc.department}</strong></p>

<p>${doc.experience} Years Experience</p>

<p>Consultation Fee: $${doc.fee}</p>

<p>
Hospital:
${doc.hospital ? "✅ Available":"❌"}
</p>

<p>
Home Visit:
${doc.home ? "✅ Available":"❌"}
</p>

<div class="d-grid gap-2">

<a href="doctor.html?id=${doc.id}" class="btn btn-primary">

View Profile

</a>

</div>

</div>

</div>

</div>

`;

});

}

displayDoctors(doctors);

function filterDoctors(){

const dept=document.getElementById("departmentFilter").value;

const consult=document.getElementById("consultationFilter").value;

const search=document.getElementById("searchDoctor").value.toLowerCase();

const filtered=doctors.filter(doc=>{

const departmentMatch=dept==="" || doc.department===dept;

const searchMatch=doc.name.toLowerCase().includes(search);

let consultationMatch=true;

if(consult==="hospital")
consultationMatch=doc.hospital;

if(consult==="home")
consultationMatch=doc.home;

return departmentMatch && consultationMatch && searchMatch;

});

displayDoctors(filtered);

}

document.getElementById("departmentFilter")
.addEventListener("change",filterDoctors);

document.getElementById("consultationFilter")
.addEventListener("change",filterDoctors);

document.getElementById("searchDoctor")
.addEventListener("keyup",filterDoctors);