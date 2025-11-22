import { Routes } from '@angular/router';
import { PublicTemplate } from './+pages/+public/public-template/public-template';
import { PrivateTemplate } from './+pages/+private/private-template/private-template';
import { HomePage } from './+pages/+public/home-page/home-page';
import { AboutPage } from './+pages/+public/about-page/about-page';
import { ProductsPage } from './+pages/+public/products-page/products-page';
import { LoginPage } from './+pages/+public/login-page/login-page';
import { DashbordPage } from './+pages/+private/dashbord-page/dashbord-page';
import { Userepage } from './+pages/+private/userepage/userepage';
import { OrdersPage } from './+pages/+private/orders-page/orders-page';
import { ProductsPage1 } from './+pages/+private/products-page/products-page1';
import { ContactPage } from './+pages/+public/contact-page/contact-page';

export const routes: Routes = [
    {path:'public',component:PublicTemplate,children:[
        {path:'home',component:HomePage},
        {path:'abuot',component:AboutPage},
        {path:'Producs',component:ProductsPage},
        {path:'contact',component:ContactPage},
        {path:'login',component:LoginPage},
        {path:'',redirectTo:'home',pathMatch:'prefix'},
        {path:'**',redirectTo:'home'}
    ]},
    {path:'private',component:PrivateTemplate,children:[
        {path:'dashbord',component:DashbordPage},
        {path:'users',component:Userepage},
        {path:'products',component:ProductsPage1},
        {path:'orders',component:OrdersPage},
        {path:'',redirectTo:'dashbord',pathMatch:'prefix'},
        {path:'**',redirectTo:'dashbord'},
    ]},
    {path:'',redirectTo:'public',pathMatch:'full'},
    {path:'**',redirectTo:'public'}

];
