function findTriplet(arr, target) {
    let obj = {};
    for (let i = 0; i < arr.length; i++) {
        obj[arr[i]] = i;
    }
    for (let i = 0; i < arr.length; i++) {
        for (let j = i + 1; j < arr.length; j++) {
            let needed = target - (arr[i] + arr[j]);
            if (obj[needed] !== undefined && obj[needed] > j) {
                console.log("Triplet", arr[i], arr[j], needed);
            }
        }
    }
}

let numbers = [1, 2, 4, 5, 6, 3];
findTriplet(numbers, 9);



// // function pair(arr, T) {
// //   for (let i = 0; i < arr.length; i++) {
// //     for (let j = i + 1; j < arr.length; j++) {
// //       let num = T - arr[i] - arr[j];
// //       if (arr.includes(num, j + 1)) {
// //         console.log(arr[i], arr[j], num);
// //       }
// //     }
// //   }
// // }


// function pair(arr, T) {
//     let obj = {};

//     // Store array numbers in object
//     for (let i = 0; i < arr.length; i++) {
//         obj[arr[i]] = i;
//     }

//     for (let i = 0; i < arr.length; i++) {
//         for (let j = i + 1; j < arr.length; j++) {

//             let num = T - arr[i] - arr[j];

//             if (obj[num] > j) {
//                 console.log({
//                     first: arr[i],
//                     second: arr[j],
//                     third: num,
//                     sum: T
//                 });
//             }
//         }
//     }
// }

// pair([1, 2, 3, 4, 5, 6], 6);
