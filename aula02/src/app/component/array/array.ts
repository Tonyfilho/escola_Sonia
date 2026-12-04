import { Component } from '@angular/core';

/***Criando nosso type, tem a mesma função da Inteface */
type aluno = {
  id: number;
  nome: string;
  endereco: string;
  curso: string;
  aprovacao: boolean;
  ucs: string[];
};

@Component({
  imports: [],
  selector: 'app-array',
  styleUrl: './array.css',
  templateUrl: './array.html',
})
export class Array {
  /**Var de number */
  numero: number = 40;
  /***Queremos o predio numeros */
  numeros: number[] = [1, 2, 3, 4, 5, 6, 7, 8, 9, 1000, 2000];

  /**var de string */
  localstring: string = 'Mariza';
  /**Queremos o predio de strings */
  localstrings: string[] = [
    'Mariza',
    'roberta',
    'carlos',
    'nuno',
    'mario',
    'ivone',
    '5000',
    'tony',
  ];
  

  /***Variavel do tipo Objeto, No backend usamos a palavra NEW */
  lucas: aluno = {
    id: 1000,
    nome: 'Lucas',
    endereco: 'São Jorge, Madeira',
    curso: 'nível 04',
    aprovacao: true,
    ucs: ['uc02832', 'uc00622', 'uc00606'],
  };
  /***Variavel do tipo Objeto*/
  luciana: aluno = {
    id: 1000,
    nome: 'Luciana',
    endereco: 'São Jorge, Madeira',
    curso: 'nível 04',
    aprovacao: true,
    ucs: ['uc02832', 'uc00622', 'uc00606'],
  };

  /***"Array(erronamente)" . Nossa Lista   */
  alunos: aluno[] = [
    {
      id: 1000,
      nome: 'Luciana',
      endereco: 'São Jorge, Madeira',
      curso: 'nível 04',
      aprovacao: true,
      ucs: ['uc02832', 'uc00622', 'uc00606'],
    },
    {
      id: 1000,
      nome: 'Lucas',
      endereco: 'São Jorge, Madeira',
      curso: 'nível 04',
      aprovacao: true,
      ucs: ['uc02832', 'uc00622', 'uc00606'],
    },
    this.lucas,
    this.luciana
    
  ];

  constructor() {
    console.log(this.numeros[0]);
    console.log(this.numeros[1]);

    // console.log(this.numeros[10]); não tem no array
    /**criamos uma variavel LOCAL "i" e fazemos a comparação dela com outro numero e depois o incremento*/
    for (let i = 0; i < this.numeros.length; i++) {
      const element = this.numeros[i];
      console.log('meu Indice, ou meu Andar: ', i, 'Meu Predio de numeros: ', element);
    }

    console.log('******');
    console.log(this.localstrings[7]);

    for (let i = 0; i < this.localstrings.length; i++) {
      const aluno = this.localstrings[i];
      console.log('meu Indice, ou meu Andar de string: ', i, 'Meu Predio de strings: ', aluno);
    }
  } // fim do construtor
} // da classe
