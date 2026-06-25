import { useCartStore } from "../store/cart.store"


const CartItem = ({ name, price, quantity }) => {

  const { deleteItemFromCart } = useCartStore()

  return (
    <div className="border border-transparent border-b-Rose-300 text-sm py-4">

      <div className="flex justify-between items-center">

        <div>
          <h3 className="font-bold py-2">{name}</h3>
          <div className="flex gap-2">
            <p className="text-Red font-semibold">{quantity}x</p>
            <p className="text-Rose-500">@ ${price.toFixed(2)}</p>
            <p className="font-semibold text-Rose-500">${(quantity * price).toFixed(2)}</p>
          </div>
        </div>

        <img onClick={() => deleteItemFromCart(name)} className="size-4.5 border border-Rose-300 rounded-full p-0.5 cursor-pointer" src="/assets/images/icon-remove-item.svg" alt="remove-item" />

      </div>
    </div>
  )
}

export default CartItem