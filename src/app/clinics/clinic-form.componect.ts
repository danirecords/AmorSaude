import { Component, OnInit } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ClinicService } from '../../core/services/clinic.service';
import { Router, ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-clinic-form',
  template: `
  <div class="p-4 max-w-lg mx-auto">
    <h2 class="text-xl font-bold mb-4">{{ isEdit ? 'Editar' : 'Criar' }} Clínica</h2>
    <form [formGroup]="form" (ngSubmit)="onSubmit()">

      <mat-form-field class="w-full mb-2">
        <input matInput placeholder="Razão Social" formControlName="razao_social">
      </mat-form-field>

      <mat-form-field class="w-full mb-2">
        <input matInput placeholder="Nome Fantasia" formControlName="nome_fantasia">
      </mat-form-field>

      <mat-form-field class="w-full mb-2">
        <input matInput placeholder="CNPJ" formControlName="cnpj">
      </mat-form-field>

      <mat-form-field class="w-full mb-2">
        <mat-select placeholder="Regional" formControlName="regional_id">
          <mat-option *ngFor="let r of regionals" [value]="r.id">{{ r.name }}</mat-option>
        </mat-select>
      </mat-form-field>

      <mat-checkbox formControlName="ativa">Ativa</mat-checkbox>

      <div class="mt-4">
        <button mat-raised-button color="primary" type="submit" [disabled]="form.invalid">
          {{ isEdit ? 'Atualizar' : 'Criar' }}
        </button>
      </div>
    </form>
  </div>
  `
})
export class ClinicFormComponent implements OnInit {
  form = this.fb.group({
    razao_social: ['', Validators.required],
    nome_fantasia: ['', Validators.required],
    cnpj: ['', Validators.required],
    regional_id: ['', Validators.required],
    ativa: [true]
  });
  regionals: any[] = [];
  isEdit = false;
  id!: number;

  constructor(private fb: FormBuilder, private clinicService: ClinicService,
              private router: Router, private route: ActivatedRoute) {}

  ngOnInit() {
    // carregar regionais
    this.clinicService.listRegionals().subscribe(r => this.regionals = r);

    this.id = this.route.snapshot.params['id'];
    if (this.id) {
      this.isEdit = true;
      this.clinicService.get(this.id).subscribe(data => this.form.patchValue(data));
    }
  }

  onSubmit() {
    if (this.form.valid) {
      if (this.isEdit) {
        this.clinicService.update(this.id, this.form.value).subscribe(() => this.router.navigate(['/clinics']));
      } else {
        this.clinicService.create(this.form.value).subscribe(() => this.router.navigate(['/clinics']));
      }
    }
  }
}