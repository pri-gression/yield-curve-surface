import { MATURITIES } from './maturities.js'; 

// Parse Dates 
export function parseDates (date) {
    date = date + 'Z'
    return new Date(date).toISOString()
}

// Mapping maturities to their daily rates, currently for 2026 only 
export function mapMaturities (props) {
    const rates = {}

    for (const [field, info] of Object.entries(MATURITIES)) {
        const value = props[field]

        if (value === undefined) {
            continue
        }

        rates[info.label] = value
    }

    return rates 
}