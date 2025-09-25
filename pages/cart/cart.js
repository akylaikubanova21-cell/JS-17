const cartContainer = document.querySelector ("#cartContainer")

function loadCart (){
	const cart = JSON.parse(localStorage.getItem('cart')) || 
	[]

   cartContainer.innerHTML = ''

	 cart.forEach (item => {
		
	 })
}