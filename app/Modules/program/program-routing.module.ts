import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ProgramCreationComponent } from './program-creation/program-creation.component';

const routes: Routes = [ {
    path: 'program',
    component: ProgramCreationComponent,
    data: { breadcrumb: 'Program Creation' }
  },];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class ProgramRoutingModule { }
