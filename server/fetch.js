// fetch xml data of one year from the treasury endpoints 
import { XMLParser } from "fast-xml-parser";
import { mapMaturities, parseDates } from "./helper.js";

let BASE = "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml"

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fetchYearXML(year){
    const url = new URL(BASE)
    url.searchParams.set('data', 'daily_treasury_yield_curve')
    url.searchParams.set('field_tdr_date_value', String(year) )

    await delay(500); // delay of 500ms 

    const response = await fetch(url)

    if (!response.ok){
        throw new Error (`Error hogyo`)
    }

    return response.text() 
}

const currentYear = new Date().getFullYear();

// turn every day into an object 
const records = []

// Loop over data from 1990
for (let i = 1990; i <= currentYear; i++) {
    const xml = await fetchYearXML(i)

    const parser = new XMLParser({removeNSPrefix: true})
    let entries = parser.parse(xml).feed.entry

    for (const entry of entries) {
        const props = entry.content.properties 

        records.push ({
            date: parseDates(props.NEW_DATE),
            rates: mapMaturities(props)
        })
    }
}

// console.log(records.length)    // ~215
// console.log(records[0])        // first trading day of 2026
// console.log(records[1])  
// console.log(records[2])  
// console.log(records.at(-1))    // Nov 10

// Edit - confirmed no duplicates
// const hasDuplicates = (records) => new Set(records).size !== records.length; 
// console.log(hasDuplicates(records))

