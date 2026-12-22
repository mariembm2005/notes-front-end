import { Routes } from '@angular/router';
import { NotesList } from './pages/notes-list/notes-list';
import { MainLayout } from './pages/main-layout/main-layout';
import { NoteDetails } from './pages/note-details/note-details';
import { EditNotes } from './pages/edit-notes/edit-notes';

export const routes: Routes = [
    {path:"",component:MainLayout,children:[
        {path:'',component:NotesList},
        { path: 'new/:id', component: NoteDetails },
        { path: 'edit/:id', component: EditNotes }
    ] }
];
