import { useEffect, useState } from "react"
import axios from 'axios'



const useApps = ()=>{

const [Apps, setApps] =useState([])
const [loading, setLoading] = useState(true)
const [error, setError] = useState(null)

useEffect(()=>{
    // setLoading(true)
    axios('../public/Data.json')
    .then(data=> setApps(data.data))
    .catch(error => setError(error))
    .finally(()=>setLoading(false))
},[])

    return {Apps, loading, error}
}

export default useApps