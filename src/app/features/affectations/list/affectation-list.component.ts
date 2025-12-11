import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { AffectationService } from 'app/core/services/affectation.service';
import { Affectation } from 'app/core/models/affectation.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-affectation-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatFormFieldModule, MatInputModule, MatButtonModule
  ],
  templateUrl: './affectation-list.html',
  styleUrls: ['./affectation-list.scss']
})
export class AffectationListComponent implements OnInit {
  displayedColumns: string[] = ['stagiaireId','contratId','serviceId','chefServiceId','dateDebut','dateFin','actions'];
  dataSource = new MatTableDataSource<Affectation>([]);
  filterValue = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private service: AffectationService) {}

  ngOnInit() {
    this.service.getAll().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter() { this.dataSource.filter = this.filterValue.trim().toLowerCase(); }

  delete(id: number) {
    if (confirm('Voulez-vous supprimer cette affectation ?')) {
      this.service.delete(id).subscribe(() => {
        this.dataSource.data = this.dataSource.data.filter(a => a.id !== id);
        alert('Affectation supprimée !');
      });
    }
  }
}
