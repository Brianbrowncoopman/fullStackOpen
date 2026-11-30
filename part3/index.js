const express = require('express')
const morgan = require('morgan')
const app = express()

app.use(express.static('dist'))
app.use(express.json())

morgan.token('body', (request) => {
    return request.method === 'POST' ? JSON.stringify(request.body) : ''
})

app.use(
    morgan(':method :url :status : res[content-length] - :response-time ms :body')
)

let persons = [
  {
    id: '1',
    name: 'Arto Hellas',
    number: '040-123456'
  },
  {
    id: '2',
    name: 'Ada Lovelace',
    number: '39-44-532352'
  },
  {
    id: '3',
    name: 'Dan Abramov',
    number: '12-43-234345'
  },
  {
    id: '4',
    name: 'Mary Poppendieck',
    number: '39-23-642312'
  }
]

const generatedId = () => {
    return String(Math.floor(Math.random() * 1000000))
}


app.get('/api/persons', (request, response) => {
  response.json(persons)
})

app.get('/info', (request, response) => {
  const count = persons.length
  const timestamp = new Date().toString()

  response.send(`
    <div>
      <p>Phonebook has info for ${count} people</p>
      <p>${timestamp}</p>
    </div>
  `)
})

app.get('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const person = persons.find((p) => p.id === id)

  if (person) {
    response.json(person)
  } else {
    response.status(404).end()
  }
})

app.delete('/api/persons/:id', (request, response) => {
  const id = request.params.id
  const exists = persons.some((p) => p.id === id)

  if (!exists) {
    return response.status(404).end()
  }

  persons = persons.filter((p) => p.id !== id)
  response.status(204).end()
})

app.post('/api/persons', (request, response) => {
    const body = request.body

    const name = typeof body?.name === 'string' ? body.name.trim() : ''
    const number = typeof body?.number === 'string' ? body.number.trim() : ''

    if (!name || !number) {
        return response.status(400).json({
            error: 'name or number missing'
        })
    }
    
    const nameExist = persons.some(
        (person) => person.name.toLowerCase() === name.toLowerCase()
    )

    if (nameExist) {
        return response.status(400).json({
            error: 'name must be unique'
        })
    }

    const person = {
        id: generatedId(),
        name,
        number
    }

    persons = persons.concat(person)
    response.status(201).json(person)
})

const PORT = process.env.PORT || 3001
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})