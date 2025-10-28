import {list} from './services/list.js'
import {create} from './services/create.js'

const method = process.argv.at(2)
const newExpense = process.argv.at(3)

switch (method) {
    case 'create':
        create(newExpense)
        break;

    case 'list':
        list()
        break;

    default:
        console.log('Método inexistente ou inválido.')
        break;
}