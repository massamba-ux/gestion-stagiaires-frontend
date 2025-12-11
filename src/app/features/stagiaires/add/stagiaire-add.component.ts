import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators} from '@angular/forms';
import { StagiaireService } from '../../../core/services/stagiaire.service';
import { Router, ActivatedRoute } from '@angular/router';
import { Stagiaire } from '../../../core/models/stagiaire.model';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatInputModule } from '@angular/material/input';
import { BackButtonComponent } from '@app/core/components/back-button/back-button.component';       

@Component({
  selector: 'app-stagiaire-add',
  standalone: true,
 imports: [CommonModule, ReactiveFormsModule, MatFormFieldModule, MatSnackBarModule, MatInputModule, BackButtonComponent],
  templateUrl: `./stagiaire-add.html`,
  styleUrls: ['./stagiaire-add.scss']
})
export class StagiaireAddComponent implements OnInit {
  form = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telephone: [''],
    dateDebut: ['', Validators.required],
    dateFin: ['', Validators.required],
  });

  stagiaireId?: number;
  isEdit = false;

  constructor(
    private fb: FormBuilder,
    private stagiaireService: StagiaireService,
    private router: Router,
    private route: ActivatedRoute,
    private snackBar: MatSnackBar
  ) {}

  ngOnInit() {
    this.stagiaireId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.stagiaireId) {
      this.isEdit = true;
      this.stagiaireService.getById(this.stagiaireId).subscribe((s: Stagiaire) => {
        this.form.patchValue(s);
      });
    }
  }

  onSubmit() {
    if (!this.form.valid) return;

    const data = this.form.value as Stagiaire;

    if (this.isEdit && this.stagiaireId) {
      this.stagiaireService.update(this.stagiaireId, data).subscribe({
        next: () => {
          this.snackBar.open('Stagiaire mis à jour avec succès !', 'OK', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
          this.router.navigate(['/stagiaires']);
        },
        error: (err) => {
          this.snackBar.open('Erreur lors de la mise à jour !', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-error']
          });
        }
      });
    } else {
      this.stagiaireService.create(data).subscribe({
        next: () => {
          this.snackBar.open('Stagiaire ajouté avec succès !', 'OK', {
            duration: 3000,
            panelClass: ['snackbar-success']
          });
          this.router.navigate(['/stagiaires']);
        },
        error: (err) => {
          this.snackBar.open('Erreur lors de l’ajout !', 'Fermer', {
            duration: 3000,
            panelClass: ['snackbar-error']
          });
        }
      });
    }
  }
}
