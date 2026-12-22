import { CommonModule } from '@angular/common';
import { Component,Output ,EventEmitter,inject,Input} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from "@angular/router";
import { OBJ } from '../../obj';
import { SerService } from '../../ser';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-note-details',
  imports: [CommonModule, FormsModule],
  templateUrl: './note-details.html',
  styleUrl: './note-details.scss',
})

export class NoteDetails {
 
  @Output() nobj = new EventEmitter<any>();
  @Output() lisem: EventEmitter<OBJ[]> = new EventEmitter<OBJ[]>();
  s = inject(SerService);
  @Input() id!:number;
  bod!:string;
  tit!:string;
  objt: OBJ;
  ns = inject(SerService);
  constructor(private router:Router,private route:ActivatedRoute){
    this.objt = {id:this.ns.selectedNote.id, t: "", b: "" ,ok : false};
  }
 
  onSubmit(){
    if(this.bod==null && this.tit==null){alert("insert body and title!!!!");return;}
    
    let note: OBJ = {
      t: this.tit,
      b: this.bod,
      ok : true,
      id:this.id,
    };
    console.log(note);
    this.s.addNote(note.t,note.b);
    //this.ns.setValue(note.t,note.b,this.id);
    //this.lis.push(note);

      
    
    
   
}


    
  cancel(){
    this.router.navigate(['/']);

  }
  
}
