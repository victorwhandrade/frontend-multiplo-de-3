import {expect} from "chai";
import  multiplos from '../multiplos.js';
//utilizando o mocha
describe('função multiplo de 3',()=>{
        it('deve retornar true quando for multiplo de 3',()=>{
            //utilizando o chai
            expect(multiplos(6)).to.be.true;
            expect(multiplos(30)).to.be.true;
            expect(multiplos(90)).to.be.true;
        });
        it('deve retornar false quando não for multiplo de 3',()=>{
            //utilizando o chai
            expect(multiplos(17)).to.be.false;
            expect(multiplos(1)).to.be.false;
            expect(multiplos(2)).to.be.false;

        });
});