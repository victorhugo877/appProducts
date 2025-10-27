import { ChangeDetectorRef, Component, OnInit } from '@angular/core';
import { AppFacade } from '../+state/app.facade';
import Swal from 'sweetalert2/dist/sweetalert2.js';
import { boolean } from 'check-types';

@Component({
  selector: 'app-alert',
  templateUrl: './alert.component.html',
  styleUrls: ['./alert.component.scss']
})
export class AlertComponent implements OnInit {
  alertViewSuccess: boolean=false;
  alertViewError: boolean=false;
  alertViewConf: boolean=false;
  alertViewConfDel: boolean=false;
  constructor(
    readonly appFacade:AppFacade,
    private readonly changeDetectorRef: ChangeDetectorRef,
  ) { }

  ngOnInit(): void {
    this.appFacade.alertViewSuccess$.subscribe((data: boolean): void => {
      if (boolean(data)) {
        this.alertViewSuccess = data;
        if(this.alertViewSuccess){
          this.alertWithSuccess();
        }
      }
    });
    this.appFacade.alertViewError$.subscribe((dataError: boolean): void => {
      if (boolean(dataError)) {
        this.alertViewError = dataError;
        if(this.alertViewError){
          this.alertWithError();
        }
      }
    });
    this.appFacade.alertViewConf$.subscribe((dataConf: boolean): void => {
      if (boolean(dataConf)) {
        this.alertViewConf = dataConf;
        if(this.alertViewConf){
          this.confirmBox();
        }
      }
    });
    this.appFacade.alertViewConfDel$.subscribe((dataConfDel: boolean): void => {
      if (boolean(dataConfDel)) {
        this.alertViewConfDel = dataConfDel;
        if(this.alertViewConfDel){
          this.alertWithSuccessDel();
        }
      }
    });
    this.changeDetectorRef.detectChanges();
  }
  alertWithSuccess(){
    Swal.fire('Nuevo Producto Agregado...', 'Su producto se agrego satisfactoriamente!', 'success');
    this.appFacade.setAlertViewSuccess(false);
  }

  alertWithError(){
    Swal.fire('Ocurrio un Error...', 'No se pudo crear el nuevo producto en el sistema', 'error');
    this.appFacade.setAlertViewError(false);
  }

  alertWithSuccessDel(){
    Swal.fire(
          'Borrado!',
          'Su producto fue borrado del sistema.',
          'success'
    )
    this.appFacade.setAlertViewConfDel(false);
  }

  confirmBox(){
    Swal.fire({
      title: 'Desea borrar el producto?',
      text: 'El poducto sera borrado y no se podra recuperar!',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Si, Borrar!',
      cancelButtonText: 'No, volver'
    }).then((result) => {
      if (result.value) {
        this.appFacade.setAlertViewAcc(true);
      }
    })
    this.appFacade.setAlertViewConf(false);
  }
}
