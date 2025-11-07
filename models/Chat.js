import mongoos from 'mongoos';

const Chatschema = new mongoos.Schema({
    ID:{type: number , require: true , unique: true},
    sender_ID:{type: number , require: true , unique: true},
    receiver_ID:{type: number , require: true , unique: true},
    message:{type: String , require: true},
    sent_at:{type: Time }
});

export default mongoos.model('Chat' , Chatschema);
