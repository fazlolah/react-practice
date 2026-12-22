import { useState, useRef } from 'react'

import razerGl from './assets/razer-gl.jpg'
import razerHeadset from './assets/razer-headset.png'
import amdCpu from './assets/amd-cpu.jpg'

import ProductCard from './components/product'
import Title from './components/title'
import UserList from "./components/userList";


function App() {
	const [cartTotal, setCartTotal] = useState(0)
	const inputRef = useRef(null);

	function handleAddtoCart(id) {
		console.log(id)
		setCartTotal((t) => t + products[id].price)
		alert(products[id].name + " was added to cart.")
	}

	const handleClick = () => {
		console.log(inputRef.current.value);
	};

	const products = [
		{ id: 0, name: "Razer Blade 18", category: "Gaming Laptop", image: razerGl, price: 2000.0 },
		{ id: 1, name: "Razer BlackShark V3 Pro", category: "Headset", image: razerHeadset, price: 199.99 },
		{ id: 2, name: "AMD Ryzen 7 9800X3D", category: "CPU", image: amdCpu, price: 399.99 }
	]

	const users = [
		{ id: 1, name: "Ali", age: 22, city: "Mashhad" },
		{ id: 2, name: "Sara", age: 25, city: "Tehran" },
		{ id: 3, name: "Arvand", age: 23, city: "Mashhad" },
	];

	return (
		<>
			<section className="text-2xl my-8 mx-8 px-4 py-8 justify-center text-amber-50 border-b-2 border-b-olive-400">
				<div className='flex gap-10'>
					<Title primary="Product List" secondary="This is the list of our products."></Title>
					<p>Cart Total: ${cartTotal.toFixed(2)}</p>
				</div>

				<div className="flex sm:flex-row justify-center gap-2 flex-col">
					{products?.map((p) => {
						return <ProductCard key={p.id} {...p} onClick={handleAddtoCart}></ProductCard>
					})}
				</div>

			</section >

			<section className="my-8 mx-8 px-4 py-8 justify-center text-amber-50 border-b-2 border-b-olive-400">
				<Title primary="Input to Console" secondary="Input will be sent to console."></Title>
				<div className="p-5 flex gap-2 text-xl">
					<input
						ref={inputRef}
						type="text"
						className="border p-2 rounded"
						placeholder="Enter text"
					/>

					<button onClick={handleClick} className="border text-sm border-gray-600 p-2 hover:border-white active:bg-amber-50 active:text-black hover:animate-pulse cursor-pointer"
					>Send</button>
				</div>
			</section>


			<section className="my-8 mx-8 px-4 py-8 justify-center text-amber-50 border-b-2 border-b-olive-400">
				<Title primary="User List" secondary="This is the list of our users."></Title>

				<div className="p-5">
					<UserList users={users}></UserList>
				</div>
			</section>

		</>
	)
}

export default App
