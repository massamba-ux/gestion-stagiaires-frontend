import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { StagiaireService } from 'app/core/services/stagiaire.service';
import { Stagiaire } from 'app/core/models/stagiaire.model';

@Component({
  selector: 'app-stagiaire-detail',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: `./stagiaire-detail.html`,
  styleUrls: ['./stagiaire-detail.scss']
})
export class StagiaireDetailComponent implements OnInit {
  stagiaire?: Stagiaire;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private stagiaireService: StagiaireService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.stagiaireService.getById(this.id).subscribe(data => this.stagiaire = data);
  }

  edit() {
  this.router.navigate(['/stagiaires/edit', this.stagiaire?.id]);
}


  delete() {
    if (confirm('Voulez-vous supprimer ce stagiaire ?')) {
      this.stagiaireService.delete(this.id).subscribe(() => {
        alert('Stagiaire supprimé !');
        this.router.navigate(['/stagiaires']);
      });
    }
  }
}
