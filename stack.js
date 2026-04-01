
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


class Node{
    constructor(value){
        this.value=value;
        this.next=null;
    }
}

class Stack{
    constructor(){
        this.top=null;
        this.size=0;
    }

    isEmpty(){
        return this.top==null;
    }

    push(value){
        let newNode = new Node(value);
        if(!this.top){
            this.top=newNode;
            this.size++;
        }
        else{
            newNode.next=this.top;
            this.top=newNode;
            this.size++;
        }
    }

    pop(){
        if(!this.top) return null;
        let popItem = this.top.value
        this.top=this.top.next;
        this.size--;
        return popItem;
    }

    peak(){
        if(!this.top) return 'No peak Found';
        return this.top.value;
    }

    traversed(){

        if(!this.top)return;

        let currentNode = this.top;
        let traverse='';

        while(currentNode){
            traverse=traverse+currentNode.value+',';
            currentNode=currentNode.next;
        }

     traverse=traverse.slice(0,-1).split(',')

        return traverse;
    }

    reverseString(){
        if(!this.top) return 'No Stack Found';

        let reverseStr='';
        let currentNode=this.top;

        while(currentNode){
            reverseStr=currentNode.value+reverseStr;
            currentNode=currentNode.next;
        }
        return reverseStr;
    }

}


function reverseStringInput(text){
    if(text.length==0) return 'Empty'
    let st= new Stack();
    let reverseStr='';

    for( let i of text){
        st.push(i);
    }
    console.log(st.traversed());

    while(!st.isEmpty()){
        reverseStr=reverseStr+st.pop();
    }
    return reverseStr;
}


// console.log(reverseStringInput('hello'));


function undoredoTextEditor(text, operation) {
    if (text.length == 0) return 'Empty'
    undoStack = new Stack();
    redoStack = new Stack();
    for (let i of text) {
        undoStack.push(i);
    }

    // operation Management //
    for (let opr of operation){
        if(opr=='r'){
            redoStack.push(undoStack.pop())
        }
        else if(opr=='u'){
            undoStack.push(redoStack.pop())
        }
    }

    if(!undoStack) return 'Empty';
    return undoStack.traversed();
}

// console.log(undoredoTextEditor('Hello' , 'rrruu'))


function isCelebarity(martrix){
    let mat=martrix;
    let res=[];

    for (let i = 0; i < martrix.length; i++) {
        let iCelebratyFlag=false;
        for (let j = 0; j < martrix[i].length; j++) {
            if (i!=j && martrix[i][j]) {
                iCelebratyFlag=false;
            }
            else if(i==j && martrix[i][j]) {
                iCelebratyFlag=true;
            }
        }

        if(iCelebratyFlag){
            res.push(i)
        }

    }
    return res

}

// console.log(isCelebarity([[0,0,1,1] , [0,0,1,1] , [1,0,0,1] , [0,0,0,1]]));

function validParenthesis(text){
    let st= new Stack();
    for(let i of text){
        if(['[' , '{' , '('].includes(i)){
            st.push(i);
            console.log(st.traversed())
        }
         if([']' , '}' , ')'].includes(i)){
            if((st.top.value=='[' && i!=']') || (st.top.value=='{' && i!='}') || (st.top.value=='(' && i!=')')){
                return 'Not a valid Prantisis';
            }
            else{
                st.pop();
            }
        }
    }
    return 'valid pranthisis';

}


console.log(validParenthesis('[{ (a + b + {c{}} + d) }]'))







// let ST = new Stack();
// ST.push('w');
// ST.push('o');
// ST.push('c');
// console.log(ST.traversed());
// // console.log(ST.isEmpty())
// // console.log(ST.peak())

// // console.log(ST.pop());
// console.log(ST.reverseString());
// console.log(ST.traversed());
