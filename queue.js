class Node{
    constructor(value){
        this.value=value;
        this.next=null;
    }
}


class Queue{
    constructor(){
        this.front=null;
        this.rear=null;
        this.size=0;
    }

    isEmpty(){
        return this.front==null;
    }

    q_size(){
        return this.size;
    }

    frontItem(){
        if(!this.front) return 'Empty queue';
        return this.front.value;
    }

    rearItem(){
        if(!this.rear) return 'Empty queue';
        return this.rear.value;
    }

    enqueue(value){
        let newNode = new Node(value);
        if(this.front==null){
            this.front=newNode;
            this.rear=this.front;
            this.size++;
        }
        else{
            this.rear.next=newNode;
            this.rear=newNode;
            this.size++;
        }
    }

    dequeue(){
        if(!this.front) return 'Queue already empty'
        this.front=this.front.next;
        this.size--;
    }

    traversed() {

        if(!this.size) {console.log('Queue is empty'); return ;}
        let currentNode = this.front;
        let traverse = '';

        while (currentNode) {
            traverse = traverse + currentNode.value + ',';
            currentNode = currentNode.next;
        }
        traverse = traverse.slice(0, -1).split(',');
        console.log(traverse);
        return traverse;
    }



}

let q= new Queue();
// q.enqueue(3)
// q.traversed();
// console.log(q.q_size())


function fun(num){
    if(num==0){
        return 0;
    }
    else{
        q.enqueue(num%10);
        let res = fun(num%10);
        res=res*10+q.dequeue();
        return res;
    }
}

console.log(fun(123))