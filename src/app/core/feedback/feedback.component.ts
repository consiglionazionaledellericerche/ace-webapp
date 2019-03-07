import { Component, OnInit, HostListener, ChangeDetectorRef, ViewEncapsulation } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import * as html2canvas from 'html2canvas';
import { detectChanges } from '@angular/core/src/render3';
import { TipoGerarchiaStrutturaService } from '../../+configurazione/tipogerarchiastruttura/tipogerarchiastruttura.service';

declare var $: any;   // not required

@Component({
  selector: 'app-feedback',
  encapsulation: ViewEncapsulation.None,
  template: `
  <div id="feedback-button" [ngClass]="feedbackClasses()" data-html2canvas-ignore>
    <i class="fa fa-camera"></i> Segnalazione
  </div>

  <div *ngIf="menu" id="feedback-menu" class="card" data-html2canvas-ignore>
    <div class="card-header pr-2">
    Segnalazione
    <div class="pull-right">
      <i class="feedback-menu-minus fa fa-minus pr-2" aria-hidden="true"></i>
      <i class="feedback-menu-times fa fa-times" (click)="deactivate()" aria-hidden="true"></i>
    </div>

    </div>
    <div class="card-body">
      <p>Effettua una segnalazione!!!</p>
    </div>
  </div>
  <div id="shot"></div>
  `,
  styleUrls: ['./feedback.component.scss']
})
export class FeedbackComponent implements OnInit {

  // status
  active = false;
  button = true;
  menu = false;
  menuCollapsed = false;
  drawing = false;      // <- mouse down

  canvasStatus: CanvasStatus;

  stoppedEvent;

  ngOnInit() {

  }

  constructor(public changeDetector: ChangeDetectorRef) {
  }

   @HostListener('document:keydown', ['$event']) onKeydownHandler(event: KeyboardEvent) {
    if (event.ctrlKey && event.shiftKey && event.keyCode === 49) {
      console.log('ok');
      this.activate();
    }
  }

  @HostListener('document:keydown.escape', ['$event']) onKeydownEscapeHandler(event: KeyboardEvent) {
    if (!this.active) {
      return;
    }
    this.deactivate();
  }


  @HostListener('mousemove', ['$event']) onMouseMove(event) {

    if (!this.active) {
        return;
    }

    if (!this.canvasStatus.drawingElement) {
      return;
    }

    const point = new Point(event.clientX, event.clientY);

    if (this.canvasStatus.drawingElement.type === CanvasElementType.LINE) {
      this.canvasStatus.drawingElement.points.push(point);
    }

    if (this.canvasStatus.drawingElement) {
      const currenttime = new Date().getTime();
      if (currenttime - this.canvasStatus.lastDrawTime > 40) {
        this.canvasStatus.lastDrawTime = currenttime;
      } else {
        return;
      }
      this.canvasUpdateLine();
    }
  }

  @HostListener('mousedown', ['$event']) onMouseDown(event: MouseEvent) {

    if (!this.active) {
      this.activate();
      return;
    }

    this.canvasStatus.line = true;
    this.canvasStatus.drawingElement = new MyCanvasElement();
    this.canvasStatus.drawingElement.type = CanvasElementType.LINE;
    this.canvasStatus.drawingElement.points = [new Point(event.clientX, event.clientY)];
  }

  @HostListener('mouseup', ['$event']) onMouseUp(event) {

    if (!this.active) {
        return;
    }

    if (!this.canvasStatus.drawingElement) {
      return;
    }

    this.canvasStatus.elements.push(this.canvasStatus.drawingElement);
    this.canvasStatus.drawingElement = null;
  }


  feedbackClasses() {
    return {
      'hidden': !this.button,
    };
  }

  activate() {

    if (this.active) {
      return;
    }
    this.active = true;
    this.canvasStatus = new CanvasStatus();

    // creo lo screenshot senza l'etichetta del feedback
    this.button = false;
    this.changeDetector.detectChanges();

    // enhancements
    const enhancements = this.doCanvasEnhancements();

    // produco il canvas
    html2canvas(document.querySelector('body'), { 'y':  window.scrollY, 'height': window.innerHeight}).then(canvas => {

      this.canvasStatus.canvas = canvas;

      this.canvasDrawBorders();

      document.querySelector('#shot').appendChild((<HTMLElement>canvas));

      this.restoreCanvasEnhancements(enhancements);

    });

    // attivo la modalità menu
    this.menu = true;
    this.changeDetector.detectChanges();

  }

