import { Directive, ElementRef, HostBinding, HostListener, Input, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appHighlight]'
})
export class HighlightDirective implements OnInit {

  constructor(private _eleRef: ElementRef, private _render: Renderer2) { }
  ngOnInit(): void {
    this._render.addClass(this._eleRef.nativeElement, 'alert')
    this._render.addClass(this._eleRef.nativeElement, 'alert-success')
    setTimeout(() => {
      this._render.addClass(this._eleRef.nativeElement, 'alert')
      this._render.addClass(this._eleRef.nativeElement, 'alert-danger')
    }, 3000)
  }
}
@Directive({
  selector: '[appHighlight1]'
})
export class HighlightDirective1 implements OnInit {
  constructor(private _eleRef: ElementRef, private _render: Renderer2) { }
  ngOnInit(): void {
    this._render.addClass(this._eleRef.nativeElement, 'alert')
    this._render.addClass(this._eleRef.nativeElement, 'alert-warning')
    setTimeout(() => {
      this._render.addClass(this._eleRef.nativeElement, 'alert')
      this._render.addClass(this._eleRef.nativeElement, 'alert-success')
    }, 3000)
  }
}

@Directive({
  selector: '[appHighlight2]'
})
export class HighlightDirective2 implements OnInit {
  constructor(private _eleRef: ElementRef, private _render: Renderer2) { }
  ngOnInit(): void {
    this._render.setStyle(this._eleRef.nativeElement, 'border', '5px solid red')
    setTimeout(() => {
      this._render.removeStyle(this._eleRef.nativeElement, 'border')
      this._render.setStyle(this._eleRef.nativeElement, 'border', '2px dashed blue')
      this._render.setStyle(this._eleRef.nativeElement, 'padding', '10px')
    }, 3000)
  }
}

@Directive({
  selector: '[appHighlight3]'
})
export class HighlightDirective3 implements OnInit {
  constructor(private _eleRef: ElementRef, private _render: Renderer2) { }
  ngOnInit(): void {
    this._render.addClass(this._eleRef.nativeElement, 'bg-info')
    this._render.setStyle(this._eleRef.nativeElement, 'padding', '10px')
    this._render.addClass(this._eleRef.nativeElement, 'rounded')
  }
}
@Directive({
  selector: '[appHighlight4]'
})
export class HighlightDirective4 implements OnInit {

  @Input() defaultColor: string = 'blue';
    @Input() hoverColor: string = 'orange';
    @HostBinding('style.background-color')
    bgColor = this.defaultColor
  constructor(private _eleRef: ElementRef, private _render: Renderer2) { }
  ngOnInit(): void {
    this.bgColor = this.defaultColor
    this._render.setStyle(this._eleRef.nativeElement, 'color', 'black')
    this._render.setStyle(this._eleRef.nativeElement, 'padding', '10px')
    
  }

  @HostListener('mouseover')
onmouseover(){
  this.bgColor = this.hoverColor;
  this._render.setStyle(this._eleRef.nativeElement, 'border', '3px solid gray')
}
@HostListener('mouseout')
mouseout(){
  this.bgColor = this.defaultColor
  this._render.setStyle(this._eleRef.nativeElement, 'border', '3px solid black')
}
}

