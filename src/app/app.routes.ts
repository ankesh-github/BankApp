import { Routes } from '@angular/router';
import { Home } from './home/home';
import { AboutUs } from './about-us/about-us';
import { Services } from './services/services';
import { ContactUs } from './contact-us/contact-us';
import { Login } from './login/login';
import { Register } from './register/register';
import { Welcome } from './welcome/welcome';
import { AuthGuard } from './guards/auth-guard';
import { EmiCalculator } from './emi-calculator/emi-calculator';

export const routes: Routes = [
    {
        path:'',
        component:Home ,
        title:  'Home'
    },
    {
        path:'about-us',
        component: AboutUs,
        title: 'About Us'
    },
    {
        path:'services',
        component: Services,
        title: 'Services'
    },
    {
        path:'contact-us',
        component: ContactUs,
        title: 'Contact Us'
    },
    {
        path:'netbanking',
        redirectTo: 'login' ,
        pathMatch: 'full'
    },
    {
        path:'login',
        component: Login,
        title: 'Login'
    },
    {
        path:'register',
        component: Register,
        title: 'Register'
    },
     {
        path:'emi-calculator',
        component: EmiCalculator,
        canActivate: [AuthGuard],
        title: 'EMI Calculator'
    },
    {
        path:'welcome',
        component: Welcome,
        canActivate: [AuthGuard],
        title: 'Welcome'
    },
    {
        path:'**',
        redirectTo:''
    }
];
