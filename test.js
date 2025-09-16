/**
 * Main entry point for Lab 2
 * @file 'test.js'
 * @author <Teague Schnittger>
 */

// Import math functions
import { descirbe, it } from 'node.test';
import assert from 'node:assert/strict'
import * as math from './math.js';
import * as strings from './strings.js';
import * as arrays from './array.js';

descirbe('Math Module', () =>{
    descirbe('Basic arithmetic', () => {
        it('should add two numbers correctly', () =>{
            assert.equal(math.add(5,3), 8);
        });
        it('should throw error when dividing by zero', () =>{
            assert.throws(() => math.divides(10,0), /Cannot divide by zero/);
        });
    });
    describe('Advanced operations', () => {
        it('should calculate power correctly', () => {
            assert.equal(math.power(2,8), 256);
        });
        it('should throw error for negative square root', () => {
            assert.throws(() => math.sqrt(-4), /Cannot calculate square rot of negative number/);
        });
    });
});

describe('String Module', () => {
    describe('String manipulation', () =>{
        it('should reverse strings correctly', () => {
            assert.equal(strings.reverse('hello'), 'olleh');
        });
        it('should throw error for non-string input to reverse', () => {
            assert.throws(() => strings.reverse(123), /Input must be a string/);
        });
    });
});

describe('Array Module', () => {
    describe('Array calculations', () => {
        it('should sum array elements correctly', () => {
            assert.equal(arrays.sum([1, 2, 3, 4, 5]), 15);
            assert.equal(arrays.sum([]), 0);
        });
        it('should throw error for empty array average', () => {
            assert.throws(() => arrays.average([]), /Input must be a non-empty array/);
        });
    });
});






console.log('=== Testing Math Module ===');
console.log('add(5, 3) =', math.add(5, 3)); // should be 8
console.log('subtract(10, 4) =', math.subtract(10, 4)); //should be 6
console.log('multiple(3, 7 =', math.multiply(3, 7)); //should be 21
console.log('divide(20, 4 =', math.divide(20, 4)); //should be 5
console.log('power(2, 8) =', math.power(2, 8)); // should be 256
console.log('sqrt(16) =', math.sqrt(16)); // should be 4
console.log('factorial(5) =', math.factorial(5)); //should be 120

console.log('\n=== Testing String Module ===');
console.log('reverse("hello") =', strings.reverse('hello'));
console.log('captialize("javascript") =', strings.capitalize('javascript'));
console.log('countVowels("hello world") =', strings.countVowels('hello world'));
console.log('isPalindrome("hello") =', strings.isPalindrome('hello'));
console.log('isPalindrome("racecar") =', strings.isPalindrome('racecar'));\


console.log('\n=== Testing Array Module ===');
const testArray = [1, 2, 3, 4, 5, 6];
const duplicateArray = [1, 2, 2, 3, 3, 4];
console.log('Test Array:', testArray);
console.log('sum = ', array.sum(testArray));
console.log('average = ', array.average(testArray));
console.log('filterEven = ', array.filterEven(testArray));
console.log('filterOdd = ', array.filterOdd(testArray));
console.log('\nArray with duplicates', duplicateArray);
console.log('removeDuplicates = ', array.removeDuplicates(duplicateArray));
