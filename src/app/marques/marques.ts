import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Marque } from '../marque.model';
import { Car } from '../services/car';


@Component({
  selector: 'app-marques',
  imports: [CommonModule,RouterLink],
  templateUrl: './marques.html',
  styleUrl: './marques.css'
})
export class Marques {
  tab_Marque : Marque[]= [];
  constructor( private c : Car ) {
    this.tab_Marque=this.c.listBrand();
  }

  suppMarque (v : Marque) {
    let rep=confirm("Etes-vous sûr de vouloir supprimer la marque "+v.designation+" ?");
    if (rep) {
      this.c.delBrand(v);
      console.log(v.designation+" supprimée avec succes")
    }}

}
