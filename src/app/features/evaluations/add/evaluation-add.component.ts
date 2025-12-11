import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import { EvaluationService } from '../../../core/services/evaluation.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { Evaluation } from '@app/core/models/evaluation.model';

@Component({
  selector: 'app-evaluation-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: `./evaluation-add.html`,
  styleUrls: ['./evaluation-add.scss'],
})
export class EvaluationAddComponent implements OnInit {
 form = this.fb.group({
  affectationId: [0, Validators.required],
  mois: ['', Validators.required],
  qualite: [0, [Validators.required, Validators.min(0), Validators.max(20)]],
  autonomie: [0, [Validators.required, Validators.min(0), Validators.max(20)]],
  espritEquipe: [0, [Validators.required, Validators.min(0), Validators.max(20)]],
  commentaire: ['']
});
  isEdit = false;
  evaluationId?: number;

  constructor(
    private fb: FormBuilder,
    private service: EvaluationService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.evaluationId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.evaluationId) {
      this.isEdit = true;
      this.service.getById(this.evaluationId).subscribe(e => this.form.patchValue(e));
    }
  }

 onSubmit() {
  if (this.form.valid) {
    const raw = this.form.value;

    const data: Partial<Evaluation> = {
      affectationId: raw.affectationId ? Number(raw.affectationId) : null,
      mois: raw.mois,
      qualite: raw.qualite ? Number(raw.qualite) : null,
      autonomie: raw.autonomie ? Number(raw.autonomie) : null,
      espritEquipe: raw.espritEquipe ? Number(raw.espritEquipe) : null,
      commentaire: raw.commentaire ?? null
    };

    if (this.isEdit && this.evaluationId) {
      this.service.update(this.evaluationId, data).subscribe(() => {
        alert('Évaluation mise à jour !');
        this.router.navigate(['/evaluations']);
      });
    } else {
      this.service.create(data).subscribe(() => {
        alert('Évaluation ajoutée !');
        this.router.navigate(['/evaluations']);
      });
    }
  }
}
}