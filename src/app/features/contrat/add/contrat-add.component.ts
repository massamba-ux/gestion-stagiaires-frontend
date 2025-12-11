import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { ContratService } from '../../../core/services/contrat.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-contrat-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: `./contrat-add.html`,
  styleUrls: ['./contrat-add.scss']
})
export class ContratAddComponent implements OnInit {
  form = this.fb.nonNullable.group({
  stagiaireId: [0, Validators.required],
  type: ['', Validators.required],
  dateDebut: ['', Validators.required],
  dateFin: ['', Validators.required],
});


  isEdit = false;
  contratId?: number;

  constructor(
    private fb: FormBuilder,
    private service: ContratService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.contratId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.contratId) {
      this.isEdit = true;
      this.service.getById(this.contratId).subscribe(c => this.form.patchValue(c));
    }
  }

  onSubmit() {
    if (this.form.valid) {
      const data = this.form.value;
      if (this.isEdit && this.contratId) {
        this.service.update(this.contratId, data).subscribe(() => {
          alert('Contrat mis à jour !');
          this.router.navigate(['/contrats']);
        });
      } else {
        this.service.create(data).subscribe(() => {
          alert('Contrat ajouté !');
          this.router.navigate(['/contrats']);
        });
      }
    }
  }
}
