import { useCartStore } from "../store/cart.store"

const ProductCard = ({ image, name, category, price }) => {

    const { addItemToCart, updateItemInCart, deleteItemFromCart, cart } = useCartStore()

    let quantity = 0
    const itemsCart = cart.filter(item => item.name === name)

    if (itemsCart.length > 0) {
        quantity = itemsCart[0].quantity
    }

    const addOne = () => {
        const newQuantity = quantity + 1

        if (newQuantity > 1) {
            updateItemInCart({
                image: image,
                name: name,
                price: price,
                quantity: newQuantity,
            })
        } else {
            addItemToCart({
                image: image,
                name: name,
                price: price,
                quantity: newQuantity,
            })
        }

    }

    const substracOne = () => {
        const newQuantity = quantity - 1

        if (newQuantity === 0) {
            deleteItemFromCart(name)
        } else {
            updateItemInCart({
                image: image,
                name: name,
                price: price,
                quantity: newQuantity
            })
        }
    }

    return (
        <div className="relative">
            <picture>
                <source media="(min-width: 768px)" srcSet={image.tablet} />
                <source media="(min-width: 1440px)" srcSet={image.desktop} />
                <img
                    className="rounded-lg mb-9.5"
                    src={image.mobile}
                    alt="baklava"
                />
            </picture>

            {quantity === 0 ? (
                <button className="bg-Rose-50 border-2 border-Rose-300 w-40 rounded-full flex p-3 justify-center gap-2 absolute top-47.5 cursor-pointer inset-x-0 mx-auto hover:border-Red transition-colors" onClick={addOne}>
                    <img src="/assets/images/icon-add-to-cart.svg" alt="cart" />
                    <span>Add to Cart</span>
                </button>
            ) : (
                <div className="bg-Red w-40 rounded-full flex p-3 justify-between items-center gap-2 absolute top-47.5 inset-x-0 mx-auto">
                    <img
                        className="border border-Rose-50 size-4.5 rounded-full p-1 cursor-pointer"
                        src="/assets/images/icon-decrement-quantity.svg"
                        alt="decrement"
                        onClick={substracOne}
                    />
                    <p className="text-Rose-50">{quantity}</p>
                    <img
                        className="border border-Rose-50 size-4.5 rounded-full p-1 cursor-pointer"
                        src="/assets/images/icon-increment-quantity.svg"
                        alt="increment"
                        onClick={addOne}
                    />
                </div>
            )}

            <p className="text-Rose-500 text-sm">{category}</p>
            <h2 className="font-bold">{name}</h2>
            <p className="text-Red font-semibold">${price.toFixed(2)}</p>
        </div>
    )
}

export default ProductCard