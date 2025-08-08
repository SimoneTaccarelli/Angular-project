import { Component } from '@angular/core';
import { RouterOutlet, RouterLink, Router  } from '@angular/router';
import { inject } from '@angular/core';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, RouterLink],
  templateUrl: './layout.html',
  styleUrl: './layout.css'
})
export class Layout {


  router = inject(Router);

  onLogoff(){
    this.router.navigateByUrl('/login');
  }
}
