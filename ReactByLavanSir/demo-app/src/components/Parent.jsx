import { useState } from "react"

function Parent() {
  const [count, setCount] = useState(0)
  return (
    <>
      <section className="card" style={{ maxWidth: "320px" }}>
        <div className="card-body">
          <h1>Counter App</h1>
          <h2>Count Value : {count}</h2>
          <button onClick={() => setCount(count + 1)} className="btn btn-success">Increment</button>
          <br />
          <br />
          <button onClick={() => setCount(count - 1)} className="btn btn-danger">Decrement</button>
        </div>
      </section>
    </>
  )
}

export default Parent