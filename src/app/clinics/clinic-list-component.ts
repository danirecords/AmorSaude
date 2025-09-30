import { Component, OnInit, ViewChild } from '@angular/core';
import { ClinicService } from '../../core/services/clinic.service';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';

@Component({
  selector: 'app-clinic-list',
  template: `
  <div class="p-4">
    <h2 class="text-2xl font-bold mb-4">Clínicas</h2>

    <mat-form-field class="w-full mb-4">
      <input matInput placeholder="Buscar" (keyup)="applyFilter($event)">
    </mat-form-field>

    <table mat-table [dataSource]="dataSource" class="min-w-full">

      <!-- Razão Social -->
      <ng-container matColumnDef="razao_social">
        <th mat-header-cell *matHeaderCellDef> Razão Social </th>
        <td mat-cell *matCellDef="let element"> {{element.razao_social}} </td>
      </ng-container>

      <!-- Nome Fantasia -->
      <ng-container matColumnDef="nome_fantasia">
        <th mat-header-cell *matHeaderCellDef> Nome Fantasia </th>
        <td mat-cell *matCellDef="let element"> {{element.nome_fantasia}} </td>
      </ng-container>

      <!-- Regional -->
      <ng-container matColumnDef="regional">
        <th mat-header-cell *matHeaderCellDef> Regional </th>
        <td mat-cell *matCellDef="let element"> {{element.regional.name}} </td>
      </ng-container>

      <!-- Ações -->
      <ng-container matColumnDef="actions">
        <th mat-header-cell *matHeaderCellDef> Ações </th>
        <td mat-cell *matCellDef="let element">
          <button mat-button color="primary" [routerLink]="['/clinics/view', element.id]">Visualizar</button>
          <button mat-button color="accent" [routerLink]="['/clinics/edit', element.id]">Editar</button>
        </td>
      </ng-container>

      <tr mat-header-row *matHeaderRowDef="displayedColumns"></tr>
      <tr mat-row *matRowDef="let row; columns: displayedColumns;"></tr>

    </table>

    <mat-paginator [pageSize]="5"></mat-paginator>
  </div>
  `
})
export class ClinicListComponent implements OnInit {
  displayedColumns: string[] = ['razao_social', 'nome_fantasia', 'regional', 'actions'];
  dataSource = new MatTableDataSource<any>([]);
  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private clinicService: ClinicService) {}

  ngOnInit() {
    this.clinicService.list().subscribe(data => {
      this.dataSource.data = data.data; // assuming backend returns paginated `data`
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter(event: Event) {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();
  }
}