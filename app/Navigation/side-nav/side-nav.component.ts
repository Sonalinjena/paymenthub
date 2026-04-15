import { Component, EventEmitter, Input, OnInit, Output } from '@angular/core';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import { ApiService } from 'src/app/Services/api.service';

@Component({
  selector: 'app-side-nav',
  templateUrl: './side-nav.component.html',
  styleUrls: ['./side-nav.component.scss']
})
export class SideNavComponent implements OnInit {

  @Input() open = false;
  @Input() collapsed = false;
  @Output() closeSidenav = new EventEmitter<void>();

  showUserMenu = false;
  menuStates: any = {
    billing: false,
    merchant: false,
    configuration:false,
    merchantMgmt: false,

  };

  isMerchantDisabled: boolean = true;
  username: any;
  userIcon: any;
  isMqttDisabled: boolean = true;
  currentRoute: any;
  userRole:any;

  
  constructor(private service: ApiService, private router: Router) {
    this.router.events.pipe(
      filter(event => event instanceof NavigationEnd)
    ).subscribe((event: any) => {
      this.currentRoute = event.url;
    });

    this.userRole =sessionStorage.getItem('user_role');
    
  }


  toggleMenu(menuName: string) {
    this.menuStates[menuName] = !this.menuStates[menuName];
  }


  isActive(route: string): boolean {
    if (route === 'home') {
      return this.currentRoute === '/home' || this.currentRoute === '/';
    }
    return this.currentRoute.includes(route);
  }
  ngOnInit(): void {
    this.loadUserDetails();

    this.router.events.subscribe((event) => {
      if (event instanceof NavigationEnd) {
        this.loadUserDetails();
      }
    });
    this.currentRoute = this.router.url;

  }
  loadUserDetails(): void {
    const loginData = sessionStorage.getItem('CORE_SESSION');
    if (loginData) {
      this.username = sessionStorage.getItem('userName') || '';
      this.userIcon = this.username ? this.username.charAt(0).toUpperCase() : '';
    }
  }





}
