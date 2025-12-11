import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { ContratService } from '../../../core/services/contrat.service';
import { Contrat } from '../../../core/models/contrat.model';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-contrat-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: `./contrat-detail.html`,
  styleUrls: ['./contrat-detail.scss']
})
export class ContratDetailComponent implements OnInit {
  contrat?: Contrat;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: ContratService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(this.id).subscribe(c => this.contrat = c);
  }

  edit() { this.router.navigate(['/contrats/edit', this.contrat?.id]); }

  delete() {
    if (confirm('Voulez-vous supprimer ce contrat ?')) {
      this.service.delete(this.id).subscribe(() => {
        alert('Contrat supprimé !');
        this.router.navigate(['/contrats']);
      });
    }
  }
}
