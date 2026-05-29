//1 Create an array of 5 favorite movies and print all values.
let movies = ["Dhangal", "JK", "Dhanya", "Surya", "Shankar"]
console.log(movies[0])
console.log(movies[1])
console.log(movies[2])
console.log(movies[3])
console.log(movies[4])

//2 Create an array containing numbers, strings, boolean, and another array. Print only the nested array value.
let arr = [
    25,
    "Kiran",
    ["Sun", "Surya", 25, 50],
    true
]
console.log(arr[2][0])
console.log(arr[2][1])
console.log(arr[2][2])
console.log(arr[2][3])

// 3. Print the first and last element of an array.
let arr = [10,20,30,40,50,99,75]
console.log(arr[0]);
console.log(arr[arr.length -1])

// 4. Swap the second and second-last element using indexing.
let arr = [10,20,30,40,50,99,75]
 let c = arr[1]
 let d = arr[arr.length-2]
 arr[1] = d
 arr[arr.length-2] = c
 console.log(arr)

// 5. Create a 2D array and print all first elements of inner arrays.

let arr = [
    [10, 20],
    ["sunshine",20],
    [30,40,"Surya"]
]
console.log(arr[0][0])
console.log(arr[1][0])
console.log(arr[2][0])

// 6. Find the sum of all diagonal elements in a 3x3 matrix.
let arr = [
    [10, 20, 30],
    [10, 60, 40],
    [10, 110, 20]
]
console.log(arr[0][0] + arr[1][1] + arr[2][2]);

// 7. Find total elements in an array without counting manually

let arr = [10,20,30,40,50,60,"sushma", "Angadi", "Surya"]
console.log(arr.length)

// 8. Create a function that checks whether array length is even or odd.
let arr = [10,20,30,40,50,60]
function even(){
    if(arr.length % 2 == 0) return "The length of the array is Even";
    else return "The lenth of array is Odd"
}
console.log(even())

// 9. Add 3 new elements at the end of array.
let arr = [21,33,41,22,25,66]
arr.push(222, 95,57)
console.log(arr)

// 10. Add elements dynamically inside loop from another array.
let arr1 = [10,20,30,40]
let arr2 = [99,323,4,23]
console.log("Before pushing")
console.log(arr1)
let a = arr2.length
for( ; a>= 1; a--){
    let b = arr2.pop()
    let c = arr1.push(b)
}
console.log("")
console.log("After pushing")
console.log(arr1)

// 11. Remove last element and print removed value.
let arr = [10,20,30,40]
let remove = arr.pop()
console.log(remove)

// 12. Keep removing elements until array becomes empty.
let arr = [10,20,30,40,50] 
console.log("Befor array")
console.log(arr, "Length: "+arr.length)
let a = arr.length
while(a>=0){
    arr.pop()
    a--;
}
console.log("")
console.log(arr, "Length: "+arr.length)

// 13. Add one username at beginning of array.
let arr = ["kiran_2001", "surya_22"]
arr.unshift("Sunshine_lo")
console.log(arr)

//14. Insert multiple elements at beginning without replacing existing ones.
let arr = [10,20,30]
arr.unshift(60,90,30)
console.log(arr)

// 15. Remove first element from array.
let arr = [10,20,30,40,50]
arr.shift()
console.log(arr)

// 16. Remove first element repeatedly until only 2 elements remain.
let arr = [10,20,30,40,50,60,70]
let a = arr.length

//17. Remove 2 elements from middle of array.
let arr = [10, 20, 30, 40, 50, 60, 10, 20, 30, 40, 50, 60,25]
let a = (arr.length / 2) -1
arr.splice(a, 2)
console.log(arr)

// 18. Replace 3 middle elements with 5 new values.
let arr = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 110]
let a = arr.length / 2 - 2
if (a % 2 == 0) {
    arr.splice(a, 3)
    console.log(arr)
}
else {
    arr.splice(a + 0.5, 3)
    console.log(arr)
}

// 19. Reverse an array using method.
let arr = [1,2,3,4,5]
arr.reverse()
console.log(arr)

// 20. Reverse only first half of array.


// 21. Sort numbers in ascending order.
let arr = [10,19,12,99,150,22,1,8]
arr.sort((a,b) => a-b)
console.log(arr)


// 22. Sort array so even numbers come first and odd later.
let arr = [15, 21, 20, 18, 22, 11, 19, 20, 16, 199, 200, 192, 3000]
let a = arr.length
let even = []
let odd = []
for (; a >= 1; a--) {
    let b = arr.pop()
    if (b % 2 == 0) {
        even.push(b)
    } else {
        odd.push(b)
    }
}
let evenReverse = even.reverse()
let oddReverse = odd.reverse()
evenReverse.sort((a, b) => a - b)
oddReverse.sort((a, b) => a - b)
let finalSort = evenReverse.concat(oddReverse);
console.log(finalSort)

// 23. Extract first 4 elements into new array.
let arr = [10,9,22,11,50,53,1,2,3]
let arr2 = arr.slice(0,4)
console.log(arr2)

// 24. Create a copy excluding first and last element.
let arr = [10,9,22,11,50,53,1,2,3,11,221]
let a = arr.length 
let arr2 = arr.splice(1, a-2)
console.log(arr2)

// 25. Merge two arrays.
let arr1 = [1,2,3,4,5]
let arr2 = [6,7,8,9,10]
let finalArr = arr1.concat(arr2)
console.log(finalArr)

// 26. Merge 3 arrays and remove duplicate values.
let arr1 = [10,20,30,40,40,30,20]
let arr2 = [19,21,17,18,18,17]
let arr3 = [25,29,29,10,15,15]
let arrFirst = arr1.concat(arr2)
let finarArr = arrFirst.concat(arr3)
console.log(finarArr)
let unique = [...new Set(finarArr)]
console.log(unique)

// 27. Check whether "apple" exists in array.
let arr = ["bannana","apple",  "cap"]
let a = arr.length
while(a>=1){
    if(arr.includes("apple")){
        console.log(true)
    } else{
        console.log(false)
    }
    a--;
}

// 28. Check if all elements of one array exist inside another.
let arr1 = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
let arr2 = [5, 7, 8, 9, 99]
let a = arr2.length
let c = []
while (a >= 1) {
    let c = arr2.pop()
    a--;
}
if (arr1.includes(c)) {
    console.log(true)
} else {
    console.log(false)
}

// 29. Find index of "Rahul" in array.

