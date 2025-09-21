import React, { use, useState } from 'react';
import Country from '../country/Country';
// import CountriesCss from './Countries.css';
import './Countries.css';

const Countries = ({countriesPromise}) => {
    const countriesData=use(countriesPromise)
    const countries=countriesData.countries
    // console.log(countries);
    const [visitedCountries,setVisitedCountries]=useState([]);
    const [visitedFlags,setVisitedFlags]=useState([])

    const handleVisitedFlags=(flag)=>{
        // console.log('visited Flags clicked',flag);
        const  newVisitedFlags=[...visitedFlags,flag];
        setVisitedFlags(newVisitedFlags)
    }

    const handleVisitedCountries=(country)=>{
        // console.log('visited Countries Clicked',country);
        const newVisitedCountries=[...visitedCountries,country];
        setVisitedCountries(newVisitedCountries)
    }
    return (
        <>
        <h1 className="text-center mb-3">In the Countries {countries.length}</h1>
        <h3>Total Visited Countries: {visitedCountries.length}</h3>
        <h3>Visited Flags: {visitedFlags.length}</h3>
        <ol>
            {
                visitedCountries.map(country=><li
                key={country.cca3.cca3}>
                    {country.name.common}
                </li>)
            }
        </ol>
        
            <div className='visited-flag flex gap-3 p-3'>
            {
                visitedFlags.map((flag,index)=><img key={index} src={flag}></img>)
            }
        </div>
        
        <div className='grid-box'>
            
            {
                countries.map(country=><Country key={country.cca3.cca3} 
                country={country} handleVisitedCountries={handleVisitedCountries}
                handleVisitedFlags={handleVisitedFlags}
                ></Country>
                )
            }
        </div>
        </>
    );
};

export default Countries;