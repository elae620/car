import { Injectable } from '@angular/core';
import { Voiture } from '../voiture.model';
import { Marque } from '../marque.model';

@Injectable({
  providedIn: 'root'
})
export class Car {

  tab_voiture : Voiture[] 
  tab_brand : Marque[]
 
  constructor() { 
    this.tab_voiture= [ 
        {  id:1, imm:'9876TU150',      
        fabricant:{idM:444,designation:'Seat',pays:'Espagne'}, 
        modele:'Ibiza', couleur:'Blanc', nbCh:5,carburant:'Essence', 
        dateCircul:new Date('08/14/2025'), prix:90, disp:true}, 
        { id:2, imm:'9888TU150', carburant:'Essence', fabricant:{idM:222, 
        designation:'Volkswagen',pays:'Allemagne'}, 
        modele:'T-roc', couleur:'Gris', nbCh:6, 
        dateCircul:new Date('08/19/2025'), prix:110, disp:false}, 
        { id:3, imm:'9777TU151', carburant:'Gasoil',  
        fabricant:{idM:111,designation:'Audi',pays:'Allemagne'}, 
        modele:'A4', couleur:'Noir', nbCh:7, 
        dateCircul:new Date('09/03/2025'), prix:280, disp:true}, 
        { id:4, imm:'9666TU148', fabricant:{idM:333,designation:'Citroen',            
        pays:'France'}, modele:'Berlingo', couleur:'Blanc', nbCh:6, 
        dateCircul:new Date('06/22/2025'), prix:50, disp:true }, 
        { id:5, imm:'555TU141', carburant:'Essence',  
        fabricant:{idM:555,designation:'Peugeot',pays:'France'}, 
        modele:'208', couleur:'Bleu', nbCh:5, 
        dateCircul:new Date('05/28/2025'), prix:90, disp:false} 
    ]   
 
    this.tab_brand=[ 
      {idM:111,designation:'Audi',pays:'Allemagne'}, 
      {idM:222,designation:'Volkswagen',pays:'Allemagne'}, 
      {idM:333,designation:'Citroen',pays:'France'}, 
      {idM:444,designation:'Seat',pays:'Espagne'}, 
      {idM:555,designation:'Peugeot',pays:'France'} 
    ] 
  } 

  listCars(){
    return (this.tab_voiture);
  }
    listBrand(){
    return (this.tab_brand);
  }
  
  addCar(v:Voiture){
    this.tab_voiture.push(v);
    console.log(v.modele+" ajoute avec succes!");
  }

  delCar(v:Voiture){
    let pos=this.tab_voiture.indexOf(v,0);
    if (pos>-1) {
      this.tab_voiture.splice(pos,1);
      
    }
  }

  viewCar (i : number) : Voiture { 
    return this.tab_voiture.find(v => v.id==i)!;//le ! dit a typescript que la valeur ne sera pas nulle et =>  "tel que" 
  }

    viewBrand (i : number) : Marque { 
    return this.tab_brand.find(m=> m.idM==i)!;//le ! dit a typescript que la valeur ne sera pas nulle et =>  "tel que" 
    }

  editCar (v : Voiture)  {
    this.delCar(v);
    this.addCar(v);
    this.tab_voiture.sort((a,b)=>(a.id<b.id)?-1:1);//trier le tableau apres modification avec condition
    //si a.id < b.id on retourne -1 sinon 1 et permet de trier le tableau par id croissant
  }

  editBrand (m : Marque)  {
    this.delBrand(m);
    this.addBrand(m);
    this.tab_brand.sort((a,b)=>(a.idM<b.idM)?-1:1);//trier le tableau apres modification avec condition
    //si a.id < b.id on retourne -1 sinon 1 et permet de trier le tableau par id croissant
  }

    addBrand(m:Marque){
    this.tab_brand.push(m);
    console.log(m.designation+" ajoute avec succes!");
  }

  delBrand(m:Marque){
    let pos=this.tab_brand.indexOf(m,0);
    if (pos>-1) {
      this.tab_brand.splice(pos,1);
      
    }
  }

}
