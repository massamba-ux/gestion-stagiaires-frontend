import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { StagiaireService } from '../../core/services/stagiaire.service';
import { ContratService } from '../../core/services/contrat.service';
import { AffectationService } from '../../core/services/affectation.service';
import { EvaluationService } from '../../core/services/evaluation.service';
import { BilanFinalService } from '../../core/services/bilan-final.service';
import { MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatTableModule } from '@angular/material/table';
import { ChartConfiguration, ChartOptions } from 'chart.js';
import { NgChartsModule } from 'ng2-charts';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, MatCardModule, MatProgressSpinnerModule, MatTableModule, NgChartsModule, RouterLink ],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss'],
})
export class DashboardComponent implements OnInit {
  nbStagiaires: number | null = null;
  nbContrats: number | null = null;
  nbAffectations: number | null = null;
  nbEvaluations: number | null = null;
  nbBilansValides: number | null = null;

  recentStagiaires: any[] = [];
  recentContrats: any[] = [];
  notifications: string[] = [];

  chartOptions: ChartOptions = { responsive: true };

  chartBilansData: ChartConfiguration<'bar'>['data'] = {
    labels: [],
    datasets: [{ label: 'Bilans validés', data: [] }]
  };

  chartMoyennesData: ChartConfiguration<'bar'>['data'] = {
    labels: ['Qualité', 'Autonomie', 'Esprit d’équipe'],
    datasets: [{ label: 'Moyennes', data: [0, 0, 0] }]
  };

  constructor(
    private stagiaireService: StagiaireService,
    private contratService: ContratService,
    private affectationService: AffectationService,
    private evaluationService: EvaluationService,
    private bilanService: BilanFinalService
  ) {}

  ngOnInit() {
    this.stagiaireService.getAll().subscribe(data => {
      this.nbStagiaires = data.length;
      this.recentStagiaires = data.slice(-5).reverse();
    });

    this.contratService.getAll().subscribe(data => {
      this.nbContrats = data.length;
      this.recentContrats = data.slice(-5).reverse();
    });

    this.affectationService.getAll().subscribe(data => this.nbAffectations = data.length);
    this.evaluationService.getAll().subscribe(data => this.nbEvaluations = data.length);

    this.bilanService.getAll().subscribe(data => {
      this.nbBilansValides = data.filter(b => b.valideChefDepartement).length;
      this.chartBilansData.labels = data.map(b => 'Stagiaire ' + b.stagiaireId);
      this.chartBilansData.datasets[0].data = data.map(b => b.valideChefDepartement ? 1 : 0);

      if (data.length) {
        const total = data.length;
        const mq = data.reduce((s, b) => s + b.moyenneQualite, 0) / total;
        const ma = data.reduce((s, b) => s + b.moyenneAutonomie, 0) / total;
        const me = data.reduce((s, b) => s + b.moyenneEspritEquipe, 0) / total;

        this.chartMoyennesData.datasets[0].data = [
          Math.round(mq * 100) / 100,
          Math.round(ma * 100) / 100,
          Math.round(me * 100) / 100
        ];
      }
    });

    // Notifications mock
    this.notifications = [
      'Stagiaire Jean Dupont ajouté.',
      'Contrat #23 validé.',
      'Nouvelle affectation pour Marie.',
      'Évaluation de Pierre complétée.',
      'Bilan Chef Département validé.'
    ];
  }
}
