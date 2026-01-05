import { Routes } from '@angular/router';
import { MovietableComponent } from './shared/component/movietable/movietable.component';
import { MoviedetailComponent } from './shared/component/moviedetail/moviedetail.component';

export const routes: Routes = [
    {path :'', component : MovietableComponent},
    {path : 'movie/:id', component : MoviedetailComponent}
];
