function ProductCard({ id, name, category, image, price, onClick }) {
    return (
        <div className="w-full sm:w-1/4 border border-gray-700 rounded-t-lg text-center items-center p-6 hover:border-gray-600 overflow-clip">
            <div className="w-full border-gray-700 border-b flex justify-center">
                <img className="w-32 h-32 mb-4" src={image} alt={name} />
            </div>
            <div>
                <h1 className="text-white mb-2 text-xl font-semibold">{name}</h1>
                <p className="text-gray-500 text-xs mb-4">{category}</p>
                <p className="text-lg mb-4 font-light">${price}</p>
            </div>
            <button className="border text-sm border-gray-600 p-2 hover:border-white active:bg-amber-50 active:text-black hover:animate-pulse cursor-pointer" onClick={() => {
                onClick(id)
            }}>Add to Cart</button>
        </div>
    );
};


export default ProductCard;