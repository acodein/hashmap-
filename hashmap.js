class Hash{
    constructor(){
        this.loadFactor = 0.75;
        this.capacity = 16;
        this.buckets = new Array(this.capacity);
        this.size = 0;
    }

    hash(key){
        let hashCode = 0;

        const primeNumber = 31;
        for(let i = 0; i< key.length; i++){
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }
        return hashCode;
    }

    set(key,value){
        let index = this.hash(key) % this.capacity;
        let bucket = this.buckets[index];

            if(!bucket){
                this.buckets[index] = [[key,value]];
                this.size++;
                return;
            }

            for(let i = 0; i < bucket.length; i++){
                if(bucket[i][0] === key){
                bucket[i][1] = value;
                return;
                }
            }

                bucket.push([key,value]);
                this.size++;

                if((this.size/this.capacity > this.loadFactor)){
                    this.resize();
                }
            } 

            get(key){
                let index = this.hash(key) % this.capacity;
                let bucket = this.buckets[index]

                if(!bucket) return null;
                else {
                    for(let i = 0; i < bucket.length; i++){
                        if(bucket[i][0] === key){
                            return bucket[i][1];
                        }
                    }
                    return null;
                }
            }

            has(key){
                let index = this.hash(key) % this.capacity;
                let bucket = this.buckets[index];

                if(!bucket) return false;

                if(bucket){
                    for(let i = 0; i < bucket.length; i++){
                        if(bucket[i][0] === key)
                            return true;
                    }
                }    
                 return false;
            }

            remove(key){
                let index = this.hash(key) % this.capacity;
                let bucket = this.buckets[index];

                if(!bucket) return false;

                for(let i = 0; i < bucket.length; i++){
                    if(bucket[i][0] === key){
                        bucket.splice(i,1);
                        this.size--;
                        return true;
                    }
                }
                return false;
            }

            length(){
                return this.size;
            }

            clear(){
                this.buckets = new Array(this.capacity);
                this.size = 0;
            }

            keys(){
                let keyList = [];

                for( let i = 0; i < this.buckets.length; i++){
                    if(this.buckets[i]){
                        for(let j = 0; j < this.buckets[i].length; j++){
                            keyList.push(this.buckets[i][j][0]);
                        }
                    }
                }
                return keyList;
            }

            values(){
                let valueList = [];

                for( let i = 0; i < this.buckets.length; i++){
                    if(this.buckets[i]){
                        for(let j = 0; j < this.buckets[i].length; j++){
                            valueList.push(this.buckets[i][j][1]);
                        }
                    }
                }
                return valueList;
            }

            entries(){
                let entryList = [];

                for( let i = 0; i < this.buckets.length; i++){
                    if(this.buckets[i]){
                        for(let j = 0; j < this.buckets[i].length; j++){
                            entryList.push(this.buckets[i][j]);
                        }
                    }
                }
                return entryList;
            }

            resize(){
                let oldBuckets = this.buckets;
                this.capacity *= 2;
                this.buckets = new Array(this.capacity);
                this.size = 0;

                for(let i = 0; i < oldBuckets.length; i++){
                    let bucket = oldBuckets[i];

                    if(bucket){
                    for(let j = 0; j < bucket.length; j++){
                        let [key,value] = bucket[j]
                        this.set(key,value);
                        }
                    }
                }
            }
    }

    class Hashset{

        constructor(){
            this.capacity  =16;
            this.loadFactor = 0.75;
            this.buckets = new Array(this.capacity);
            this.size = 0;
        }

        hash(key){
            let hashCode = 0;

         const primeNumber = 31;
         for(let i = 0; i< key.length; i++){
            hashCode = primeNumber * hashCode + key.charCodeAt(i);
        }
        return hashCode;
    }

    add(key){
        let index = this.hash(key) % this.capacity;
        let bucket = this.buckets[index];

        if(!bucket){
            this.buckets[index] = [key];
            this.size++;
            return;
        }

        for(let i =0; i < bucket.length; i++){
            if(bucket[i] === key){
                return;
            }
        }
                bucket.push(key);
                this.size++;

                if(this.size/this.capacity > this.loadFactor){
                    this.resize();
                }
            } 

            has(key){
                let index = this.hash(key) % this.capacity;
                let bucket = this.buckets[index];

                if(!bucket) return false;

                if(bucket){
                    for(let i = 0; i < bucket.length; i++){
                        if(bucket[i] === key)
                            return true;
                    }
                }    
                 return false;
            }

            remove(key){
                let index = this.hash(key) % this.capacity;
                let bucket = this.buckets[index];

                if(!bucket) return false;

                for(let i = 0; i < bucket.length; i++){
                    if(bucket[i] === key){
                        bucket.splice(i,1);
                        this.size--;
                        return true;
                    }
                }
                return false;
            }

            length(){
                return this.size;
            }

            clear(){
                this.buckets = new Array(this.capacity);
                this.size = 0;
            }

            keys(){
                let keyList = [];

                for( let i = 0; i < this.buckets.length; i++){
                    if(this.buckets[i]){
                        for(let j = 0; j < this.buckets[i].length; j++){
                            keyList.push(this.buckets[i][j]);
                        }
                    }
                }
                return keyList;
            }

            entries(){
                let entryList = [];

                for( let i = 0; i < this.buckets.length; i++){
                    if(this.buckets[i]){
                        for(let j = 0; j < this.buckets[i].length; j++){
                            entryList.push(this.buckets[i][j]);
                        }
                    }
                }
                return entryList;
            }

            resize(){
                let oldBuckets = this.buckets;
                this.capacity *= 2;
                this.buckets = new Array(this.capacity);
                this.size = 0;

                for(let i = 0; i < oldBuckets.length; i++){
                    let bucket = oldBuckets[i];

                    if(bucket){
                    for(let j = 0; j < bucket.length; j++){
                        let key = bucket[j]
                        this.add(key);
                        }
                    }
                }
            }
}


let test = new Hash();
test.set('apple', 'red')
test.set('banana', 'yellow')
test.set('carrot', 'orange')
test.set('dog', 'brown')
test.set('elephant', 'gray')
test.set('frog', 'green')
test.set('grape', 'purple')
test.set('hat', 'black')
test.set('ice cream', 'white')
test.set('jacket', 'blue')
test.set('kite', 'pink')
test.set('lion', 'golden')
console.log(test.get('hat'));
console.log(test.has('grape'));
console.log(test.remove('hat'));
test.clear();
console.log(test.buckets);
