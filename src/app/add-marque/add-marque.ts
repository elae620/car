import { Component } from '@angular/core';
import { Marque } from '../marque.model';
import { Car } from '../services/car';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-add-marque',
  imports: [FormsModule],
  templateUrl: './add-marque.html',
  styleUrl: './add-marque.css'
})
export class AddMarque {
  newMarque : Marque=new Marque();

  constructor( private c : Car,private r:Router) {}

  ajouterMarque() {
   this.c.addBrand(this.newMarque);
   this.r.navigate(['marques']);
   }

}
