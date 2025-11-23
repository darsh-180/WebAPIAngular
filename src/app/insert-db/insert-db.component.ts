import { Component,input,Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TestserviceService } from '../testservice.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-insert-db',
  imports: [FormsModule],
  templateUrl: './insert-db.component.html',
  styleUrl: './insert-db.component.css'
})
export class InsertDBComponent {
  @Input() studentData={Name:'',Age:0,mark:0};
  constructor(private rest:TestserviceService,private router:Router) {}
  ngOnInit():void {

  }
AddStudentData(): void{
  this.rest.addwebApiTab(this.studentData).subscribe((result)=> {
    this.router.navigate(['/AllDetails']);
  
  }, (err)=>{
    console.log(err);
  });
}

}
