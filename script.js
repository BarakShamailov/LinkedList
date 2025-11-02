class Node{
    constructor(val = null){
        this.val = val;
        this.next = null;
    }
}

class LinkedList{
    constructor(){
        this.head = null;
        this.tail = null;
        this.length = 0;
    }
    append(val){
        const newNode = new Node(val);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        } else {
            this.tail.next = newNode;
            this.tail = newNode;
        }
        this.length++;
    }

    pop(){
        if(!this.head) return null;
        if (this.length == 1){
            this.head = null;
            this.tail = null;
        }
        else{
            let current = this.head;
            while(current.next != this.tail){
                current = current.next;
            }
            current.next = null;
            this.tail = current;
            
        }
        this.length--;
    }

    prepend(val){
        const newNode = new Node(val);
        if(!this.head){
            this.head = newNode;
            this.tail = newNode;
        } else {
            newNode.next = this.head;
            this.head = newNode;
        }
        this.length++;
    }

    insertAt(val, index){
        if(index < 0 || index > this.length) return;
        if(index === 0){
            this.prepend(val);
            return;
        }
        if(index === this.length){
            this.append(val);
            return;
        }
        const newNode = new Node(val);
        let current = this.head;
        for (let i = 0; i < index - 1; i++){
            current = current.next;
        }
        newNode.next = current.next;
        current.next = newNode;
        this.length++;
    }

    removeAt(index){
        if(index < 0 || index >= this.length) return;
        if(index === this.length - 1){
            this.pop();
            return;
        } 
        if(index === 0){
            this.head = this.head.next;
            if(this.length === 1) this.tail = null;
            this.length--;
            return;
        }
        let current = this.head;
        for (let i = 0; i < index - 1; i++){
            current = current.next;
        }
        current.next = current.next.next;
        i
        this.length--;
    }

    size(){
        return this.length
    }

    getHead(){
        return this.head;
    }

    getTail(){
        return this.tail;
    }
    at(index){
        if(index < 0 || index >= this.length) return null;
        let current = this.head;
        for (let i = 0; i < index; i++){
            current = current.next;
        }
        return current;
    }

    contains(val){
        let current = this.head;
        while(current){
            if(current.val === val) return true;
            current = current.next;
        }
        return false;
    }

    find(val){
        let current = this.head;
        let index = 0;
        while(current){
            if(current.val === val) return index;
            current = current.next;
            index++;
        }
        return null;
    }

    toString(){
        let current = this.head;
        let str = '';
        while(current){
            str += `( ${current.val} ) -> `;
            current = current.next;
        }
        str += 'null';
        return str;
    }
      
}