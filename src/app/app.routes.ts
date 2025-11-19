
import { Routes } from '@angular/router';
import { Voitures } from './voitures/voitures'; 
import { AddVoiture } from './add-voiture/add-voiture'; 
import { UpdateVoiture } from './update-voiture/update-voiture';
import { Marques } from './marques/marques'; 
import { AddMarque } from './add-marque/add-marque';
import { UpdateMarque } from './update-marque/update-marque';
import { SearchVoiture } from './search-voiture/search-voiture';

export const routes: Routes = [
    {path:"voitures", title:"Liste des voitures", component:Voitures},
    {path:"add-voiture", title:"Ajout d'une voiture", component:AddVoiture},
    {path: '', pathMatch: 'full', redirectTo: 'voitures'} , 
    {path: "updateVoiture/:id", title:"Modification d'une voiture", component:UpdateVoiture} ,
    {path:"marques", title:"Liste des marques", component:Marques},
    {path:"add-marque", title:"Ajout d'une marque", component:AddMarque},
    {path: "updateMarque/:idM", title:"Modification d'une marque", component:UpdateMarque },
    {path:"search-voiture", title:"Recherche de voitures", component:SearchVoiture}
];
