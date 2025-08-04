import React from 'react';
import logo from './logo.svg';
import './App.css';

function App() {


  interface Vehicle {
  make: string;
  model: string;
  year: number;
  start(): void;
}

class Car implements Vehicle {
  make: string;
  model: string;
  year: number;

  constructor(make: string, model: string, year: number) {
    this.make = make;
    this.model = model;
    this.year = year;
  }

  start(): void {
    console.log("Car engine started");
  }
}

const myCar = new Car("Toyota", "Corolla", 2020);
myCar.start();

console.log(myCar);
  return (
    <div className="App" style={{textAlign:"center" , fontSize:"35px" , padding:"30px" , color:"purple"}}>
      Let's start learning typescript !
    </div>
  );
}

export default App;
