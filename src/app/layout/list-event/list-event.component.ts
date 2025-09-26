import { Component } from '@angular/core';
import { Event } from '../../models/event';

@Component({
  selector: 'app-list-event',
  templateUrl: './list-event.component.html',
  styleUrl: './list-event.component.css'
})
export class ListEventComponent {
eventList: Event[] = [
  {
    id: 1,
    titre : "Concert Jazz",
    description: "Un concert exceptionnel avec des artistes internationaux.",
    date: new Date("2025-10-15T20:00:00"),
    lieu: "Théâtre Municipal",
    prix: 50,
    organisationId: 101,
    imageUrl: "images/event.png",
    nbplaces: 200,
    nbrelike: 35
  },
  {
    id: 2,
    titre: "Conférence Tech IA",
    description: "Discussion autour des dernières tendances en intelligence artificielle.",
    date: new Date("2025-11-02T09:00:00"),
    lieu: "Centre de Congrès",
    prix: 0, // gratuit
    organisationId: 102,
    imageUrl: "images/feedback.png",
    nbplaces: 500,
    nbrelike: 120
  },
  {
    id: 3,
    titre: "Atelier Cuisine",
    description: "Apprenez à préparer des plats traditionnels tunisiens.",
    date: new Date("2025-12-05T14:30:00"),
    lieu: "Espace Culturel",
    prix: 25,
    organisationId: 103,
    imageUrl: "images/ticket.png",
    nbplaces: 30,
    nbrelike: 48
  },
  {
    id: 4,
    titre: "Marathon Carthage",
    description: "Une course sportive à travers les sites historiques.",
    date: new Date("2026-01-20T07:00:00"),
    lieu: "Carthage",
    prix: 10,
    organisationId: 104,
    imageUrl: "images/feedback.png",
    nbplaces: 1000,
    nbrelike: 300
  }
];
}
