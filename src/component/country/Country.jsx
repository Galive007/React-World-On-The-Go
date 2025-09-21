import React, { useState } from 'react';
import App from '../../App';
const Country = ({ country,handleVisitedCountries,handleVisitedFlags }) => {  
    // console.log(country.area.area);
    // console.log(handleVisitedCountries);
    
    const [visited,setVisited]=useState(false)
    const handleVisitButton=()=>{
        // console.log('clicked');
        // first type
        // if(visited){
        //     setVisited(false)
        // }else{
        //     setVisited(true)
        // }
        // 2nd type
        // visited?setVisited(false):setVisited(true)
        // 3rd type
        setVisited(!visited);
        handleVisitedCountries(country)
    }
    return (
        <div className={`box ${visited &&'box-visited'}`}>
            <div className='img'>
                <img src={country?.flags?.flags?.png} alt={country.flags.flags.alt} />
            </div>
            <div>
                <h3>{country.name.common}</h3>
                <h5>{country.name.official}</h5>
                <h5>Population: {country.population.population} {country.population.population<300000?'Low Population':'High Population'}</h5>
                <h4>Area: {country.area.area} </h4>
                <h4>Country: {country.area.area>300000?'Big':'Small'} </h4>
                <button onClick={handleVisitButton}>
                    {visited?'Visited':'Not Visited'}
                </button>
                <button className='mt-3' onClick={()=>handleVisitedFlags(country?.flags?.flags?.png)}>Add Visited Flag</button>
            </div>
        </div>
    );
};

export default Country;