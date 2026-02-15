import Airtable from 'airtable'
import { Assessment } from './types'

if (!process.env.AIRTABLE_API_KEY) {
  throw new Error('AIRTABLE_API_KEY is not set')
}

if (!process.env.AIRTABLE_BASE_ID) {
  throw new Error('AIRTABLE_BASE_ID is not set')
}

const base = new Airtable({
  apiKey: process.env.AIRTABLE_API_KEY
}).base(process.env.AIRTABLE_BASE_ID)

export async function getAssessment(slug: string): Promise<Assessment | null> {
  try {
    const tableName = process.env.AIRTABLE_TABLE_NAME || 'Assessments'
    
    const records = await base(tableName)
      .select({
        filterByFormula: `{Client Slug} = '${slug}'`,
        maxRecords: 1
      })
      .firstPage()
    
    if (records.length === 0) {
      return null
    }
    
    return records[0].fields as Assessment
  } catch (error) {
    console.error('Error fetching assessment:', error)
    return null
  }
}

export async function getAllAssessments(): Promise<Assessment[]> {
  try {
    const tableName = process.env.AIRTABLE_TABLE_NAME || 'Assessments'
    
    const records = await base(tableName)
      .select({
        sort: [{ field: 'Date', direction: 'desc' }]
      })
      .all()
    
    return records.map(record => record.fields as Assessment)
  } catch (error) {
    console.error('Error fetching assessments:', error)
    return []
  }
}
