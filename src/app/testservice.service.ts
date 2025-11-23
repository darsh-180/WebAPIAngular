import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
export interface WebAPI_Tab {
  Id:number;
  Name:string;
  Age:number;
  mark:number;
}
const endpoint="http://localhost:51878/api/API/";

@Injectable({
  providedIn: 'root'
})
export class TestserviceService {

  constructor(private http:HttpClient) { }

  addwebApiTab(student:any): Observable<any> {
    return this.http.post(endpoint + 'postwebAPI_Tab',student)
  }

  getAllWebapiTabs():Observable<any> {
    return this.http.get<WebAPI_Tab>(endpoint+'getwebAPI_Tab');
  }
  deleteWebApiTab(id:number):Observable<any>{
    return this.http.delete<WebAPI_Tab>(endpoint + 'deletewebAPI_Tab/' + id);
  }
  getWebApiTab(id:number):Observable<any>{
    return this.http.get<WebAPI_Tab>(endpoint +'getwebAPI_Tab/'+ id)
  }
  updateWebApiTab(id:number,student:WebAPI_Tab):Observable<any>{
    return this.http.put<WebAPI_Tab>(endpoint + 'editwebAPI_Tab/' + id,student);
  }
}
