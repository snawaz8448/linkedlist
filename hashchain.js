
class Node{
    constructor(key , value , next){
        this.key=key;
        this.value=value;
        this.next=null;
    }
}

class linkedList{
    constructor(){
        this.size=0;
        this.head=null;
        this.tail=null;
    }

    length(){
        return this.size;
    }

    insertTail(key , value){
        let newnode = new Node(key , value);

        if(!this.head){
            this.head=newnode;
            this.size++;
            return;
        }
        let currentNode = this.head;

        while(currentNode.next){
            currentNode=currentNode.next;
        }

        currentNode.next=newnode;
        this.size++;  
    }

    //clear linklist
    clear(){
        this.head=null;
        this.size=0;
    }

    //delete by key
    deletebyKey(key){

        if(!this.head) return 'Empty LL';

        if(JSON.stringify(this.head.key)==JSON.stringify(key)){
            this.head=this.head.next;
            this.size--;
            return;
        }

        let currentNode=this.head;
        while(currentNode.next){
            if(currentNode.next.key==key){
                break;
            }
            currentNode=currentNode.next;
        }
        if(!currentNode)return  'No key Found';
        currentNode.next=currentNode.next.next;
        this.size--;
        return;
    }

    traversed(){
       let result ='';
       let current = this.head;
        while(current){
            result += current.key+':'+current.value + ' -> ';
            current = current.next;
        }
        console.log(result.split(' -> ').slice(0, -1));
        return result.split(' -> ').slice(0, -1);
    }

    searchByKey(key){
         if(!this.head) return -1;
        let currentNode=this.head;
        let pos=0;
        while(currentNode){
            if(currentNode.key==key){
                return currentNode.value;
            }
            currentNode=currentNode.next;
            pos++;
        }
        return -1;  

    }

    getcurrentNodebyKey(key){
         if(!this.head) return 'LL empty';
        let currentNode=this.head;
        while(currentNode){
            if(currentNode.key==key){
                return currentNode;
            }
            currentNode=currentNode.next;
        }
    }

    getcurrentNodebyIndex(index){
         if(!this.head) return 'LL empty';
        let currentNode=this.head;
        let pos=0;
        while(currentNode){
            if(index==pos){
                return currentNode;
            }
            currentNode=currentNode.next;
            pos++;
        }
    }

}


class Dictionary{

    constructor(initialCapicity=8 , loadFactor = 2  ){
        this.initialCapicity=initialCapicity;
        this.loadFactor=loadFactor;
        this.size=0;
        this.bucketArray=this.makeArray(this.initialCapicity);
    }

    makeArray(Capicity){
        let ll=[];
        for (let i = 0; i < Capicity; i++) {
            ll.push(new linkedList())
            }
        return ll;
    }

    hash(key){
        if( typeof(key)=='number'){
            return key% this.initialCapicity;
        };

        let hash =0;
        const PRIME = 31;

        for(let i = 0; i < key.length; i++){
            hash =( hash * PRIME + key.charCodeAt(i)) % this.initialCapicity;
        }
        console.log(hash)
        return hash;
    }

    rehashing(){
        this.initialCapicity= this.initialCapicity*2;
        let oldBucketArray = this.bucketArray;
        this.bucketArray=this.makeArray(this.initialCapicity);
        for(let i=0 ; i<oldBucketArray.length ; i++){
            let currentBucket =oldBucketArray[i];
            if (!currentBucket) continue;
            for(let j =0 ; j<currentBucket.size ; j++ ){
                let getNode = currentBucket.getcurrentNodebyIndex(j);
                let[key , value]=[getNode.key , getNode.value];
                // let hash = this.hash(key);
                // this.bucketArray[hash].insertTail(key,value);
                this.put(key,value);
            }
        }
    }

    put(key,value){
    let hash= this.hash(key);
    let currentBucketArray = this.bucketArray[hash];
    let search = currentBucketArray.searchByKey(key);
    //insert
    if(search==-1){
        if((currentBucketArray.size/this.initialCapicity)>=this.loadFactor ){
            this.rehashing();
            // this.put(key,value);
        }
        else{
        currentBucketArray.insertTail(key , value);
        }
    }
    //update
    else{
        currentBucketArray.getcurrentNodebyKey(key).value=value;
        currentBucketArray.size++;
    }
    
    return;
    }


    traversedAllTheBucket(){
        for(let i=0 ; i<this.initialCapicity ;i++){
            console.log('bucket'+i+'--->'+ this.bucketArray[i].traversed() )
        }
    };

    traversedSpecificKeyBucket(key){
        let hash=this.hash(key);
        console.log('bucket'+'--->'+ this.bucketArray[hash].traversed() )
    }


}

let dic = new Dictionary(3,2);

dic.put(1,1)
dic.put(4,2)
dic.put(7,4)
dic.put(10,23)
dic.put(13,24)
dic.put(16,24)
dic.put(19,24)
dic.put(18,24)
// dic.bucketArray[6].traversed();
// dic.bucketArray[4].traversed();


dic.traversedAllTheBucket();
console.log(dic.traversedSpecificKeyBucket('two'))

// dic.bucketArray[0].traversed();
