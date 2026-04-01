
function bubble(arr){

    for(let i=0 ; i<arr.length-1  ; i++){
        let swap =0;
            for(let j=0 ; j<arr.length-1-i  ; j++){
                if(arr[j]>arr[j+1]){
                    [arr[j] , arr[j+1]]= [arr[j+1],arr[j]];
                    swap=1;
                }
            }
            if(!swap){
                break;
            }
    }
    return arr;

}
console.log(bubble([3, 5, 1, 2, 8]));