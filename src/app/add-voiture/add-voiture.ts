import { Component } from '@angular/core';
import { Voiture } from '../voiture.model';
import { Car } from '../services/car';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { Marque } from '../marque.model';
@Component({
  selector: 'app-add-voiture',
  imports: [FormsModule],
  templateUrl: './add-voiture.html',
  styleUrl: './add-voiture.css'
})
export class AddVoiture {

  newFabric : Marque=new Marque();

  tab_fabricant : Marque[]= [];

  newId : number=0;
  

  newVoiture : Voiture=new Voiture();

  tab_color : string[]=["Blanc", "Noir", "Gris", "Bleu", "Rouge", "Vert", "Beige"];


   constructor(private c : Car ,private r:Router) {
    this.tab_fabricant=this.c.listBrand();
    }

 ajouterVoiture() {
this.newFabric = this.c.viewBrand(this.newId);
this.newVoiture.fabricant = this.newFabric;
 this.c.addCar(this.newVoiture);
 this.r.navigate(['voitures']); 
 } 

}
