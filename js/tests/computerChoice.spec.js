import {getComputerChoice, getHumanChoice, playRound} from '../index.js'
import {describe, test, expect, vi, beforeEach, afterEach} from 'vitest'

describe('test for getComputerChoice function', ()=>{
    test.skip('return type of function equals string', ()=>{
        expect(typeof(getComputerChoice())).toEqual('string')
    } )
} )

describe('test for getHumanChoice function', ()=>{
    beforeEach(()=> {
        vi.restoreAllMocks()
        globalThis.prompt = vi.fn()
    })
    test.skip('return user input', ()=>{
        const promptSpy = vi.spyOn(globalThis, 'prompt').mockReturnValue('rock')
        const result = getHumanChoice()

        expect(promptSpy).toHaveBeenCalled(1)
        expect(promptSpy).toHaveBeenCalledWith('Rock, Paper, Scissors? ')
        expect(result).toBe('rock')
    } )
    test.skip('return user input as lowercase to prevent case sensitivty', ()=>{
        const promptSpy = vi.spyOn(globalThis, 'prompt').mockReturnValue('ROCK')
        const result = getHumanChoice()

        expect(promptSpy).toHaveBeenCalled(1)
        expect(promptSpy).toHaveBeenCalledWith('Rock, Paper, Scissors? ')
        expect(result).toBe('rock')
    } )
    test.skip('test for playround function', ()=>{
        const promptSpy = vi.spyOn(globalThis, 'prompt').mockReturnValue('ROCK')
        const human = getHumanChoice()
        const computer = 'paper'

        expect(promptSpy).toHaveBeenCalled(1)
        expect(promptSpy).toHaveBeenCalledWith('Rock, Paper, Scissors? ')
        expect(playRound(human, computer)).toBe('computer wins')
    } )
} )