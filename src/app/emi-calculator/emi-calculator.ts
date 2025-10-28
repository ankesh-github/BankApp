import { CommonModule, NgFor, NgIf } from '@angular/common';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { Auth } from '../services/auth';

interface LoanType {
  name : string,
  minAmount: number;
  maxDuration: number;
  interestRate : number;
}

interface User {
  name: string;
  email: string;
  role: string;
}

@Component({
  selector: 'app-emi-calculator',
  imports: [ReactiveFormsModule, NgIf, NgFor],
  templateUrl: './emi-calculator.html',
  styleUrl: './emi-calculator.css',
})

export class EmiCalculator{

  private fb = inject(FormBuilder);
  private authService = inject(Auth);

  calculatorForm!: FormGroup;
  currentUser: any;
  emiResult: number | null = null;
  userList: User[] = [];
  isAdmin : boolean = false;

  loanTypes: LoanType[] = [
    { name: 'Home', minAmount: 500000, maxDuration: 30, interestRate: 9 },
    { name: 'Car', minAmount: 100000, maxDuration: 7, interestRate: 12 },
    { name: 'Personal', minAmount: 10000, maxDuration: 5, interestRate: 15 }
  ];

  ngOnInit(): void {
    this.currentUser = this.authService.getCurrentUser();
    this.initForm();

    if(this.currentUser){
      this.isAdmin = this.currentUser.role === 'Admin';
      if(this.isAdmin){
        this.userList = this.authService.getUsers();
      }

    }

    this.calculatorForm.get('loanType')?.valueChanges.subscribe(loanTypeName => {
      this.updateLoanConstraints(loanTypeName);
    });
    
    this.updateLoanConstraints(this.calculatorForm.get('loanType')?.value);
  }

  initForm(): void {
    this.calculatorForm = this.fb.group({
      loanType: [this.loanTypes[0].name, Validators.required],
      loanAmount: [null, [Validators.required, Validators.min(1000)]],
      duration: [null, [Validators.required, Validators.min(1)]] 
    });
  }


  updateLoanConstraints(loanTypeName: string): void {
    const loan = this.loanTypes.find(l => l.name === loanTypeName);
    if (loan) {
      const amountControl = this.calculatorForm.get('loanAmount');
      const durationControl = this.calculatorForm.get('duration');

      amountControl?.setValidators([
        Validators.required,
        Validators.min(loan.minAmount)
      ]);

      durationControl?.setValidators([
        Validators.required,
        Validators.min(1),
        Validators.max(loan.maxDuration)
      ]);
      
      amountControl?.updateValueAndValidity();
      durationControl?.updateValueAndValidity();
      this.emiResult = null; 
    }
  }

  calculateEmi(): void {
    if (this.calculatorForm.invalid) {
      this.calculatorForm.markAllAsTouched(); 
      this.emiResult = null;
      return;
    }

    const { loanType, loanAmount, duration } = this.calculatorForm.value;
    const loan = this.loanTypes.find(l => l.name === loanType);

    if (!loan) return;

    
    const monthlyRate = (loan.interestRate / 100) / 12; 
    const totalPayments = duration * 12; 
    const principal = loanAmount; 

    if (monthlyRate === 0) {
      this.emiResult = principal / totalPayments;
    } else {
      const powerTerm = Math.pow(1 + monthlyRate, totalPayments);
      const emi = principal * monthlyRate * powerTerm / (powerTerm - 1);
      this.emiResult = parseFloat(emi.toFixed(2));
    }
  }

  getCurrentLoanConstraints(): LoanType | undefined {
    return this.loanTypes.find(l => l.name === this.calculatorForm.get('loanType')?.value);
  }

}