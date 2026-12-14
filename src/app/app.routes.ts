import { Routes } from '@angular/router';
import { Home } from './home/home';
import { Aboutus } from './aboutus/aboutus';
import { Contactus } from './contactus/contactus';
import { Products } from './products/products';
import { Singlepage } from './singlepage/singlepage';

export const routes: Routes = [
    {
        path:'',component:Home
    },
     {
        path:'about',component:Aboutus
    },
     {
        path:'contact',component:Contactus
    },
     {
        path:'product',component:Products
    },
    {
        path:'product/:id',component:Singlepage
    },
];
