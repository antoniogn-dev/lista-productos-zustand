import CartButtom from "./Cart-Buttom"
import CartItem from "./Cart-Item"
import CartTotal from "./Cart-Total"
import { useCartStore } from "../store/cart.store"

const Cart = () => {

    const {toggleClose, cart} = useCartStore()

    return (
        <div className="bg-Rose-50 p-6 rounded-xl">
            <h2 className="text-Red font-bold text-xl mb-6">Your Cart ({cart.length})</h2>
            
            {
                cart.map(item => (
                    <CartItem key={item.name} {...item}/>
                ))
            }

            <CartTotal/>

            <div className="bg-Rose-100 rounded-lg flex justify-center gap-1 p-4 mb-6">
                <img src="/assets/images/icon-carbon-neutral.svg" alt="carbon-neutral" />
                <p className="text-sm">This is a <span className="font-bold">carbon neutral</span> delivery</p>
            </div>

            <CartButtom onClick={toggleClose} text="Confirm Order"/>
            
        </div>
    )
}

export default Cart