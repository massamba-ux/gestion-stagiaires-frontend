import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { EvaluationService } from '../../../core/services/evaluation.service';
import { Evaluation } from '../../../core/models/evaluation.model';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-evaluation-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: `./evaluation-detail.html`,
  styleUrls: ['./evaluation-detail.scss']
})
export class EvaluationDetailComponent implements OnInit {
  evaluation?: Evaluation;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: EvaluationService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(this.id).subscribe(e => this.evaluation = e);
  }

  edit() { this.router.navigate(['/evaluations/edit', this.evaluation?.id]); }

  delete() {
    if (confirm("Voulez-vous supprimer cette évaluation ?")) {
      this.service.delete(this.id).subscribe(() => {
        alert('Évaluation supprimée !');
        this.router.navigate(['/evaluations']);
      });
    }
  }
}
