import { Injectable } from '@angular/core';
import { OBJ } from './obj';
import { ActivatedRoute, Router } from '@angular/router';
@Injectable({
  providedIn: 'root',
})
export class SerService {
  lis:OBJ[] = [];

  constructor(private router: Router) {
    const tasks = localStorage.getItem('tasks');
    if(tasks){
        this.lis = JSON.parse(tasks);
    }
  }
  public saveTasks(){
    localStorage.setItem('tasks',JSON.stringify(this.lis));
  }
  selectedNote: OBJ = {
    id: 1,
    t: '',
    b: '',
    ok:false
  };
  addNote(t:string,b:string){
   

  const newNote: OBJ = {
    id: this.selectedNote.id++,
    t: t,
    b: b,
    ok: true
  };
    this.lis.push(newNote);
    this.router.navigate(['/']);
    this.saveTasks();
    
  }
 setValue(t: string, b: string, id: number) {
  this.lis = this.lis.map(item => item.id == id ? { ...item, t, b } : item);
  this.saveTasks();


  this.router.navigate(['/']);
}


  get value(): OBJ {
    return this.selectedNote;
  }
}


