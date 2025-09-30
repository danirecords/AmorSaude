import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { ClinicService } from '../../core/services/clinic.service';

@Component({
  selector: 'app-clinic-view',
  template: `
  <div class="p-4 max-w-lg mx-auto">
    <h2 class="text-xl font-bold mb-4">Detalhes da Clínica</h2>
    <div *ngIf="clinic">
      <p><strong>Razão Social:</strong> {{ clinic.razao_social }}</p>
      <p><strong>Nome Fantasia:</strong> {{ clinic.nome_fantasia }}</p>
      <p><strong>CNPJ:</strong> {{ clinic.cnpj }}</p>
      <p><strong>Regional:</strong> {{ clinic.regional.name }}</p>
      <p><strong>Ativa:</strong> {{ clinic.ativa ? 'Sim' : 'Não' }}</p>
      <p><strong>Especialidades:</strong> {{ clinic.specialties.map(s => s.name).join(', ') }}</p>
    </div>
  </div>
  `
})
export class ClinicViewComponent implements OnInit {
  clinic: any;

  constructor(private route: ActivatedRoute, private clinicService: ClinicService) {}

  ngOnInit() {
    const id = this.route.snapshot.params['id'];
    this.clinicService.get(id).subscribe(data => this.clinic = data);
  }
}