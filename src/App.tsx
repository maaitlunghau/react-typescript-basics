import { useEffect, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Count from './components/Count'

// enum
enum Degree { // enum default: return the index element
  ASSOCIATES = "ASSOCIATES",
  BACHELORS = "BACHELORS",
  MASTERS = "MASTERS",
  DOCTORATE = "DOCTORATE"
};

// type
type People = {
  name: string;
  age: number;
  location?: string,
  level?: string | number | Degree
}

type Employee = People & { // can extend more 
  jobTitle: string
  degree: string
}

// interface
interface Animal {
  leg_count: number,
  name: string
}

interface Dog extends Animal {
  gender: string
}

type ApiResponse<DataType> = {
  data: DataType,
  status: "success" | "failure"
}

type BookResponse = {
  data: { id: number; bookName: string },
  status: "success" | "failure"
}

function App() {
  const [count, setCount] = useState<number>(0);
  const [people, setPeople] = useState<People>();

  const userResponse: ApiResponse<{ id: number; username: string }> = {
    data: { id: 1, username: "maaitlunghau" },
    status: "success"
  }

  const Employee: Employee = {
    name: "Employee",
    age: 48,
    jobTitle: "Software Engineer",
    degree: Degree.ASSOCIATES,
    level: 'Good'
  }

  const employee2: typeof Employee =  {
    name: "Employee 2",
    age: 18,
    jobTitle: "Software Dev",
    degree: Degree.BACHELORS,
    level: 'Bad'
  }

  const Dog: Dog = {
    name: "lulu",
    leg_count: 4,
    gender: "female"
  }

  function total(number1: number, number2: number): string {
      return String(number1 + number2);
  }

  useEffect(() => {
    console.log(total(7, 11));
    console.log(Employee);
    console.log(employee2);
    console.log(Dog);
    console.log(people);
    console.log(userResponse);
  }, [])

  return (
    <>
      <div>
        <a href="https://vite.dev" target="_blank">
          <img src={viteLogo} className="logo" alt="Vite logo" />
        </a>
        <a href="https://react.dev" target="_blank">
          <img src={reactLogo} className="logo react" alt="React logo" />
        </a>
      </div>
      <h1>Vite + React</h1>
      <Count count={count} setCount={setCount} total={total}/>
      <p className="read-the-docs">
        Click on the Vite and React logos to learn more
      </p>
    </>
  )
}

export default App
