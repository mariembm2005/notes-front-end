import { Component,Input,EventEmitter,Output,inject } from '@angular/core';
import { OBJ } from '../obj';
import { SerService } from '../ser';
import { RouterLink } from "@angular/router";

@Component({
  selector: 'app-note-card',
  imports: [RouterLink],
  templateUrl: './note-card.html',
  styleUrl: './note-card.scss',
})
export class NoteCard {
   @Input()ok:boolean = false;
  
  public ns = inject(SerService);
  @Input() id!:number;
  @Output() ok1 = new EventEmitter<any>();
  note =this.ns.value;
  @Input() title!:string;
  @Input() body!:string;
  @Output() nobj = new EventEmitter<OBJ>();
  get v(){
    this.nobj.emit(this.ns.value);
    return this.ns.value;
  }
  delete(){
    this.ok1.emit(false);
    this.ns.saveTasks();
  }

  
}
