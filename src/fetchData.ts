export default async function fetchData<T>(url:string):Promise<T | null>{
    try{
        const response = await fetch(url);

        if(!response.ok){
            throw Error(`Erro: ${response.status}`);
        }

        return await response.json();
    }catch(error){

        if(error instanceof Error){
            console.log(`fechData: ${error.message}`);
        }

        return null;
    }
}