// import { Component } from '@angular/core';
import { Routes } from '@angular/router';
import { InsertDBComponent } from './insert-db/insert-db.component';
import { SelectAllDetailsComponent } from './select-all-details/select-all-details.component';
import { SelectDetailsIdComponent } from './select-details-id/select-details-id.component';
import { EditDetailsComponent } from './edit-details/edit-details.component';

export const routes: Routes = [
     {path:'',component:SelectAllDetailsComponent},
    {path:'ins',component:InsertDBComponent},
     {path:'AllDetails',component:SelectAllDetailsComponent},
     {path:'delete/:id',component:SelectAllDetailsComponent},
     {path:'select-details-id/:id',component:SelectDetailsIdComponent},
     {path:'editdetails/:id',component:EditDetailsComponent}
];

