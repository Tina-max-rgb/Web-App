import {describe,it,expect} from 'vitest';
import {PricingService} from '../domain/PricingService';
const service=new PricingService();

describe('PricingService',()=>{
 it('1 movie',()=>expect(service.calculate(['Back to the Future 1'])).toBe(15));
 it('2 distinct movies',()=>expect(service.calculate(['Back to the Future 1','Back to the Future 2'])).toBe(27));
 it('3 distinct movies',()=>expect(service.calculate(['Back to the Future 1','Back to the Future 2','Back to the Future 3'])).toBe(36));
 it('duplicates',()=>expect(service.calculate(['Back to the Future 1','Back to the Future 2','Back to the Future 3','Back to the Future 2'])).toBe(48));
 it('other movie',()=>expect(service.calculate(['Back to the Future 1','Back to the Future 2','Back to the Future 3','La chèvre'])).toBe(56));
 it('empty basket',()=>expect(service.calculate([])).toBe(0));
 it('ignore blank lines',()=>expect(service.calculate([' ','Back to the Future 1'])).toBe(15));
});