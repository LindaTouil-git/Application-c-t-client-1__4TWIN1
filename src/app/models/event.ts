export interface Event {
    id:number;
    titre: String;
    description : String;
    date: Date;
    lieu: String;
    prix: number;
    organisationId: number;
    imageUrl: String;
    nbplaces: number;
    nbrelike: number;
}
