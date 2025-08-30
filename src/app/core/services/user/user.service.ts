import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import { NewUserDto, UserDto } from 'src/app/data/model/model';
import { environment } from 'src/environments/environment';

const baseUrl = environment.API_GATEWAY + '/v1/users';

@Injectable({
    providedIn: 'root'
})
export class UserService {

    constructor(
        private http: HttpClient
    ) { }

    getMe(): Observable<UserDto> {
        return this.http.get<UserDto>(`${baseUrl}/me`);
    }

    update(dto:NewUserDto, userId:number):Observable<UserDto>{
      return this.http.put<UserDto>(`${baseUrl}/${userId}`, dto);
    }

}
