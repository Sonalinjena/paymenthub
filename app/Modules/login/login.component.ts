import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent implements OnInit {
  loginForm!: FormGroup;
  showPassword = false;

  fixedAdmin = 'Admin';

  constructor(private fb: FormBuilder, private router: Router, private service: ApiService) {
  }

  ngOnInit(): void {
    this.loginForm = this.fb.group({
      admin: ['', Validators.required],
      password: ['', Validators.required]
    });


  }

  loginAdmin() {
    const userName = this.loginForm.value.admin;
    const password = this.loginForm.value.password;

    this.service.tokenForAdmin(userName, password).subscribe({
      next: (response: any) => {
        
        const accessToken = response?.access_token;
        sessionStorage.setItem('CORE_SESSION',accessToken)

        if (accessToken) {
          try {
            const decodedToken: any = jwtDecode(accessToken);
            const roles = response?.authorities || [];
            const admin = sessionStorage.setItem('admin',decodedToken?.user_name)
            const role = sessionStorage.setItem('user_role',response?.authorities[0])

            if (roles.includes('ROLE_ADMIN') || roles.includes('ROLE_RETAILER')) {
              Notiflix.Loading.dots('Redirecting to TMS Admin Portal...', {
                backgroundColor: 'rgba(0,0,0,0.8)',
                svgColor: '#3893da',
              });
             
              setTimeout(() => {
                this.router.navigate(['/home']);
              }, 1000);
            } else {
              Notiflix.Notify.failure('Unauthorized Access!');
              console.warn('Unauthorized Role:', roles);
            }
          } catch (error) {
            Notiflix.Notify.failure('Invalid Token!');
            console.error('Token decoding error:', error);
          }
        } else {
          Notiflix.Notify.failure('Access token is missing in the response');
          console.error('Access token is missing in the response');
        }
      },
      error: (err: any) => {
        Notiflix.Notify.failure(err.error.message);
        console.error('Error fetching token:', err);
      },
    });

    return false;
  }


  onSubmit(): void {
    if (this.loginForm.invalid) return;

    const user = this.loginForm.get('admin')?.value?.trim();
    const password = this.loginForm.get('password')?.value?.trim();

    if (user === 'Iserveu' && password === 'Testadm@2025') {
      Notiflix.Notify.success('Login successful');
      sessionStorage.setItem('user', user);
      setTimeout(() => {
        this.router.navigate(['/billing/fee-con']);
      }, 1000);
    } else {
      Notiflix.Notify.failure("Invalid username or password.");
    }
  }


  // loginAdmin(){
    
  //         this.router.navigate(['/home']);       
  // }
}
