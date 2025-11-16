/*
  1. Calls the poll-download endpoint for the given dataset ID.
  2. Validates the response and extracts the actual download URL.
  3. Fetches the dataset file (usually CSV).
*/

export const fetchFromAPI = async (dataset_ID) => {
    const url = "https://api-open.data.gov.sg/v1/public/api/datasets/" + dataset_ID + "/poll-download"

    try {
        // fetch api 
        let response = await fetch(url)
        if (!response.ok) {
            throw new Error('Failed to fetch poll-download data')
        }

        const jsonData = await response.json()
        if (jsonData['code'] != 0) {
            throw new Error(jsonData['errMsg'])
        }

        // Extract file 
        const fetchUrl = jsonData['data']['url']
        response = await fetch(fetchUrl)
        if (!response.ok) {
            throw new Error('Failed to fetch inner data')
        }

        // fetching datasets
        const data = await response.text()
        return data
    } catch (err) {
        throw err
    }
} 
