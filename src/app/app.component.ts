import { Component } from '@angular/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.scss']
})
export class AppComponent {
  title = 'MTDirectives';

  str : string = ''
  onLower(msg : string){
    this.str = msg
  }
  str2 : string = ''
  onEmitInfo(msg : string){
    this.str2 = msg
  }
}
