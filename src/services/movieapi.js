export const movieapi= async(name)=>{
     const apiKey = import.meta.env.VITE_API_KEY;
    const url = `http://www.omdbapi.com/?s=${name}&apikey=${apiKey}`
    let response =  await fetch(url)
    let data = await response.json()
    return data;
}
