import { Component, OnInit } from '@angular/core';
import { ServiceEmpleados } from '../../services/service.empleados';
import { Empleado } from '../../models/empleado';


@Component({
  selector: 'app-subordinado-component',
  standalone: false,
  templateUrl: './subordinado-component.html',
  styleUrl: './subordinado-component.css',
})
export class SubordinadoComponent implements OnInit {
  public empleados!: Array<Empleado>;

  constructor(private _service: ServiceEmpleados) {}

  loadEmpleados(): void {
    this._service.getEmpleados().subscribe(response => {
      this.empleados = response;
    })
  }

  ngOnInit(): void {
    this.loadEmpleados();
  }
}
