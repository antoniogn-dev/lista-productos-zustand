import CardsContainer from "./components/Cards-Container"
import Cart from "./components/Cart"
import CartConfirmation from "./components/Cart-Confirmation"

const App = () => {
  return (
    <main className="flex justify-center">
      <section className="my-6">
        <h1 className="text-[2.5rem] font-bold mb-7.5">Deserts</h1>
        <div className="desktop:flex desktop:gap-8 desktop:items-start">
          <CardsContainer />
          <Cart />
        </div>
      </section>

      <CartConfirmation/>

    </main>
  )
}

export default App