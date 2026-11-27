import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-tag-list',
  styleUrl: './tag-list.css',
  templateUrl: './tag-list.html',
})
export class TagList {
  /***Variaveis GLOBAIS */

  /**string é padrão que fica entre Aspas ou Pelica, simples ou dupla*/
  nomeVariavelString: string = 'Tony Filho';
  nomeVariavelString2;
  /***number  */
  nomeVariavelNumber: number = 10; //ex00010500 //010101010101010
  /***Bolean */
  nomeVariavelBooleanFalse: boolean = false;
  nomeVariavelBooleanTrue: boolean = true;


  /***minha variavel array de string */
  nomeArrayString: string[] = ['app-tag-list','./tag-list.css', './tag-list.html',];
  /**Erro ao atribuir dados no array */
 // nomeArrayString2: string[] = "deu erro";

  /**Este é construtor */
  constructor() {
    this.nomeVariavelString2 = 'Ludnice';
    /***O metodo console.log() faz com que seja lançado ou impresso no cliente ou navegador */
    console.log("minha variavel sendo impressa: ", this.nomeVariavelString);
    console.log("minha 2º variavel sendo impressa: ", this.nomeVariavelString2);
    console.log("minha 3º variavel sendo impressa: ", this.nomeVariavelNumber);
    console.log("minha 4º variavel sendo impressa: ", this.nomeVariavelBooleanFalse);
    console.log("minha 5º variavel sendo impressa: ", this.nomeVariavelBooleanTrue);

    /***Criando error de tipagens */
   // this.nomeVariavelNumber = "roberta";
   // this.nomeVariavelBooleanTrue = 10;

   /***chamando o metodo no construtor */
   this.metodoImprimir();

  }// fim construtor


  metodoImprimir(){
      console.log("metodo imprimir: ", this.nomeVariavelBooleanTrue);
  }


  


} //fim classe
