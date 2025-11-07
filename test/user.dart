class User{
  final String name;
  final int id;
  int _balance =0;

  User({required this.name , required this.id});

  int get balance => _balance;

  set setBalance(int bln){
    _balance = bln;
    print("The value is changed");
  }

  set diposet(int vlu){
    _balance = _balance + vlu;
  }

  set withdraw(int vll){
    if(_balance > vll){
        _balance = _balance - vll;
    }
    else{
      print("الرصيد غير كافي للسحب");
    }

  }

  
  
}

