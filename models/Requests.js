import mongoos from 'mongoos';

const RequestsSchema = new mongoos.Schema({
    ID:{type: number , require: true , unique: true},
    serviceRequested:{type: String , require: true},
    details:{type: String , require: true},
    status:{type: String , require: true},

});

export default mongoos.model('Requests' , RequestsSchema);