  /**
   * Prepare il DOM per l'html 2 canvas.
   */
  private doCanvasEnhancements(): any {

    // oscuro la scroll bar del body
    const scrollBarOffset = this.obscureBodyScrollBar();

    // aggiustamenti (ex select2 aperta)
    this.adjustmentsAfterObscuration(scrollBarOffset);

    const hoveredElements = [];
    $('tr:hover').each(function() {
      $(this).addClass('hovered');
      hoveredElements.push(this);
    });

    return {
      'hoveredElements': hoveredElements
    };
  }

  /**
   * Ripristina il DOM allo stato iniziale.
   * @param enhancements
   */
  private restoreCanvasEnhancements(enhancements: any) {

      // ripristino hovered
      enhancements.hoveredElements.forEach((hovered) => {
        $(hovered).removeClass('hovered');
      });

      // ripristino body overflow
      $('body').css('overflow', 'visible');
  }

  collapseMenu() {
    this.menuCollapsed = true;
  }


  /**
   * Funzione che oscura la scroll bar del body.
   * Ritorna l'offset risultante da tale rimozione.
   */
  private obscureBodyScrollBar(): number {

    // #ace-container id che identifica un elements che sicuramente
    // è affetto dalla rimozione della scrollbar.
    // scrivere un test che verifica l'esistenza di quel elements.
    const aceContainer = document.querySelector('#ace-container');
    const before: ClientRect = aceContainer.getBoundingClientRect();
    $('body').css('overflow', 'hidden');
    const after: ClientRect = aceContainer.getBoundingClientRect();
    return after.left - before.left;
  }

  /**
   * L'oscurazione della scrollbar non si ripercuote sugli elementi
   * fuori dall'ace-container. Ex select2.
   * @param offset
   */
  private adjustmentsAfterObscuration(offset: number) {
    const $span = $('body > span');
    if ($span.length === 1) {
      const left = $span.css('left');
      const newValue = (parseInt(left.replace(/px/, "")) + offset) + 'px';
      $span.css('left', newValue);
    }
  }


  deactivate() {

    const shot = document.getElementById('shot');
    while (shot.firstChild) {
      shot.removeChild(shot.firstChild);
    }

    // reset
    this.active = false;
    this.button = true;
    this.menu = false;
    this.menuCollapsed = false;
    this.drawing = false;      // <- mouse down
  }


  private canvasUpdateLine() {

    const c = this.canvasStatus.canvas.getContext('2d');

    // Rect
    // c.fillStyle = 'blue';
    // c.fillRect(300, 100, 100, 100);
    // c.fillStyle = 'grey';
    // c.fillRect(300, 400, 100, 100);

    //  Line
    if (this.canvasStatus.drawingElement.points.length < 2) {
      return;
    }
    c.beginPath();
    let started = false;

    this.canvasStatus.drawingElement.points.forEach(point => {
      if (started = false) {
        c.moveTo(this.canvasStatus.drawingElement.points[0].x,
          this.canvasStatus.drawingElement.points[0].y);
        started = true;
      } else {
        c.lineTo(point.x, point.y);
      }
    });

    c.strokeStyle = this.canvasStatus.color;
    c.lineWidth = 5;
    c.stroke();
  }

  private canvasDrawBorders() {

    const c = this.canvasStatus.canvas.getContext('2d');

    c.beginPath();
    c.moveTo(0, 0);
    c.lineTo(this.canvasStatus.canvas.width, 0);
    c.lineTo(this.canvasStatus.canvas.width, $(window).height() - 2);
    c.lineTo(0, $(window).height() - 2);
    c.lineTo(0, 0);
    c.strokeStyle = 'darkgrey';
    c.lineWidth = 5;
    c.stroke();
  }

}




export class Point {
  constructor(public x: number, public y: number) {
  }
}

export enum CanvasElementType {
  LINE,
  EVIDENCE_RECTANGLE,
  BLACK_RECTANGLE,
  ARROW
}

export class MyCanvasElement {
  public color;
  public type: CanvasElementType;

  public points: Point[];
}

export class CanvasStatus {
  lastDrawTime = new Date().getTime();
  color = 'black';
  evidenceRectangle = false;
  blackRectangle = false;
  line = false;
  drawingElement: MyCanvasElement;
  elements: MyCanvasElement[] = [];
  canvas: HTMLCanvasElement;
}
