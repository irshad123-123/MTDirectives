import { Directive, ElementRef, EventEmitter, HostListener, Output, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appUppercase]'
})
export class UppercaseDirective {

  constructor(private _eleRef : ElementRef, private _render : Renderer2) { }
  @Output() emitInfo : EventEmitter<string> = new EventEmitter()
  @HostListener('keyup')
  onUpperCase(){
    let val : string = this._render.selectRootElement(this._eleRef.nativeElement as HTMLInputElement).value
    this._render.selectRootElement(this._eleRef.nativeElement as HTMLInputElement).value = val.toUpperCase()
    console.log(val);
    this.emitInfo.emit(val)
  }
}
