import { Marque } from './marque.model';

export class Voiture {
    id!: number;
    imm!:string;
    modele!: string;
    couleur!: string;
    nbCh!:number;
    dateCircul!:any;
    carburant?:string;
    prix!:number;
    disp!:boolean;
    fabricant!:Marque;
    

}
