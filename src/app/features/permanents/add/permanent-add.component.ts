import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { PermanentService } from '../../../core/services/permanent.service';
import { Router, ActivatedRoute } from '@angular/router';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { Permanent } from '@app/core/models/permanent.model';

@Component({
  selector: 'app-permanent-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, FormsModule, MatButtonModule, MatFormFieldModule, MatInputModule],
  templateUrl: `permanent-add.html`,
  styleUrls: ['./permanent-add.scss'],
})
export class PermanentAddComponent implements OnInit {
  form = this.fb.group({
    nom: ['', Validators.required],
    prenom: ['', Validators.required],
    email: ['', [Validators.required, Validators.email]],
    telephone: [''],
    role: ['', Validators.required],
  });

  isEdit = false;
  permanentId?: number;

  constructor(
    private fb: FormBuilder,
    private service: PermanentService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit() {
    this.permanentId = Number(this.route.snapshot.paramMap.get('id'));
    if (this.permanentId) {
      this.isEdit = true;
      this.service.getById(this.permanentId).subscribe(p => this.form.patchValue(p));
    }
  }

 onSubmit() {
  if (this.form.valid) {
    const data: Partial<Permanent> = this.form.value;

    if (this.isEdit && this.permanentId) {
      this.service.update(this.permanentId, data).subscribe(() => {
        alert('Permanent mis à jour !');
        this.router.navigate(['/permanents']);
      });
    } else {
      this.service.create(data).subscribe(() => {
        alert('Permanent ajouté !');
        this.router.navigate(['/permanents']);
      });
    }
  }
}
  
}
