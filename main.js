AOS.init();

const products = [];





const container =
document.getElementById("productContainer");

const pagination =
document.getElementById("pagination");

const perPage = 6;

let currentPage = 1;

function displayProducts(page){

container.innerHTML="";

let start=(page-1)*perPage;
let end=start+perPage;

let items=products.slice(start,end);

items.forEach(product=>{

container.innerHTML += `
<div class="col-md-4 mb-4" data-aos="fade-up">

<div class="card">

<img src="${product.image}" class="card-img-top">

<div class="card-body">

<h5>${product.name}</h5>

<p>$${product.price}</p>

<button class="btn btn-primary">
Savatga Qo'shish
</button>

</div>

</div>

</div>
`;

});

}

function setupPagination(){

pagination.innerHTML="";

let pages =
Math.ceil(products.length/perPage);

for(let i=1;i<=pages;i++){

pagination.innerHTML += `
<li class="page-item">

<a class="page-link"
onclick="changePage(${i})">

${i}

</a>

</li>
`;

}

}

function changePage(page){
currentPage=page;
displayProducts(page);
}

displayProducts(1);
setupPagination();





const themeBtn =
document.getElementById("themeBtn");

themeBtn.onclick = () => {
document.body.classList.toggle("dark");
};



const btn = document.getElementById("themeBtn");

btn.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        btn.innerHTML = "☀️";
    } else {
        btn.innerHTML = "🌙";
    }
});