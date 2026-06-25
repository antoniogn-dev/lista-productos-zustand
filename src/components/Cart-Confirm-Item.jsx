
const CartConfirmItem = ({image, name, quantity, price}) => {
    return (
        <div className="border border-transparent border-b-Rose-300 text-sm py-4">

            <div className="flex justify-between items-center px-4">

                <div className="flex gap-4 items-center">
                    <img className="size-12" src={image.thumbnail} alt={name} />

                    <div>
                        <h3 className="font-bold py-2">{name}</h3>
                        <div className="flex gap-2">
                            <p className="text-Red font-semibold">{quantity}x</p>
                            <p className="text-Rose-500">@ ${price.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <p className="font-bold text-Rose-900">${(quantity * price).toFixed(2)}</p>

            </div>
        </div>
    )
}

export default CartConfirmItem