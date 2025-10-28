import { databaseId, notion } from "../config/notion.js";

export async function create(newExpense) {
    const data = JSON.parse(newExpense)

    await notion.pages.create({
        parent: {
            type: "data_source_id",
            data_source_id: databaseId
        },
        properties: {
            Nome: {
                type: "title",
                title: [
                    {
                        type: "text",
                        text: {
                            content: data.name
                        }
                    }
                ]
            },
            Valor: {
                type: "number",
                number: data.value
            },
            Origem: {
                type: "select",
                select: {
                    name: data.origin
                }
            },
            Data: {
                type: "date",
                date: {
                    start: data.date
                }
            }
        }
    })
}