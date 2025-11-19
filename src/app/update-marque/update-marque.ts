import { Component } from '@angular/core';
import { Marque } from '../marque.model';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Car } from '../services/car';
import { ActivatedRoute } from '@angular/router';
import { Router } from '@angular/router';


@Component({
  selector: 'app-update-marque',
  imports: [FormsModule,CommonModule],
  templateUrl: './update-marque.html',
  styleUrl: './update-marque.css'
})
export class UpdateMarque {
    mCourante : Marque=new Marque();
  
    constructor(private a :ActivatedRoute,private r:Router, private c : Car) {
      this.mCourante=this.c.viewBrand(this.a.snapshot.params['idM']);
    }
  
    modifMarque() {
      this.c.editBrand(this.mCourante);
      console.log("Marque modifiée avec succès"+this.mCourante.designation+" "+this.mCourante.logo+" "+this.mCourante.pays);
      this.r.navigate(['marques']);
    }

}
