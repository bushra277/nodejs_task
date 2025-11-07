import mongoos from 'mongoos';

const TechniciansSchema = new mongoos.Schema({
    ID:{type: number , require: true , unique: true},
    services:{type: String , require: true},
    PricePerHour:{type: number , require: true},
    location:{type: String , require: true},
    availability:{type: Boolean , require: true},
    rating:{type: number},
    bio:{type: String}
});

export default mongoos.model('Technicians' , TechniciansSchema);