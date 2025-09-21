import { Suspense } from 'react'
import './App.css'
import Countries from './component/countries/Countries'


  const countriesPromise=fetch('https://openapi.programming-hero.com/api/all')
  .then(res=>res.json())


function App() {
  // const countriesPromise=countriesFetch()
  // console.log(countriesPromise);
  
  return (
    <>
      
      
      <div>
        <Suspense fallback={<h4>Loading...</h4>}>
          <Countries countriesPromise={countriesPromise}></Countries>
        </Suspense>
      </div>
      
    </>
  )
}

export default App
