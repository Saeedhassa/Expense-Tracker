import Header from './components/Header'
import Balance from './components/Balance'
import IncomeExpence from './components/IncomeExpence'
import   Transaction from './components/Transaction'
import AddTransaction from './components/AddTransaction'
function App() {
 
  return (
    <>
      <Header />

      <div className="container">
       <Balance />
            <IncomeExpence />
      </div>
  
       <Transaction />
       <AddTransaction />
    </>
  )
}

export default App
