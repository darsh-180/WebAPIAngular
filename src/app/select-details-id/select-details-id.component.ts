import { Component } from '@angular/core';
import { TestserviceService,WebAPI_Tab } from '../testservice.service';
import { Router,ActivatedRoute } from '@angular/router';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-select-details-id',
  imports: [CommonModule,RouterModule],
  templateUrl: './select-details-id.component.html',
  styleUrl: './select-details-id.component.css'
})
export class SelectDetailsIdComponent {
student:WebAPI_Tab | undefined;
id:number=0;
constructor(public rest:TestserviceService,private route:ActivatedRoute,private router:Router){}
ngOnInit():void{
  var paramId=this.route.snapshot.paramMap.get("id");  // id get from the query string or url
  if(paramId !== null && paramId!==undefined){
    this.id=+paramId;
  }
this.rest.getWebApiTab(this.id).subscribe(
  (data:WebAPI_Tab) => this.student={...data}
);
}
}
