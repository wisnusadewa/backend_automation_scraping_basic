import axios from "axios"
import * as cheerio from "cheerio"

export const scrapeKopixa = async () => {
  
  const { data} = await axios.get('https://kopixa.my.id')
  const $ = cheerio.load(data)

  const result : any[] = []

  $('.product_pod').each((_, element) => {
    const name = $(element).find('h3 a').attr('title')
    const price = $(element).find('.price_color').text()    

    result.push({
      name,
      price,      
    })
  })

  return result
}