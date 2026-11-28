const Person = ({ person, handleDelete}) => (
  <p>
    {person.name} {person.number}{''}
    <button onClick={() => handleDelete(person)}>delete</button>
  </p>
)

const Persons = ({ persons, handleDelete }) => {
  return (
    <div>
      {persons.map((person) => (
        <Person 
          key={person.name ?? person.name}
          person={person} 
          handleDelete={handleDelete}
          />
      ))}
    </div>
  )
}

export default Persons