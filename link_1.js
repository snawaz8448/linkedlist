
//what all is

//Node[data, next]
// LinkedList[head, size]
//length
//insert from head ( append)
//traverse / print
//insert from tail (prepand)
// insert in middle


//clear 
// delete from head
// delete from tail
// delete from middle

//search by value ( find )
// delelte by index 
// search by index



// make  a node
class Node{
    constructor(value){
        this.value = value;
        this.next = null;
    }
}

// make a linked list class 

class LinkedList{
    constructor(){
        this.head = null;
        this.size = 0;
    };
 
    // length of linked list
    length(){
        return this.size;
    }

    //insert on head
    insertHead(value){
        // new node
       let  newNode = new Node(value);

        // point new node to head 
        newNode.next = this.head;

        // point head to new node
        this.head= newNode;

        // increase size 
        this.size++;
    }
    
    // traverse /print
    traverse(){
        let current = this.head;    
        let result ='';
        while(current){
            result += current.value + ' -> ';
            current = current.next;
        }
        return result.split(' -> ').slice(0, -1);
    }

    //insert from tail
    insertTail(value) {
        let newNode = new Node(value);
        if (!this.head) { this.head = newNode; this.size++; return; }
        else {
            let current = this.head;
            while (current.next) {
                current = current.next;
            }
            current.next = newNode;
            this.size++;
        }
    }

    //insert by index
    insertInMiddle(value, index){
        if(index <0 || index > this.size) return;
        if(index ==- 0 ) {this.insertHead(value); return;}

        //main logic
        let newNode = new Node(value);
        let current = this.head;
        for (let i = 0; i < index - 1; i++) {
            current = current.next;
        }
        newNode.next=current.next;
        current.next=newNode;
        this.size++;
        return;
    }

    insertAfterValue(value, afterValue){
        let newNode = new Node(value);
        let current = this.head;
        while(current){
            if(current.value== afterValue){
                break;
            }
           current = current.next;
        }

        if (!current) { return ; }
        newNode.next=current.next;
        current.next=newNode;
        this.size++;
    }

    // clear linked list
    clear(){
        this.head = null;
        this.size = 0;
    }

    // delete from head 
    deleteFromHead(){
        if(!this.head) return 'Empty LL';
        this.head= this.head?.next;
        this.size--;
    }

    // delete from tail 
    deleteFromTail(){
        if(!this.head) return 'Empty LL';
         if (!this.head.next) {
        this.head = null;
    } else {
        let curr = this.head;
        while (curr.next.next) {
            curr = curr.next;
        }
        curr.next = null;
    }

    this.size--;
    return 'Deleted';
    }

    //deleteByValue()
    deleteByValue(deleteValue){
            if(!this.head) return 'Empty LL';

        if (JSON.stringify(this.head.value) === JSON.stringify(deleteValue)) {
            this.head = this.head.next;
            this.size--;
            return;
        }

            let currentNode = this.head;

            while(currentNode.next){
                if(currentNode.next.value==deleteValue){
                    break;
                }
                currentNode=currentNode.next;
            }
            if(!currentNode.next){
                return deleteValue+' not Found';
            }

            currentNode.next=currentNode.next.next;
            this.size--;
            return;

    }

    //search by value-
    searchByValue(value){
        let currentNode=this.head;
        let pos=0;

        while(currentNode){
            if(currentNode.value==value){
                return pos;
            }
            currentNode=currentNode.next;
            pos++;
        }
        if(!currentNode){
            return 'value not found';
        }
    }

    //get item by index
    getItemByIndex(index) {
        if (index < 0) return 'Invalid Index';
        let currentNode = this.head;
        let pos = 0;
        while (currentNode) {
            if (pos == index) {
                return currentNode;
            }
            pos++;
            currentNode = currentNode.next;
        }
        return 'Item Not Found'
    }

