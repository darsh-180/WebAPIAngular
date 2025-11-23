import { Component } from '@angular/core';
import { TestserviceService,WebAPI_Tab } from '../testservice.service';
import { Route, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
@Component({
  selector: 'app-select-all-details',
  imports: [FormsModule,CommonModule,RouterModule],
  templateUrl: './select-all-details.component.html',
  styleUrl: './select-all-details.component.css'
})
export class SelectAllDetailsComponent {
  Getdata:WebAPI_Tab[]=[];
  constructor(public details:TestserviceService,private router:Router){}

ngOnInit():void{
  this.GetAllDetails();
}

 GetAllDetails(): void{
    this.details.getAllWebapiTabs().subscribe((resp: any) => {
      this.Getdata = resp;
    });
  }

delete(id:number):void{
  this.details.deleteWebApiTab(id).subscribe(() => {
    this.GetAllDetails();
  }, (err) => {
    console.log(err);
  }
);
}



}
