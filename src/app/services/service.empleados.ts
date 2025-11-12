import { Injectable } from "@angular/core";
import { HttpClient, HttpHeaders } from "@angular/common/http";
import { Observable } from "rxjs";
import { environment } from "../../environments/environment.development";
import { Empleado } from "../models/empleado";

@Injectable()
export class ServiceEmpleados {
    constructor(private _http: HttpClient) {}

    getEmpleados(): Observable<Array<Empleado>> {
        let request = "api/Empleados/Subordinados";
        let url = environment.urlEmpleados + request;

        return this._http.get<Array<Empleado>>(url);
    }
}