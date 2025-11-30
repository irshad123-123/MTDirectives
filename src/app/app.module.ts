import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';

import { AppComponent } from './app.component';
import { HighlightDirective } from './shared/directive/highlight.directive';
import { HighlightDirective1 } from './shared/directive/highlight.directive';
import { HighlightDirective2 } from './shared/directive/highlight.directive';
import { HighlightDirective3 } from './shared/directive/highlight.directive';
import { HighlightDirective4 } from './shared/directive/highlight.directive';
import { LowercaseDirective } from './shared/directive/lowercase.directive';
import { UppercaseDirective } from './shared/directive/uppercase.directive';
import { CreditCardDirective } from './shared/directive/credit-card.directive';

@NgModule({
  declarations: [
    AppComponent,
    HighlightDirective,
    HighlightDirective1,
    HighlightDirective2,
    HighlightDirective3,
    HighlightDirective4,
    LowercaseDirective,
    UppercaseDirective,
    CreditCardDirective
  ],
  imports: [
    BrowserModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
