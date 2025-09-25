const productsContainer = document.querySelector('#products')
const searchInput = document.querySelector('#searchInput')

let data = []

async function fetchProducts() {
 try {
  const res = await fetch('https://fakestoreapi.com/products')
  console.log(res);
  
   data = await res.json()
  renderProducts(data)
 } catch (error) {
  console.error('Не удалось загрузить продукты', error)
  productsContainer.innerHTML = `<h1 class='text-[55px] text-red-500 mt-[100px]'>Не удалось загрузить продукты</h1> `
 }
}

function renderProducts(products) {
 productsContainer.innerHTML = ''

if(products.length === 0) {
 productsContainer.innerHTML= `div class='flex justify-center w-full flex-col items-center mt-[100px]'>
   <h1 class='text-[60px] font-bold  text-red-500'>404</h1>
    <h1 class='text-[55px] text-red-500'>Не удалось найти товары</h1>
  <div>`
 
 
 
 "<h1 class='text-[55px] text-red-500 mt-[100px]'>Не удалось найти товары</h1>"
 return
}

 products.forEach(prod => {
  const div = document.createElement('div')

  div.className = 'w-[350px] bg-white shadow-md'

  div.innerHTML = `

  <a href="./detail.html?id=${prod.id}">
    <img src="${prod.image}" class='w-full h-[478px] odject-cover' alt=""/>
    <h3 class='text-center mt-[20px] font-medium text-[20px]'>${prod.title}</h3>
    <p class='text-center text-[#998E78]'>${prod.price}</p>
  </a>
`
  

  productsContainer.appendChild(div)
 })
}

searchInput.addEventListener('input', (e) => {
 const query = e.target.value.toLowerCase();
 const filteret = data.filter(prod => prod.title.toLowerCase().includes(query)
)
renderProducts(filteret)
})
 
fetchProducts()
