//Reverse a String//
function reverseString(str) {
    return str.split("").reverse().join("")
    
}

//Count Characters//
function countChar(str) {
    return str.length
}

//Capitalize Words//
function CapitalizeWord(str) {
    split(" ")
    Map(word=>word[0].toUpperCase+word.slice(1))
    join(" ")

}

//Find Maximum and Minimum//
function minmax(arr) {
    let max=arr[0]
    let min=arr[0]
    for (let i = 0; i < array.length; i++) {
        if (arr[i]>max) {
            max= arr[i] 
        }
        else if (arr[i]<min) {
            min=arr[i]
            
        }
        
    }
    return ("maximum is:", max, "minimum is:", min)
}

//Sum of Array//
function Sum(arr) {
    let Sum=0
    for (let i = 0; i < array.length; i++) {
        sum += arr[i]
        
    }
    return arr[i]
    
}

//Filter Array//
function name(params) {
    
}

//Factorial//
function Factorial(a) {
    let number= 1
    for (let i = 1; i =>a; i++) {
        number *= i
        
    }
    return number

    
}


//Prime Number Check//
function Prime(a) {
    if (a=>1) {
        return false
        
    }
    for (let i = 2; i <n; i++) {
        if (n%i ===0) {
            return false
            
        }
        
    }
    return true
    
}


//Fibonacci Sequence//
function Fibonacci(num) {
    let Sequence=[]
    let a=0
    let b=1

    for (let i = 0; i < num; i++) {
        Sequence.push(a)
        let next=a+b
        a=b
        b=next
        
    }
    return Sequence
    
}
