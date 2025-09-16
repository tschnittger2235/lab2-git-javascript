/**
 * Array utilities for Lab 2
 * @file 'arrays.js'
 * @author <Teague Schnittger>
 */

/**
 * Sum all elements in array
 * @param {number[]} arr - Array of numbers
 * @returns {number} Sum of all elemnents
 */

export function sum(arr){
    if (!Array.isArray(arr)){
        throw new Error('Input must be an array');
    }
    return arr.reduce((acc, num) => acc + num, 0);
}

/**
 * Calulcate average of array
 * @param {number[]} arr - Array of numbers
 * @returns {number} Average value
 */

export function average(arr){
    if (!Array.isArray(arr)){
        throw new Error('Input must be an array');
    }
    return sum(arr) / arr.length;
}

/**
 * Filter even numbers
 * @param {number[]} arr - Array of numbers
 * @returns {number[]} Array of even numbers
 */

export function filterEven(arr){
    if (!Array.isArray(arr)){
        throw new Error('Input must be an array');
    }
    return arr.filter(num => num % 2 === 0);
}

/**
 * Filter odd numbers
 * @param {number[]} arr - Array of numbers
 * @returns {number[]} Array of odd numbers
 */

export function filterOdd(arr){
    if (!Array.isArray(arr)){
        throw new Error('Input must be an array');
    }
    return arr.filter(num % 2 !== 0);
}

/**
 * Remove duplicate values
 * @param {Array} arr - Array with possible duplicates
 * @returns {Array} Array with unique values
 */

export function removeDuplicates(arr){
    if (!Array.isArray(arr)){
        throw new Error('Input must be an array');
    }
    return [...new Set(arr)];
}
