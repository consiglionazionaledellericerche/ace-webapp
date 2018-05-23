import {Directive, Injector, Input, TemplateRef, ViewContainerRef} from '@angular/core';
import {AuthService} from './auth.service';
import {ServiceReg} from './auth.module';
import {CommonService} from '../common/controller/common.service';

@Directive({
  selector: '[appCheck]'
})
export class AuthDirective {


  @Input() set appCheck(serviceReg: ServiceReg) {

    const name: string = serviceReg;
    const service: CommonService<any> = this.injector.get(name);
    this.authService.pCheck(service).subscribe( (result) => {
      if (result) {
        this.vcRef.createEmbeddedView(this.templateRef);
      } else {
        this.vcRef.clear();
      }
    });
  }

  constructor(private templateRef: TemplateRef<any>,
              private vcRef: ViewContainerRef,
              protected injector: Injector,
              private authService: AuthService) {
  }

}
