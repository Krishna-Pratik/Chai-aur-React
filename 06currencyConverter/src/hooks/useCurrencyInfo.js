import { useEffect, useState } from 'react';

function useCurrencyInfo(currency) { 
    const [data, setData] = useState({});
    useEffect(() => { 
        fetch(`https://v6.exchangerate-api.com/v6/e2c43ab132d8b32c01194ef0/latest/${currency}`)
        .then(res => res.json())
            .then(res => setData(res.conversion_rates))
        console.log(data);
    }, [currency])
    console.log(data);
    return data;
}

export default useCurrencyInfo;