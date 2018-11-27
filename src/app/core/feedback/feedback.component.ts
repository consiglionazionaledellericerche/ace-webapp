import { Component, OnInit, HostListener, ChangeDetectorRef } from '@angular/core';
import { Subject } from 'rxjs';
import { debounceTime } from 'rxjs/operators';
import * as html2canvas from 'html2canvas';

@Component({
  selector: 'app-feedback',
  template: `
  <div [ngClass]="feedbackClasses()">
    <i class="fa fa-camera" (click)="snapshot()"></i> Feedback
  </div>
  <div id="shot"></div>
  `
})
export class FeedbackComponent implements OnInit {

  snapshotMode = false;

  drawingline = false;

  lastdraw = new Date().getTime();



  canvas: HTMLCanvasElement;

  // subject = new Subject<any>();

  points: Point[] = [];

  constructor(public changeDetector: ChangeDetectorRef) {
  }

  snapshot() {
      if (this.canvas) {
          return;
      }
        this.buildHtmlCanvas();
  }

  @HostListener('mousemove', ['$event']) onMouseMove(event) {

    if (!this.snapshotMode) {
        return;
    }

    const point = new Point(event.clientX, event.clientY);
    this.points.push(point);

    if (this.drawingline) {
      const currenttime = new Date().getTime();
      if (currenttime - this.lastdraw > 40) {
        this.lastdraw = currenttime;
      } else {
        return;
      }
      this.updateCanvas();
    }
  }

  @HostListener('mousedown', ['$event']) onMouseDown(event: MouseEvent) {

    if (!this.snapshotMode) {
        return;
    }

    console.log('Down');
    this.drawingline = true;
    const point = new Point(event.clientX, event.clientY);
    this.points = [];
    this.points.push(point);
    // this.subject.next(event);
  }

  @HostListener('mouseup', ['$event']) onMouseUp(event) {

    if (!this.snapshotMode) {
        return;
    }

    this.drawingline = false;

    // this.buildHtmlCanvas();
  }



  // rects = [c.fillRect(100, 100, 100, 100)];

  ngOnInit() {

    // this.subject.pipe(debounceTime(20)).subscribe((data) => {
    //   console.log(data);
    //   this.printCanvas();
    // });

    // this.printCanvas();

  }

  private updateCanvas() {

    // this.canvas = document.querySelector('#shot');

    const c = this.canvas.getContext('2d');

    // Rect
    // c.fillStyle = 'blue';
    // c.fillRect(300, 100, 100, 100);
    // c.fillStyle = 'grey';
    // c.fillRect(300, 400, 100, 100);

    //  Line

    if (this.points.length < 2) {
      return;
    }
    c.beginPath();
    let started = false;

    this.points.forEach(point => {
      if (started = false) {
        c.moveTo(this.points[0].x, this.points[0].y);
        started = true;
      } else {
        c.lineTo(point.x, point.y);
      }
    });

    c.strokeStyle = 'green';
    c.stroke();
  }

  private buildHtmlCanvas() {

    debugger;
    // il tasto feedback sparisce
    this.snapshotMode = true;
    this.changeDetector.detectChanges();
    html2canvas(document.querySelector('body')).then(canvas => {
        debugger;
      this.canvas = canvas;
      const el = (<HTMLElement>canvas);
      el.classList.add('shot');
      document.querySelector('#shot').appendChild(el);
      // document.body.appendChild(el);
    });
  }

  public feedbackClasses() {
    return {
        'feedback': true,
        'hidden': this.snapshotMode
    };
  }



}




export class Point {
  constructor(public x: number, public y: number) {
  }
}
