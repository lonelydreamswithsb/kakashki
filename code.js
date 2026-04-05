let sale = document.getElementById('sale')
let price = document.getElementById('price')
let name = document.getElementById('name')
let url = document.getElementById('url')
let display = document.getElementById('display')
function createcard(){
    display.innerHTML = 
    `
<div class="card">
    <div class="img-cont">
             <img src="${url.value}" alt=""></img>
    <script src="code.js"></script>
        <div class="dop">
            <p class="name">${name.value}</p>
            <p class="price">${price.value}</p>
            <p class="sale">${sale.value}</p>
        </div>
    </div>
</div>
    `
    
}
