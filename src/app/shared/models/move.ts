

export interface ApiConfig {
    baseUrl: string
    apikey: string
    deFaultLanguage: string
}


export interface Imove{
    id : number,
    title : string,
    release_date : string,
    vote_avrage : number,
    poster_path : string

}

export interface Apiresponse<T>{
   page : number,
   results : T[] ,
   total_pages : number,
   total_results : number


   
}