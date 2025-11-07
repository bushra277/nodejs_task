
import 'user.dart';

void main(){

User user1 = User(name: "Bushra", id: 777);

print(user1.name);
print(user1.id);
print(user1.balance);
user1.setBalance =400;
print(user1.balance);
user1.diposet=25;
print(user1.balance);
user1.withdraw=100;
print(user1.balance);
user1.withdraw=500;



}