import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { BilanFinalService } from '../../../core/services/bilan-final.service';
import { BilanFinal } from '../../../core/models/bilan-final.model';
import { MatTableDataSource } from '@angular/material/table';
import { MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-bilan-list',
  standalone: true,
  imports: [CommonModule, RouterModule, MatTableModule, MatPaginatorModule, MatButtonModule],
  templateUrl: `./bilan-list.html`,
  styleUrls: ['./bilan-list.scss']
})
export class BilanListComponent implements OnInit {
  displayedColumns: string[] = ['stagiaireId','moyenneQualite','moyenneAutonomie','moyenneEspritEquipe','valideChefService','valideChefDepartement','actions'];
  dataSource = new MatTableDataSource<BilanFinal>([]);

  @ViewChild(MatPaginator) paginator!: MatPaginator;

  constructor(private service: BilanFinalService) {}

  ngOnInit() {
    this.service.getAll().subscribe(data => {
      this.dataSource.data = data;
      this.dataSource.paginator = this.paginator;
    });
  }
}
