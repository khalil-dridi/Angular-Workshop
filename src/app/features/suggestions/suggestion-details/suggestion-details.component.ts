import { Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Suggestion } from 'src/app/models/suggestion';

@Component({
  selector: 'app-suggestion-details',
  templateUrl: './suggestion-details.component.html',
  styleUrls: ['./suggestion-details.component.css']
})
export class SuggestionDetailsComponent {

  suggestionId!: number;  
  suggestion!: Suggestion;  

  // tableau d'exemple (normalement yji men service)
  suggestions: Suggestion[] = [
    {
      id: 1, title: 'Titre 1', category: 'Cat 1', description: 'Desc 1',
      date: new Date(),
      status: ''
    },
    {
      id: 2, title: 'Titre 2', category: 'Cat 2', description: 'Desc 2',
      date: new Date(),
      status: ''
    }
  ];

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    // 1) Récupérer l'id
    this.suggestionId = Number(this.route.snapshot.paramMap.get('id'));

    // 2) Chercher les détails correspondants
    this.suggestion = this.suggestions.find(s => s.id === this.suggestionId)!;
  }

  like(s: Suggestion) {
    s.likes = (s.likes || 0) + 1;
  }

  addToFavorites(s: Suggestion) {
    if (!s.favorite) {
      s.favorite = true;
    }
  }
}
