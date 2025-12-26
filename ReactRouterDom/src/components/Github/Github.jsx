import React from 'react'
import { useEffect } from 'react'
import { useLoaderData } from 'react-router-dom'
function Github() {
    const data = useLoaderData();
    // const [data,setData] = React.useState(null);
    // useEffect(()=>{
    //     fetch('https://api.github.com/users/SuyashJoshi007').then((res)=>res.json()).then((data)=>
    //         {console.log(data)
    //         setData(data);})
    // },[])
  return (
    <div className='text-center mt-20 text-3xl font-bold bgg-grey-600'>
      Github Followers: {data?.followers}
    </div>
  )
}

export default Github

export const githubInfoLoader = async () => {
    const res = await fetch('https://api.github.com/users/SuyashJoshi007')

    return res.json();
}