    replaceMax(value) {
        let currentNode = this.head;
        if (!this.head) return;
        let maxValueNode = currentNode;
        while (currentNode) {
            if (currentNode.value > maxValueNode.value) {
                maxValueNode = currentNode;
            }
            currentNode = currentNode.next;
        }
        maxValueNode.value = value;
    }

    oddPositionSum(){
        let currentNode=this.head;
        let index=0;
        let sum=0;
        while(currentNode){
            index++
            if(index%2!=0){
                sum=sum+currentNode.value;
            }
            currentNode=currentNode.next;
        }

        return sum;
    }

    // reverse the linked list
    reversedLL(){
        let currentNode= this.head;
       let  prev_next=null;
       let  next_node;

        while(currentNode){
            next_node=currentNode.next;
            currentNode.next=prev_next;
            prev_next=currentNode;
            currentNode=next_node;
        }
      this.head=prev_next
    }


    // simple question string rule  - 
    simpleQuestionStringRule() {
        if (!this.head) return;
        let currentNode = this.head;
        let output_str = '';
        let two_consicative_value = '';

        //flag for  */ & /*
        let isBothTogether = false;

        while (currentNode) {

            if (two_consicative_value.length < 2) {
                two_consicative_value = two_consicative_value + currentNode.value;
            }
            else {
                two_consicative_value = two_consicative_value[1];
                two_consicative_value = two_consicative_value + currentNode.value;
            }
            //setup rule

            if (['*/', '/*'].includes(two_consicative_value)) {
                output_str = output_str + ' ';
                isBothTogether = true;
            }
            else if (['*', '/'].includes(currentNode.value)) {
                isBothTogether = false;
                output_str = output_str + ' ';
            }
            else {
                if (isBothTogether) {
                    output_str += String(currentNode.value).toUpperCase();
                    isBothTogether = false;
                } else {
                    output_str += String(currentNode.value);
                }
            }
            currentNode = currentNode.next;
        }
        console.log(output_str);
    }


}

const LL = new LinkedList();
// LL.insertHead(50);

// LL.insertHead(20);
// LL.insertHead(30);
// LL.insertHead(5);
// LL.insertTail({name:'john', age:30});
// LL.insertHead([1,2,3]);
// LL.insertTail('hello');
// LL.insertInMiddle(50, 2);
// LL.insertAfterValue(52, 50);

LL.insertTail('A');
LL.insertTail('n');
LL.insertTail('*');
LL.insertTail('/');
LL.insertTail('a');
LL.insertTail('p');
LL.insertTail('p');
LL.insertTail('l');
LL.insertTail('e');
LL.insertTail('*');
LL.insertTail('a');
LL.insertTail('/');
LL.insertTail('d');
LL.insertTail('a');
LL.insertTail('y');
LL.insertTail('*');
LL.insertTail('*');
LL.insertTail('K');
LL.insertTail('e');
LL.insertTail('e');
LL.insertTail('p');
LL.insertTail('s');
LL.insertTail('/');
LL.insertTail('*');
LL.insertTail('a');
LL.insertTail('/');
LL.insertTail('/');
LL.insertTail('D');
LL.insertTail('o');
LL.insertTail('c');
LL.insertTail('t');
LL.insertTail('o');
LL.insertTail('r');
LL.insertTail('*');
LL.insertTail('A');
LL.insertTail('w');
LL.insertTail('a');
LL.insertTail('y');

console.log('Size ---- ',LL.size);
// LL.clear();

// LL.deleteFromHead();
// LL.deleteFromTail();
console.log(LL.traverse());

// LL.deleteByValue(10);
// console.log(LL.searchByValue(10))
// console.log(LL.getItemByIndex(7))

// console.log(LL.replaceMax(7))
// console.log(LL.oddPositionSum())
// console.log(LL.reversedLL())

LL.simpleQuestionStringRule();

console.log(LL.traverse());
console.log('Size - ',LL.size);
// console.log(LL.head.next.value);
// console.log(typeof LL.head.next.value);

