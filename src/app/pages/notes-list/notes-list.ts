import { Component,inject,OnInit } from '@angular/core';
import { NoteCard } from "../../note-card/note-card";
import { NoteDetails } from '../note-details/note-details';
import { Router,ActivatedRoute } from "@angular/router";
import { OBJ } from '../../obj';
import { SerService } from '../../ser';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
@Component({
  selector: 'app-notes-list',
  imports: [NoteCard,CommonModule,FormsModule],
  templateUrl: './notes-list.html',
  styleUrl: './notes-list.scss',
})
export class NotesList {
  srch!:string;
  ti:string ="";
  bo:string = "";
  id!:number ;
  s:SerService = inject(SerService);
  lis!:OBJ[];
  lis1!:OBJ[];
  constructor(private router:Router,private route:ActivatedRoute){
    
  }
  ngOnInit(){
    this.lis = this.s.lis;
    this.lis1 = this.s.lis;
    console.log(this.lis);
  }
  
  add(){
    console.log(this.s.selectedNote.id);
    this.router.navigate(['/new',this.s.selectedNote.id]);
    this.id++;

  }
  /*gett(){
    this.obj.t;
  }*/
 ondel(ok:boolean){
  this.lis = this.lis.filter((l)=>l.id!=this.s.selectedNote.id);
  console.log(this.lis);
  this.s.saveTasks();
 }
 onSearch() {

  if(this.srch==""){
    this.lis = this.lis1;return;
  };
  this.lis = this.lis.filter(ch =>
    ch.t.toLowerCase().trim().includes(this.srch.toLowerCase()) ||
    ch.b.toLowerCase().trim().includes(this.srch.toLowerCase())
  );
}

  
}
