let numero = 0

while(numero <= 100){
    
    if(numero === 1) {
        console.log("AVISO: será imprimido do 1 ao 15");
    }
    if(numero >= 1 && numero <= 15) {   
      console.log(numero);
    }
     
    if(numero === 30) {
        console.log("AVISO: será imprimido do 30 ao 60")}
    if(numero >= 30 && numero <= 60) {
        console.log(numero);
       
       
    }
    
    if(numero === 80) {
        console.log("AVISO: será imprimido do 80 ao 100")}
    if (numero >= 80 && numero <= 100) {
        console.log(numero);
        
    }
    numero ++
}