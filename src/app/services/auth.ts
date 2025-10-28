import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, GuardResult, MaybeAsync, Router, RouterStateSnapshot, UrlTree } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private loggedIn = false;
  private currentUser: any = null;

  private users = [
    {email:"admin@bank.com", password: 'password', name:'Bank Admin', role:'Admin'},
    {email:"customer@bank.com", password: 'password', name:'Bank Customer', role:'Customer'}
  ]

  constructor(private router : Router){}

  isLoggedIn() : boolean {
    return this.loggedIn;
  }

  getCurrentUser(){
    return this.currentUser;
  }

  getUsers(){
    return this.users;
  }

  login(email: string, password:string):boolean {
    const user = this.users.find(u=>
      u.email === email && u.password === password
    );

    if(user){
      this.loggedIn = true;
      this.currentUser=user;

      this.router.navigate(['emi-calculator']);
      return true;
    }
    return false;
  }

  register(name: string, email: string, password:string, role:string):void {
    const newUser = {name, email, password, role};
    this.users.push(newUser);

  }

  logout(): void {
    this.loggedIn = false;
    this.currentUser = null;
    this.router.navigate(['login']);
  }

}

