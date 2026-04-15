import { Component, EventEmitter, OnInit, Output } from '@angular/core';
import { Router } from '@angular/router';
import * as Notiflix from 'notiflix';
import { ApiService } from 'src/app/Services/api.service';

@Component({
  selector: 'app-top-nav',
  templateUrl: './top-nav.component.html',
  styleUrls: ['./top-nav.component.scss']
})
export class TopNavComponent implements OnInit {
  isCollapsed: boolean = true;
  isFullScreen: boolean = false;
  username:any;
  constructor(private service: ApiService,private router:Router) { 
    this.username = sessionStorage.getItem('admin')?.toUpperCase();
  }
  @Output() sidebarToggle = new EventEmitter<void>();

  toggleSidebar() {
    this.sidebarToggle.emit();
  }
  ngOnInit(): void {}
  fullScreen() {
    const elem = document.documentElement;
    if (!document.fullscreenElement) {
      elem.requestFullscreen();
      this.isFullScreen = true;
    } else if (document.exitFullscreen) {
      document.exitFullscreen();
      this.isFullScreen = false;
    }
  }

  onFullScreenChange() {
    if (!document.fullscreenElement) {
      this.isFullScreen = false;
    }
  }
  logout() {
    Notiflix.Notify.warning('Logging out...');
    setTimeout(() => {
      this.router.navigate(['/login']);

    }, 1000);

  }
  RefreshPage() {
    window.location.reload();
  }
}
