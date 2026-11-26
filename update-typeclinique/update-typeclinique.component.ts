import { Component, EventEmitter, Input, Output } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { typeClinique } from '../model/typeclinique.model';

@Component({
  selector: 'app-update-typeclinique',
  standalone: true,
  imports: [FormsModule],
  templateUrl: './update-typeclinique.component.html',
  styles: ``
})
export class UpdateTypecliniqueComponent {
  @Input() typeClinique!: typeClinique;
  @Input() ajout!: boolean;
  @Output() typeCliniqueUpdated = new EventEmitter<typeClinique>();

  saveTypeClinique(): void {
    this.typeCliniqueUpdated.emit(this.typeClinique);
  }
}
