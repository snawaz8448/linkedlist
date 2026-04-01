class HashMap{


    constructor(initialCapicity=8 , loadFactor = 0.75 ){
        this.size=0;
        this.Capicity=initialCapicity;
        this.loadFactor=loadFactor;
        this.bucketArray = new Array(initialCapicity).fill(null).map(()=>[])
    }

    // 🔹 Hash function (supports strings & numbers)

    hash(key){
    
        if( typeof(key)=='number'){
            return key% this.Capicity;
        };

        let hash =0;
        const PRIME = 31;

        for(let i = 0; i < key.length; i++){
            hash =( hash * PRIME + key.charCodeAt(i)) % this.Capicity;
        }
        return hash;
    }

    put(key,value){

        let index= this.hash(key);
        const bucket = this.bucketArray[index];
        for(let pair of bucket){
            if(pair[0]==key){
                pair[1]=value;
                return;
            }
        }

        bucket.push([key,value]);
        this.size++;

        if(this.size/this.Capicity > this.loadFactor){
            this.resize();
        }
    }

    resize(){
        let refBuckerArray = this.bucketArray;
        let newSize = this.bucketArray.length * 2;
        this.bucketArray =new Array(newSize).fill(null).map(()=>[]);

        for( let i =0 ;  i < refBuckerArray.length ; i++){
            this.put(refBuckerArray[i])
        }
    }

    remove(key){

        let index =  this.hash(key);
        let bucket = this.bucketArray[index];

      for( let i = 0 ; i < bucket.length; i++){

        if(bucket[i][0]==key){
            bucket.splice(i, 1);
            this.size--
            return 'Key remove sucessfully';
        }
      }
      return 'Key not found';
    }

    get(key) {
        let index = this.hash(key);
        let bucket = this.bucketArray[index];

        for (let i = 0; i < bucket.length; i++) {

            if (bucket[i][0] == key) {
                return bucket[i][1]
            }
        }
        return 'Key not found';

    }


}



const map = new HashMap();

// map.put("name", "Aman");
// map.put("age", 25);
// map.put("city", "Delhi");

// console.log(map.get("name")); // Aman

// map.put("name", "Rahul"); // update
// console.log(map.get("name")); // Rahul
// console.log(map.get("city")); // Rahul

// map.remove("age");
// console.log(map.get("age")); // undefined


function twoSum(nums, target) {
  let map = new Map()

  for (let i = 0; i < nums.length; i++) {
    let complement = target - nums[i]

    if (map.has(complement)) {
      return [map.get(complement), i]
    }

    map.set(nums[i], i)
  }
}


console.log(twoSum([1,2,3,4,5,6] , 4))