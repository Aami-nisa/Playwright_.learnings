function learnVarLetConst() {
    
    var a = 10;
    let b = 20;
    const c = 30;
    // var a =20; // This is valid since a is a var variable
    // let b = 30; // This would cause an error since b is a let variable cannot be redeclared
    // const c = 40; // This would cause an error since c is a constant cannot be redeclared
    // b = 40; // This is valid since b is a let variable
    // c = 50; // This would cause an error since c is a constant cannot be reassigned

    if(true) {
        var a = 20;
        let b = 40;
        const c= 50;
        console.log("================================");
        console.log(a);
        console.log(b);
        console.log(c);
    }
   console.log("================================");
    console.log(a);
    console.log(b);
    console.log(c);
}

function learnFunctionScope() {
    var x = 1;
    let y = 2;
    const z = 3;

    console.log(x);
    console.log(y);
    console.log(z);
}

function learnHosting() {
    console.log(a);   // This will print undefined since a is declared using var and it is 
                       // hoisted to the top of the function scope
    var a = 10;
    console.log(b);  // This will throw a ReferenceError since b is declared using let and 
                     //it is not hoisted to the top of the function scope
    let b = 20;
}

learnVarLetConst();
learnHosting();