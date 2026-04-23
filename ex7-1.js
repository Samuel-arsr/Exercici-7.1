function count(){
    let contadora = 0
    let contadore = 0
    let contadori = 0
    let contadoro = 0
    let contadoru = 0
    let x = document.getElementById("n1").value;

    const array = x.split("")

    for(let i= 0; i<array.length; i++){
        switch(array[i]){

        case "a":
        case "A":
            contadora++
        break;

        case "e":
        case "E":
            contadore++
        break;
        
        case "i":
        case "I":
            contadori++
        break;
        
        case "o":
        case "O":
            contadoro++
        break;

        case "u":
        case "U":
            contadoru++
        break;    

        }
    }
    document.getElementById("output1").innerHTML = contadora;
    document.getElementById("output2").innerHTML = contadore;
    document.getElementById("output3").innerHTML = contadori;
    document.getElementById("output4").innerHTML = contadoro;
    document.getElementById("output5").innerHTML = contadoru;

}