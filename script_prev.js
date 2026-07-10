class User{
    constructor(n,p,e){
        this.name=n;
        this.phone=p;
        this.email=e;
    }

    getUserName(){
        setTimeout(function(){
            console.log("This user's name is: " + this.name);
        }.bind(this),1000);
        //console.log("This user's name is: " + this.name);
    }

    getUserPhone(){
        console.log("This user's phone is: " + this.phone);
    }
}

class AdminUser extends User{
    constructor(n,p,e,nid){
        super(n,p,e);
        this.nid=nid;
    }

    getUserName(){
        console.log("This admin's name is: " + this.name);
    }
}

const button = document.querySelector("button");

button.addEventListener("click", ()=>{

    const user1 = new User(
        "Minhaj",
        "12",
        "safwan@gmail.com"
    );

    user1.getUserName();
    user1.getUserPhone();

});

class Account{
    constructor(accountNumber,balance){
        this.accountNumber = accountNumber;
        this.balance = balance;
    }

    withdraw(amount){

    }
}

const account1 = new Account("12345",1000);
























