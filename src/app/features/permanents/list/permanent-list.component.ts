import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { PermanentService } from '../../../core/services/permanent.service';
import { Permanent } from '../../../core/models/permanent.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSortModule } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-permanent-list',
  standalone: true,
  imports: [
    CommonModule, RouterModule, FormsModule,
    MatTableModule, MatPaginatorModule, MatSortModule,
    MatFormFieldModule, MatInputModule, MatButtonModule
  ],
  templateUrl: `./permanent-list.html`,
  styleUrls: ['./permanent-list.scss']
})
export class PermanentListComponent implements OnInit {
  displayedColumns: string[] = ['nom', 'prenom', 'email', 'role', 'actions'];
  dataSource = new MatTableDataSource<Permanent>([]);
  filterValue = '';

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private permanentService: PermanentService) {}

  ngOnInit() {
    this.permanentService.getAll().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    });
  }

  applyFilter() {
    this.dataSource.filter = this.filterValue.trim().toLowerCase();
  }

  delete(id: number) {
    if (confirm('Voulez-vous supprimer ce permanent ?')) {
      this.permanentService.delete(id).subscribe(() => {
        this.dataSource.data = this.dataSource.data.filter(p => p.id !== id);
        alert('Permanent supprimé !');
      });
    }
  }
}
