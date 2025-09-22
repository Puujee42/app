function is_prime(prime){
    if(prime <= 1){
        return false;
    }
    if(prime % 2 === 0 || prime %3 === 0) return false
    for(let i = 5 ; i * i <= prime; i += 6){
        if(prime % i === 0 ){
            return false;
        }
        if( prime % (i+2) === 0){
            return false
        }
    }
    return true
}
function prime_number(){
    let number  
    let check = false
    do{
        number = Math.floor(Math.random()*10000000)+1
    }while(!is_prime(number))
    return number
}
function rsa(){
    let q1 = prime_number()
    let q2 = prime_number()
    let phi = (q1 - 1) * (q2 - 1)
    console.log(q1)
    console.log(q2)
    console.log(phi)
}
rsa()