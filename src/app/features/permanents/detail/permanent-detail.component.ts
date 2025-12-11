import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { PermanentService } from '../../../core/services/permanent.service';
import { Permanent } from '../../../core/models/permanent.model';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-permanent-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, MatButtonModule],
  templateUrl: `./permanent-detail.html`,
  styleUrls: ['./permanent-detail.scss']
})
export class PermanentDetailComponent implements OnInit {
  permanent?: Permanent;
  id!: number;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private service: PermanentService
  ) {}

  ngOnInit() {
    this.id = Number(this.route.snapshot.paramMap.get('id'));
    this.service.getById(this.id).subscribe(p => this.permanent = p);
  }

  edit() { this.router.navigate(['/permanents/edit', this.permanent?.id]); }

  delete() {
    if (confirm('Voulez-vous supprimer ce permanent ?')) {
      this.service.delete(this.id).subscribe(() => {
        alert('Permanent supprimé !');
        this.router.navigate(['/permanents']);
      });
    }
  }
}
