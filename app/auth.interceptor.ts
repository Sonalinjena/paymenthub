import { Injectable } from '@angular/core';
import {
  HttpInterceptor,
  HttpRequest,
  HttpHandler,
  HttpEvent
} from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import * as Notiflix from 'notiflix';
import { Router } from '@angular/router';
import { jwtDecode } from 'jwt-decode';
import { environment } from 'src/environments/environment';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private router: Router) { }

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    const authToken: any = sessionStorage.getItem('CORE_SESSION');

    const noAuthUrls = [
      'token',
      'hyper-mid/preAuth',
      'hyper-mid/capture',
      'mcc_list',
      'fetchProgramsByCategory',
      'fetchall',
      'fetch_all_details',
      'ledger',
      'login'
    ];
    const isNoAuthUrl = noAuthUrls.some(url => request.url.includes(url));
    if (isNoAuthUrl) {
      return next.handle(request);
    }
    try {
      const decoded: { exp: number } = jwtDecode(authToken);
      const isExpired = decoded.exp * 1000 <= Date.now();

      if (isExpired) {
        Notiflix.Notify.failure("Session expired. Please login again.");
        setTimeout(() => {
          this.logout();

        }, 2000);
        return throwError(() => new Error("Token expired"));
      }

      const clonedRequest = request.clone({
        setHeaders: {
          Authorization: `${authToken}`,
          pass_key: environment.pass_key,
        }
      });
      return next.handle(clonedRequest);

    } catch (e) {
      console.error("JWT decode failed:", e);
      Notiflix.Notify.failure("Invalid token. Please login again.");
      this.logout();
      return throwError(() => new Error("Invalid token"));
    }
  }


  logout() {
    sessionStorage.clear();
    this.router.navigate(['/login']);
  }
}