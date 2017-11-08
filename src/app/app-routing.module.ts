import { NgModule } from '@angular/core';
import { Routes, RouterModule } from '@angular/router';
import { SigninComponent } from './auth/signin/signin.component';
import { HomeComponent } from './home/home.component';
import { EntitaOrganizzativeListComponent } from './admin/entita-organizzative/list/entita-organizzative-list.component';
import { EntitaOrganizzativeShowComponent } from './admin/entita-organizzative/show/entita-organizzative-show.component';
import { GerarchiaComponent } from './admin/entita-organizzative/gerarchia/gerarchia.component';


const appRoutes: Routes = [
  { path: 'signin', component: SigninComponent },

  { path: 'admin/entitaorganizzative', component: EntitaOrganizzativeListComponent },
  { path: 'admin/entitaorganizzative/gerarchia', component: GerarchiaComponent },
  { path: 'admin/entitaorganizzative/show/:id', component: EntitaOrganizzativeShowComponent },


  { path: '', component: HomeComponent }

];

@NgModule({
  imports: [RouterModule.forRoot(appRoutes, {useHash: true})],
  exports: [RouterModule]
})
export class AppRoutingModule {

}
