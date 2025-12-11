import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { EvaluationService } from '../../../core/services/evaluation.service';
import { Evaluation } from '../../../core/models/evaluation.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-evaluation-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatFormFieldModule, MatInputModule, MatButtonModule
  ],
  templateUrl: `./evaluation-list.html`,
  styleUrls: ['./evaluation-list.scss']
})
export class EvaluationListComponent implements OnInit {
  displayedColumns: string[] = ['affectationId','mois','qualite','autonomie','espritEquipe','actions'];
  dataSource = new MatTableDataSource<Evaluation>([]);
  filterValue = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private service: EvaluationService) {}

  ngOnInit() {
    this.service.getAll().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter() { this.dataSource.filter = this.filterValue.trim().toLowerCase(); }

  delete(id: number) {
    if (confirm('Voulez-vous supprimer cette évaluation ?')) {
      this.service.delete(id).subscribe(() => {
        this.dataSource.data = this.dataSource.data.filter(e => e.id !== id);
        alert('Évaluation supprimée !');
      });
    }
  }
}
