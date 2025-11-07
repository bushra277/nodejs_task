import mongoos from 'mongoos';

const FeedbackSchema = new mongoos.Schema({
    ID:{type: number , require: true , unique: true},
    rating:{type: number , require: true},
    note:{type: String}
});

export default mongoos.model('Feedback' , FeedbackSchema);