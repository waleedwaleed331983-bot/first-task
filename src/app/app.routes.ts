import { Routes } from '@angular/router';
import { Home } from './home/home';
import { About } from './about/about';
import { Portfolio } from './portfolio/portfolio';
import { Contact } from './contact/contact';
import { Notfound } from './notfound/notfound';
import { homedir } from 'os';

export const routes: Routes = [
    { path: '' , component: Home},
    { path: 'about' , component: About },
    { path: 'portfolio' , component: Portfolio },
    { path: 'contact' , component: Contact },
    { path: '**' , component: Notfound }
];
