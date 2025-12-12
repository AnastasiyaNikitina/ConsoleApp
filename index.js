import { quickSort, insertionSort } from './utils/methodsSort.js'
import { generateListNumbers } from './utils/generateData.js'
import { serverConfig } from './config.js'

function ConsoleApp() {
    let arr = generateListNumbers();
    console.log("array:", arr);

    let typeSorting = Math.floor(Math.random() * 2);
    let sorted = typeSorting === 1 ? quickSort(arr) : insertionSort(arr);
    console.log('sorted array:', sorted);

    fetch(serverConfig.baseUrl, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json',
        },
        body: JSON.stringify({ arraySorted: sorted }),
    })
        .then(response => {
            console.log('Response', response);
        })
        .catch(error => {
            console.error('Error:', error);
        });
}

ConsoleApp();