import Card from './components/Card'
import './App.css'
import PortfolioLayout from './components/PortfolioLayout'

function App() {

  const profileExamples = [
    {
      id:1,
      name:'Reign',
      title:'Aspiring Coder',
      bio:'Example Bio..........',
      skills:['Logistics', 'Cusomer Service', 'Etc'],
      image:'https://picsum.photos/200/200?random=3',
      email:'r@email.com'
    },
    {
      id:2,
      name:'Natalia',
      title:'Early Childhood Educator',
      bio:'Example Bio..........',
      skills:['Interpersonal Skills', 'De-escalation', 'Etc'],
      image:'https://picsum.photos/200/200?random=2',
      email:'n@email.com'
    }
  ]

  return (
    <>
      <PortfolioLayout siteTitle="Reign's Personal Portfolio">
        <div>
        {profileExamples.map((example) => (
          <Card
          key={example.id}
          name={example.name}
          title={example.title}
          bio={example.bio}
          skills={example.skills}
          image={example.image}
          email={example.email}
          />
        ))}
        </div>
      </PortfolioLayout>
    </>
  )
}

export default App
