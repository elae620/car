import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { Voiture } from '../voiture.model';
import { Car } from '../services/car';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-voitures',
  imports: [CommonModule,RouterLink],//voiture ne va pas etre utiliser dans html donc on l'ajoute pas dans imports elle est une classe
  templateUrl: './voitures.html',
  styleUrl: './voitures.css'
})
export class Voitures {
  tab_voiture : Voiture[] 
  constructor(private c : Car) {
this.tab_voiture = c.listCars();
   }

    suppVoiture (v : Voiture) {
 let rep=confirm("Etes-vous sûr de vouloir supprimer la voiture"+v.modele+"("+v.imm+")"+" ?");
 if (rep) {
 this.c.delCar(v);
 console.log(v.modele+" supprimé avec succes")
 }
 } 
 

      toString(d:boolean):string{
        if(d) 
            return ("Oui");
        else 
            return ("Non");
        }

  luxeStyle = {'color':'crimson'};  
  comStyle = {'color':'blue'}; 

      }



