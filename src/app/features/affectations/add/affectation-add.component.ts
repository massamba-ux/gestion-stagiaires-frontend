import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { AffectationService } from 'app/core/services/affectation.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Affectation } from '@app/core/models/affectation.model';

@Component({
  selector: 'app-affectation-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  styleUrls: ['./affectation-add.scss'],
  templateUrl: './affectation-add.html'
})
export class AffectationAddComponent implements OnInit {
  form = this.fb.group({
  stagiaireId: this.fb.control<number | null>(null, Validators.required),
  contratId: this.fb.control<number | null>(null, Validators.required),
  serviceId: this.fb.control<number | null>(null, Validators.required),
  chefServiceId: this.fb.control<number | null>(null, Validators.required),
  dateDebut: this.fb.control<string | null>(null, Validators.required),
  dateFin: this.fb.control<string | null>(null, Validators.required),
});

  isEdit = false;
  affectationId?: number;

  constructor(
    private fb: FormBuilder,
    private service: AffectationService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.affectationId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.affectationId) {
      this.isEdit = true;
      this.service.getById(this.affectationId).subscribe(a => this.form.patchValue(a));
    }
  }

  onSubmit() {
  if (this.form.valid) {
    const raw = this.form.value;

    const data: Affectation = {
      stagiaireId: Number(raw.stagiaireId),
      contratId: Number(raw.contratId),
      serviceId: Number(raw.serviceId),
      chefServiceId: Number(raw.chefServiceId),
      dateDebut: raw.dateDebut!,
      dateFin: raw.dateFin!,
    };

    if (this.isEdit && this.affectationId) {
      this.service.update(this.affectationId, data).subscribe(() => {
        alert('Affectation mise à jour !');
        this.router.navigate(['/affectations']);
      });
    } else {
      this.service.create(data).subscribe(() => {
        alert('Affectation ajoutée !');
        this.router.navigate(['/affectations']);
      });
    }
  }
}
}
