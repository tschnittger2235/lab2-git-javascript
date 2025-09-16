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
    it('should throw error when adding strings', () => {
        assert.throws(() => math.add("two", "five"), /Add numbers only/);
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