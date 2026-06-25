import ProductCard from "./Product-Card"
import { useCartStore } from "../store/cart.store"

const CardsContainer = () => {

  const {products} = useCartStore()
  
  return (
    <div className="grid grid-cols-1 gap-6 mb-6 w-81.75 md:w-172 md:grid-cols-3">
      {
        products.map(item => (
          <ProductCard key={item.name} {...item}/>
        ))
      }
    </div>
  )
}

export default CardsContainer