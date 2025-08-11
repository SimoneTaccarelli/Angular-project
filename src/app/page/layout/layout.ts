import { Component, Output , EventEmitter } from '@angular/core';
import { RouterOutlet, RouterLink, Router  } from '@angular/router';
import { inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SearchService } from '../../core/services/search.service';


@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink, FormsModule],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {


  router = inject(Router);
  searchTerm: string = '';

  constructor(private searchService: SearchService) {}

  onSearchChange(term: string) {
    this.searchService.searchTerm = term;
  }

  onLogoff(){
    this.router.navigateByUrl('/login');
  }



}
