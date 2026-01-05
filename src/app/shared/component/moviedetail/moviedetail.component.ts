import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TmdbService } from '../../service/tmdb.service';

import { CommonModule, NgFor, NgIf } from '@angular/common';
import { SafePipe } from '../../pipe/safe.pipe';


@Component({
  selector: 'app-moviedetail',
  standalone: true,
  imports: [NgIf,NgFor,CommonModule,SafePipe],
  templateUrl: './moviedetail.component.html',
  styleUrl: './moviedetail.component.scss'
})
export class MoviedetailComponent implements OnInit {
  
  MovieId !: string ;

   movieDetails: any;
  movieCredits: any;
  movieVideos: any;

  private _rout = inject(ActivatedRoute)
  private _moviedetailService  = inject(TmdbService)
  constructor(){}

  ngOnInit(): void {
    this.MovieId = this._rout.snapshot.paramMap.get('id')!
    this.gethMovieDetails()
    
  }

 
  gethMovieDetails(){
    this._moviedetailService.fetchMovieAllDetails(this.MovieId)
    .subscribe({
      next : ([details,credits,videos])=>{
        this.movieDetails = details;
        this.movieCredits = credits;
        this.movieVideos = videos.results
      
        
        

      },error : err =>{
        console.log(err);
        
        
      }
    })

  }

  getTrailer() {
  return this.movieVideos?.find(
    (v: any) => v.site === 'YouTube' && v.type === 'Trailer'
  );
}

  

}
