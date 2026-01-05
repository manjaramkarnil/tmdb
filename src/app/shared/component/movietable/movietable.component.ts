// import { Component, OnInit } from '@angular/core';
// import { TmdbService } from '../../service/tmdb.service';
// import { Imove } from '../../models/move';
// import { MatTableDataSource, MatTable, MatHeaderCell, MatCell, MatColumnDef, MatCellDef, MatRowDef, MatHeaderRowDef, MatHeaderCellDef } from '@angular/material/table'

// @Component({
//   selector: 'app-movietable',
//   imports: [MatTable, MatHeaderCell, MatCell, MatColumnDef, MatCellDef, MatRowDef, MatHeaderRowDef, MatHeaderCellDef],
//   templateUrl: './movietable.component.html',
//   styleUrl: './movietable.component.scss'
// })
// export class MovietableComponent implements OnInit {
//  displayColumns : string[] = ["poster_path","title","release_date","vote_average"];

//   dataSource  = new MatTableDataSource<Imove>()

//   toTalMovieCound !: number

//   constructor(private _moveService : TmdbService){}  

//   ngOnInit(): void {
//     this.fetchMoves()
//   }

//   fetchMoves(){
//     this._moveService.getMovies(1)
//     .subscribe({
//       next : data =>{
//         console.log(data);
//         this.dataSource.data = data.results
//         this.toTalMovieCound = data.total_results
        

//       },error : err =>{
//         console.log(err);
        
//       }
//     })
//   }

// } 

import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { MatTableModule } from '@angular/material/table';

import { TmdbService } from '../../service/tmdb.service';
import { Imove } from '../../models/move';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule} from '@angular/material/paginator'
import { Router } from '@angular/router';

@Component({
  selector: 'app-movietable',
  standalone: true,
  imports: [
    CommonModule,      // 🔥 MUST for ngIf/ngFor
    MatTableModule  ,   // 🔥 MUST for mat-table
    MatPaginatorModule
  ],
  templateUrl: './movietable.component.html',
  styleUrl: './movietable.component.scss'
})
export class MovietableComponent implements OnInit {

  displayColumns: string[] = [
    'poster_path',
    'title',
    'release_date',
    'vote_average'
  ];

  dataSource = new MatTableDataSource<Imove>();

  totalMovieCount !: number;

  curentPage : number = 1

  private _router = inject(Router)

  constructor(private movieService: TmdbService) {}

  ngOnInit(): void {
    this.fetchMovies(this.curentPage);
  }

  fetchMovies(page:number) {
    this.movieService.getMovies(page).subscribe({
      next: (data) => {
        console.log(data); // ✅ data येतो
        this.dataSource.data = data.results; // ✅ UI bind होईल
        this.totalMovieCount = data.total_results;
      },
      error: (err) => console.error(err)
    });
  }

  onPageChange(eve:any){
    this.fetchMovies(eve.pageIndex+1)
  }

 navigateTomovie(row : any){
    console.log(row);
    this._router.navigate(['movie',row.id])
    
        
  }
}
