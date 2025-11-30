import { Directive, ElementRef, HostListener, OnInit, Renderer2 } from '@angular/core';

@Directive({
  selector: '[appCreditCard]'
})
export class CreditCardDirective implements OnInit {

  constructor(private _eleRef : ElementRef, private _render : Renderer2) { }

  ngOnInit(): void {
    
  }

  @HostListener('keyup', ['$event'])
  cardValidate(eve : Event){
    let InputControl = eve.target as HTMLInputElement
    this.createErrorContainer(InputControl)
    let val : string = InputControl.value.replace(/\s+/g, '')
    console.log(val, val.length);
    if(val.length > 16){
      val = val.substring(0, 16)
    }
  

  if(/[^\d]/.test(val)){
      InputControl.nextElementSibling?.classList.remove('d-none')
    }else{
      InputControl.nextElementSibling?.classList.add('d-none')
    }

    val = this.formatData(val)
    InputControl.value = val
    console.log(val);
  }

    formatData(data : String){
      let chankedArr : Array<string>= []
      for(let i=0; i<data.length; i+=4){
        chankedArr.push(data.slice(i, i+4))
      }
      return chankedArr.join(" ")
    }
    
    createErrorContainer(control : HTMLInputElement){
      let strong  = document.createElement('strong')
      strong.className = 'd-none text-danger'
      strong.innerText = 'plz enter valid number !!!'
      control.parentElement?.append(strong)
    }
}
