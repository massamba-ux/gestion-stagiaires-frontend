import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BilanFinalService } from '../../../core/services/bilan-final.service';
import { BilanFinal } from '../../../core/models/bilan-final.model';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-bilan-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: './bilan-detail.html',
  styleUrls: ['./bilan-detail.scss']
})
export class BilanDetailComponent implements OnInit {
  bilan?: BilanFinal;
  id!: number;

  constructor(private route: ActivatedRoute, private router: Router, private service: BilanFinalService) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(this.id).subscribe(b => this.bilan = b);
  }

  validate(role: 'chefService' | 'chefDepartement'|'admin') {
    if (confirm(`Voulez-vous valider ce bilan pour ${role === 'chefService' ? 'Chef de Service' : role === 'chefDepartement' ? 'Chef de Département' : 'admin'} ?`)) {
      this.service.validate(this.id, role).subscribe(b => this.bilan = b);
    }
  }
}
