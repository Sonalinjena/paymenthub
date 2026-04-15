import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProgramConfigComponent } from './program-config/program-config.component';
import { AdminProgramComponent } from './admin-program/admin-program.component';

const routes: Routes = [ 
//  {
//     path: 'prog-config',
//     component: ProgramConfigComponent,
//     data: { breadcrumb: 'Program Configuration' }
//   }
 {
    path: 'prog-config',
    component: AdminProgramComponent,
    data: { breadcrumb: 'Program Configuration' }
  }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ConfigurationRoutingModule { }
