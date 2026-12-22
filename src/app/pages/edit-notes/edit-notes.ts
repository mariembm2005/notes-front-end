import { CommonModule } from '@angular/common';
import { Component,Output ,EventEmitter,inject,Input,OnInit} from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from "@angular/router";
import { OBJ } from '../../obj';
import { SerService } from '../../ser';
import { ActivatedRoute } from '@angular/router';
@Component({
  selector: 'app-edit-notes',
  imports: [FormsModule],
  templateUrl: './edit-notes.html',
  styleUrl: './edit-notes.scss',
})
export class EditNotes {
  @Output() nobj = new EventEmitter<any>();
  @Output() lisem: EventEmitter<OBJ[]> = new EventEmitter<OBJ[]>();
  s = inject(SerService);
  @Input() id!:number;
  bod!:string;
  tit!:string;
  ns = inject(SerService);
  constructor(private router:Router,private route:ActivatedRoute){}
 ngOnInit(){
  const note = this.ns.lis.find((item)=>item.id===this.id);
  
    this.bod = note ? note.b : '';
this.tit = note ? note.t : '';

 }
  onSubmit(){
    if(!this.bod && !this.tit){alert("insert body and title!!!!");return;}
    
    let note: OBJ = {
      t: this.tit,
      b: this.bod,
      ok : true,
      id:this.id,
    };
    console.log(note);
    this.ns.setValue(note.t,note.b,note.id);
}
cancel(){
    this.router.navigate(['/']);

  }
}
