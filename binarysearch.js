function binarySearch(arr, low, high, item) {
    if (low <= high) {
        let mid = Math.floor((low + high) / 2);

        if (arr[mid] === item) {
            return mid;
        } 
        else if (arr[mid] > item) {
            return binarySearch(arr, low, mid - 1, item);
        } 
        else {
            return binarySearch(arr, mid + 1, high, item);
        }
    }
    return -1;
}

// console.log(binarySearch([1,2,3,4,5,6,7,8,9], 0, 8, 545));

//issorted
function isSorted(arr){
    let sorted=true;

    for(let i=0;i<arr.length;i++){
        if(arr[i]>arr[i+1]){
            sorted=false;
        }
    }
    return sorted;

}
// console.log(isSorted([1,2,3,4,,95,6,7,8,9]));


//bubbleSort
function bubbleSort(arr){
    let step=0;
    while(step<arr.length){
        let flag=0;
    for(let i=0 ; i<arr.length- 1 -step ; i++){
        if(arr[i]>arr[i+1]){
            let next = arr[i+1];
            arr[i+1]=arr[i]
            arr[i]=next;
            flag=1
        }
    }
    if(flag==0){
        break;
    }
    step++;
}
return arr;

}

// console.log(bubbleSort([1,2,7,8,9]))


function bubbleSort1(arr){

    for(let step=0; step<arr.length;step++){
        let swap=0;
        for(let i=0;i<arr.length-1-step ; i++){
            if(arr[i]>arr[i+1]){
                [arr[i], arr[i + 1]] = [arr[i + 1], arr[i]];
                swap=1;
            }
        }
        if(swap==0){
            break;
        }
    }

    return arr;

}

// console.log(bubbleSort1([1,2,7,8,9]))

function selectionSort(arr){

    for(let i=0 ; i<arr.length-1;i++){
        let min = i;

        for(let j=i+1 ; j<arr.length ; j++ ){

            if(arr[min]>arr[j]){
                min=j;
            }
        }
        if (min !== i) {
            [arr[i], arr[min]] = [arr[min], arr[i]];
        }
    }
    return arr;

}


// console.log(selectionSort([64, 25, 12, 22, 11]));
// console.log(selectionSort([1,4,7,9,23,45,67,7,85,2,7,8,9]))

let arx1=[];
for(let i=0 ; i< 10000000 ; i++){
    arx1.push(Math.floor(Math.random()*1000))
}
// console.log(ar1);
// arx2=[...arx1];

// console.time('bubble');
// bubbleSort1(arx1);
// console.timeEnd('bubble');

// console.time('bubble1');
// bubbleSort1(arx1);
// console.timeEnd('bubble1');

// console.time('selection');
// selectionSort(arx2);
// console.timeEnd('selection');



// mergeSOrt

//timecomplexity nlogn;
// spacecomplexoty n*n;

function mergeSorted(arr){
    if(arr.length<=1){
        return arr;
    }

    let mid = Math.floor(arr.length/2);

    let leftArr = arr.slice(0,mid);
    let rightArr = arr.slice(mid);

    leftArr=mergeSorted(leftArr);
    rightArr=mergeSorted(rightArr);

    return  merge(leftArr,rightArr);
}

function merge(leftArr , rightArr){
    let merge=[];
    let i=j=0;
    while(i<leftArr.length && j<rightArr.length ){

        if(leftArr[i]<rightArr[j]){
            merge.push(leftArr[i]);
            i++
        }
        else{
             merge.push(rightArr[j]);
            j++
        }
    }
            while(i<leftArr.length){
            merge.push(leftArr[i]);
            i++;
        }

        while(j<rightArr.length){
            merge.push(rightArr[j]);
            j++;
        }

    return merge;
}

console.log(mergeSorted([1,4,7,9,23,45,67,7,85,2,7,8,9]))

// console.time('mergesort');
// console.log(mergeSorted(arx1).slice(34334,34338))
// console.timeEnd('mergesort');


//timecomplexity nlogn
//space complexity n;

function mergeSort1(arr){
    if(arr.length<=1){
        return arr;
    }
    let mid= Math.floor(arr.length/2);

    let leftArr = arr.slice(0 , mid);
    let rightArr = arr.slice(mid);
    leftArr =mergeSort1(leftArr);
    rightArr = mergeSort1(rightArr);
    merge1(leftArr , rightArr , arr);
    return arr
}

function merge1(leftArr , rightArr , arr){
    console.log('-------------')
    let i=j=k =0;
    while(i<leftArr.length  && j < rightArr.length){
        
        if(leftArr[i]<rightArr[j]){
            arr[k]=leftArr[i];
            i++;
        }
        else{
            arr[k]=rightArr[j];
            j++;
        }
        k++;
    }
    while(i<leftArr.length){
        arr[k]=leftArr[i];
        i++;
        k++
    }

    while(j<rightArr.length){
        arr[k]=rightArr[j];
        j++;
        k++;
    }
}

console.log(mergeSort1([1,4,7,9,23,45,67,7,85,2,7,8,9]))
