function strings(s){
//------------Example 1 and 2---------------------
//Trim the wordds

    let trimmed = s.trim();
//Splits the words
    const splitedarray =  trimmed.split(/\s+/);
// gets the last word from the array
    let lastword = splitedarray[splitedarray.length-1];

console.log(trimmed);
console.log(splitedarray);
console.log(lastword);
console.log(lastword.length);
}


function isAnagram(str1, str2) {

    // Step 1: Remove spaces and convert to lowercase
    str1 = str1.replace(/\s/g, "").toLowerCase();

    str2 = str2.replace(/\s/g, "").toLowerCase();

    // Step 2: Split strings into character arrays
    let arr1 = str1.split("");
    let arr2 = str2.split("");

    // Step 3: Sort the characters
    arr1.sort();
    arr2.sort();

    // Step 4: Join arrays back into strings
    let sortedStr1 = arr1.join("");
    let sortedStr2 = arr2.join("");

    // Step 5: Compare both strings
    return sortedStr1 === sortedStr2;
}

// cases
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));

strings("Hello World");
strings("   fly me   to   the moon    ");
isAnagram("listen", "silent");
isAnagram("hello", "world");