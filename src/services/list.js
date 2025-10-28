import { databaseId, notion } from "../config/notion.js";

export async function list() {
    const response = await notion.dataSources.query({
        data_source_id: databaseId,
    })

    const expenses = []

    for (const result of response.results) {
        const {Nome, Origem, Valor, Data} = result.properties

        const name = Nome.title[0]?.text?.content

        if(!name) {
            continue
        }

        const expense = {
            name,
            value: Valor.number ?? null,
            origin: Origem.select?.name ?? null,
            date: new Date(Data.date.start)
        }

        expenses.push(expense)
    }
    
    console.log(JSON.stringify(response.results, null, 2))
    console.log(expenses)
}