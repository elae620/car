import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Voiture } from '../voiture.model';
import { CommonModule } from '@angular/common';
import { Car } from '../services/car';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';
import { Marque } from '../marque.model';

@Component({
  selector: 'app-update-voiture',
  imports: [FormsModule,CommonModule],
  templateUrl: './update-voiture.html',
  styles: ``
})
export class UpdateVoiture {
  vCourante : Voiture=new Voiture();
  tab_color : string[]=["Blanc", "Noir", "Gris", "Bleu", "Rouge", "Vert", "Beige"];

  tab_fabric: Marque[]= [];
  idModified:number=0;

  constructor(private a :ActivatedRoute,private r:Router, private c : Car) {
    this.tab_fabric = c.listBrand() 
    this.vCourante=this.c.viewCar(this.a.snapshot.params['id']);
    console.log("Voiture à modifier "+this.vCourante.modele); 
    this.idModified = this.vCourante.fabricant.idM 
  }

  modifVoiture() {
    this.vCourante.fabricant = this.c.viewBrand(this.idModified) 
    this.c.editCar(this.vCourante);
    console.log("Voiture modifiée avec succès"+this.vCourante.fabricant.designation+" " +this.vCourante.modele+" "+this.vCourante.imm+" "+this.vCourante.prix+" "+this.vCourante.couleur+" "+this.vCourante.nbCh+" "+this.vCourante.carburant+" "+this.vCourante.dateCircul+" "+this.vCourante.disp);
    this.r.navigate(['voitures']);
  }

  ngOnInit() {
    this.formatDates();
  }
  
  formatDates() {
    // Convertir la date au format YYYY-MM-DD
    if (this.vCourante.dateCircul) {
      this.vCourante.dateCircul = this.formatDateForInput(this.vCourante.dateCircul);
    }
  }
  
  formatDateForInput(date: any): string {
    if (!date) return '';
    
    const dateObj = new Date(date);
    if (isNaN(dateObj.getTime())) return ''; // Date invalide
    
    const year = dateObj.getFullYear();
    const month = ('0' + (dateObj.getMonth() + 1)).slice(-2);
    const day = ('0' + dateObj.getDate()).slice(-2);
    
    return `${year}-${month}-${day}`;
  }
}
