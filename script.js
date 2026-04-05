console.log('Holla')




let num = [90,2,5,5,3,535,53,4,35,35]

const sortt = num.slice().sort((a,b)=> b-a)

console.log(sortt)
console.log(num)


function binarySearch(arr, key) {
    let sorter = arr.sort((a,b)=>a-b)
    let low = sorter[0]
    let right = sorter.slice(-1)[0];
    console.log(right)
    while (low <=right) {
        let m = Math.floor((low+right)/2);
        console.log(m)
        if (key ==sorter[m]) {
            return `The Result is found! ${m}`
        }else if (key <sorter[m]){
            right = m.slice(-1)
        } else {
            low = m + 1
        }
    }
    return -1
}


console.log(binarySearch([2,4,35,3,5,6,7], 3))