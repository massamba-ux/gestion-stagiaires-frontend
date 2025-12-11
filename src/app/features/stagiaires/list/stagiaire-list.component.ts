import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { StagiaireService } from '../../../core/services/stagiaire.service';
import { Stagiaire } from '../../../core/models/stagiaire.model';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatButtonModule } from '@angular/material/button';
import { MatSortModule } from '@angular/material/sort';
import { MatTableDataSource } from '@angular/material/table';

@Component({
  selector: 'app-stagiaire-list',
  standalone: true,
  imports: [
    CommonModule,
    RouterModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatInputModule,
    FormsModule,
    MatFormFieldModule,
    MatButtonModule
  ],
  templateUrl: `./stagiaire-list.html`,
  styleUrls: ['./stagiaire-list.scss']
})
export class StagiaireListComponent implements OnInit {
  displayedColumns: string[] = ['nom', 'prenom', 'email', 'dateDebut', 'dateFin', 'details'];
  dataSource = new MatTableDataSource<Stagiaire>([]);
  filterValue = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private stagiaireService: StagiaireService) {}

  ngOnInit() {
    this.stagiaireService.getAll().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter() {
    this.dataSource.filter = this.filterValue.trim().toLowerCase();
  }
}
