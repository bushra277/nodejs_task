import mongoos from 'mongoos';

const Userschema = new mongoos.Schema({
    ID:{type: number , require: true , unique: true},
    firstName:{type: String , require: true},
    lastName:{type: String , require: true},
    email:{type: String , require: true},
    password:{type: String , require: true},
    phone:{type: number},
    role:{type: String , require: true},
    gender:{type: String},
    birth_date:{type: Date}
});

export default mongoos.model('User' , Userschema);