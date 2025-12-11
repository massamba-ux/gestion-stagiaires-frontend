import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { AffectationService } from 'app/core/services/affectation.service';
import { Affectation } from 'app/core/models/affectation.model';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-affectation-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: './affectation-detail.html',
  styleUrls: ['./affectation-detail.scss']
})
export class AffectationDetailComponent implements OnInit {
  affectation?: Affectation;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: AffectationService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(this.id).subscribe(a => this.affectation = a);
  }

  edit() { this.router.navigate(['/affectations/edit', this.affectation?.id]); }

  delete() {
    if (confirm("Voulez-vous supprimer cette affectation ?")) {
      this.service.delete(this.id).subscribe(() => {
        alert('Affectation supprimée !');
        this.router.navigate(['/affectations']);
      });
    }
  }
}
