const productDetail = document.querySelector('#productDetail')

const params = new URLSearchParams(window.location.search)

const productId = params.get('id')

async function fetchProduct(id) {
	try {
		const res = await fetch ('https://fakestoreapi.com/products/${id}')
		const product = await res.json()
		renderProduct(product)
	} catch (error) {
		console.error('Не удалось загрузить продукт', error)

		productDetail.innerHTML = <h1 class='text-[55px] text-red-500 mt-[100px]'>Не удалось загрузить продукт</h1>
	}
}
function renderProduct(product) {
	productDetail.innerHTML = `
	 <div class='flex items-center justify-between mt-[100px] h-[500px] rounded-[24px] bg-[black]'>
	 <img src=${product.image} class='w-[300px]'>
	 <div class'ml-[100px] '>
	 <h1 class='text-[white] text-[30px] mt-[10px] font-medium ml-[300px]'>Shop.OP</h1>
	<h1 class='text-[white] text-[40px] mt-[10px] font-medium'>${product.title}</h1>
	<p class='text-[white] text-[30px] mt-[10px] font-medium'>${product.price}</p>
	<p class='text-[white] text-[20px] mt-[10px] font-medium'>${product.description}</p>
  <p class='text-[white] text-[10px] mt-[10px] font-medium'>${product.category}</p>
	<button class='text-[black] bg-[white] w-[200px] h-[40px] ml-[270px] rounded-[12px] mt-[10px]'>Добавить в корзину</button>
   </div>
	 </div>
	`
}

if (productId) 

fetchProduct(productId)