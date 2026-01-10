import { HttpClient, HttpParams } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { ApiConfig, Apiresponse, Imove, } from '../models/move';
import { animationFrameScheduler, catchError, forkJoin, map, Observable, throwError } from 'rxjs';
import { error } from 'console';
import { environment } from '../environment/environment.prod';

@Injectable({
  providedIn: 'root'
})
export class TmdbService {

 

  private readonly apiConfig : ApiConfig = {
    baseUrl : `https://api.themoviedb.org/3`,
    apikey : environment.apikey,
    deFaultLanguage : `en-US`

  }

  constructor(private _http : HttpClient) { }
  
  getMovies(page : number) : Observable<Apiresponse<Imove>>{
    let params = new HttpParams()
    .set("api_key" ,this.apiConfig.apikey)
    .set("page",page)
    .set("language",this.apiConfig.deFaultLanguage)

  return this._http.get<Apiresponse<Imove>>(`${this.apiConfig.baseUrl}/movie/popular`,{
    params : params
  })
  }

  fetchMovieDetails(id : string) : Observable<any>{
    let Movie_URL = `${this.apiConfig.baseUrl}/movie/${id}`
    let params = new HttpParams()
    .set('api_key',this.apiConfig.apikey)
    .set('language',this.apiConfig.deFaultLanguage)
    return this._http.get(Movie_URL,{
       params : params

    })

  }

  fetchMovieCredit(id : string): Observable<any>{
    let Movie_url = `${this.apiConfig.baseUrl}/movie/${id}/credits`
    let params = new HttpParams()
    .set('api_key',this.apiConfig.apikey)
    .set('language', this.apiConfig.deFaultLanguage)
    return this._http.get(Movie_url,{
      params : params
    }).pipe(
      map((data: any)=>{
           return {
            cast : data.cast.slice(0,10),
            crew : data.crew.slice(0,10)
           }
      }),
catchError(error => {
  return throwError(() => error);
})
    )
  }

  fetchMoveVideos(id : string):Observable<any>{
    let move_URl = `${this.apiConfig.baseUrl}/movie/${id}/videos`

    let params = new HttpParams()
    .set('api_key',this.apiConfig.apikey)
    .set('language',this.apiConfig.deFaultLanguage)

    return this._http.get(move_URl,{
      params : params
    })
    .pipe(
     
catchError(error => {
  return throwError(() => error);
})
    )
     

  
    }

    fetchMovieAllDetails(movieId : string){
      return forkJoin([
        this.fetchMovieDetails(movieId),
        this.fetchMovieCredit(movieId),
        this.fetchMoveVideos(movieId)
        

      ])
    }
}
