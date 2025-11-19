import { Component } from '@angular/core';
import { Voiture } from '../voiture.model';
import { Car } from '../services/car';
import { CommonModule } from '@angular/common';
import { Marque } from '../marque.model';
import { FormsModule } from '@angular/forms';


@Component({
  selector: 'app-search-voiture',
  imports: [CommonModule,FormsModule],
  templateUrl: './search-voiture.html',
  styleUrl: './search-voiture.css'
})
export class SearchVoiture {
  list_voiture: Voiture[]=[];

  modeleVoiture: string="";

  list_brand: Marque[]=[];

  brandIdRech: number=0;

  critere:string="modele";

  list_couleur: string[]=["Blanc", "Noir", "Gris", "Bleu", "Rouge", "Vert", "Beige"];

  couleurRech: string="";

constructor(private c:Car){ 
this.list_voiture = c.listCars() 
this.list_brand = this.c.listBrand()
} 

chercherParModele(model:string){ 
this.list_voiture = this.c.listCars() 
this.list_voiture = this.list_voiture.filter(v => v.modele.toLowerCase().includes(model.toLocaleLowerCase()))
}

chercherParCouleur(){ 
this.list_voiture= this.c.listCars()
if (this.couleurRech!=""){
this.list_voiture = this.list_voiture.filter(v => v.couleur===this.couleurRech)
}}



chercherParBrand(){ 
this.list_voiture= this.c.listCars() 
if (this.brandIdRech!=0){
this.list_voiture = this.list_voiture.filter(v => v.fabricant.idM==this.brandIdRech)
} }

      toString(d:boolean):string{
        if(d) 
            return ("Oui");
        else 
            return ("Non");
        }
}
