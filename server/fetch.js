// fetch xml data of one year from the treasury endpoints 
import { XMLParser } from "fast-xml-parser";
import { MATURITIES } from './maturities.js'; 

let BASE = "https://home.treasury.gov/resource-center/data-chart-center/interest-rates/pages/xml"


export async function fetchYearXML(year){
    const url = new URL(BASE)
    url.searchParams.set('data', 'daily_treasury_yield_curve')
    url.searchParams.set('field_tdr_date_value', String(year) )

    const response = await fetch(url)

    if (!response.ok){
        throw new Error (`Error hogyo`)
    }

    return response.text() 
}

const xml = await fetchYearXML('2026')
console.log(xml)

const parser = new XMLParser({removeNSPrefix: true})

let entries = parser.parse(xml).feed.entry
console.log(entries)

const finalRates = []
const i = 0

while(entries){

    const rateObjects = {
        date: parseDates(entries[i].content.properties.NEW_DATE),
        rates: {label, entries[i].content.properties.label}
    }

}

// Parse Dates 
export function parseDates (date) {
    date = date + 'Z'
    return new Date(date).toISOString()
}

