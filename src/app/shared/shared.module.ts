import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NabvarComponent } from './components/nabvar/nabvar.component';
import { ModalComponent } from './components/modal/modal.component';
import { ToasterComponent } from './components/toaster/toaster.component';
import { CheckPermissionDirective } from './security/check-permission.directive';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';



@NgModule({
  declarations: [
    NabvarComponent,
    ModalComponent,
    ToasterComponent
  ],
  imports: [
    CommonModule,
    NgbModule,
    CheckPermissionDirective
  ],
  exports: [
    ToasterComponent,
    NabvarComponent,
    CheckPermissionDirective,
    ModalComponent
  ]
})
export class SharedModule { }
