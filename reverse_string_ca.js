function reverseString() {
 
    let name = "Vineeth";
    let rev = 0;
     
    for (i=name.length - 1; i >= 0; i--) {

        rev = rev + name.charAt(i);

    }
    console.log(rev);
}
reverseString();