import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ContratService } from '../../../core/services/contrat.service';
import { Contrat } from '../../../core/models/contrat.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-contrat-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatFormFieldModule, MatInputModule, MatButtonModule
  ],
  templateUrl: `./contrat-list.html`, 
  styleUrls: ['./contrat-list.scss']
})
export class ContratListComponent implements OnInit {
  displayedColumns: string[] = ['type', 'dateDebut', 'dateFin', 'actions'];
  dataSource = new MatTableDataSource<Contrat>([]);
  filterValue = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private service: ContratService) {}

  ngOnInit() {
    this.service.getAll().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter() {
    this.dataSource.filter = this.filterValue.trim().toLowerCase();
  }

  delete(id: number) {
    if (confirm('Voulez-vous supprimer ce contrat ?')) {
      this.service.delete(id).subscribe(() => {
        this.dataSource.data = this.dataSource.data.filter(c => c.id !== id);
        alert('Contrat supprimé !');
      });
    }
  }
}
