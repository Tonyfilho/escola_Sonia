import { Component } from '@angular/core';

@Component({
  imports: [],
  selector: 'app-avatar',
  styleUrl: './avatar.css',
  templateUrl: './avatar.html',
})
export class Avatar {
 nome: string = "Tony";
 localImage: string = ""; /*Varivel do tipo string e não tem nada*/
 localImageUndefined?: string; 
 localImageNull!: string; 

   signOut() {
     console.log("Deslogou.....");
   }

}
