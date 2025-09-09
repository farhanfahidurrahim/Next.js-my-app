"use client"
import styles from "./page.module.css";
import State from "./State";

export default function Home() {
    const fun = () => {
        alert("Hello, Farhan in Next.Js")
    }
    return (
      <main>
        <h1></h1>
          <button onClick={fun}>Click Me</button>
          <State/>
      </main>
  );
}
