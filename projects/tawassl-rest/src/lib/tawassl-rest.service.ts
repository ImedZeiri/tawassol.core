import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { of } from 'rxjs/internal/observable/of';

@Injectable({
  providedIn: 'root'
})
export class TawasslRestService {

  constructor() { }

  initialTest() : Observable<Number>{
    return    of(1, 2, 3);

  }


  
}
