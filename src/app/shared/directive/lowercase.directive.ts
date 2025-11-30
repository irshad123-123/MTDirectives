import { Directive, ElementRef, EventEmitter, HostListener, OnInit, Output, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appLowercase]'
})
export class LowercaseDirective implements OnInit {

  constructor(private _eleRef: ElementRef, private _render: Renderer2) { }
  @Output() eventEmit : EventEmitter<string>  = new EventEmitter()
  @HostListener('keyup')
  onClick() {
    let val: string = this._render.selectRootElement(this._eleRef.nativeElement as HTMLInputElement).value
    console.log(val);
    this._render.selectRootElement(this._eleRef.nativeElement as HTMLInputElement).value = val.toLowerCase()
    this.eventEmit.emit(val)
  }
  ngOnInit(): void {
  }

}
