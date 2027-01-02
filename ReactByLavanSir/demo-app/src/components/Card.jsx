function Card() {
  return (
    <>
      <section className="card" style={{maxWidth : "320px"}}>
          <div className = "card-body">
            <h4 className="card-title">Card title</h4>
            <p classNam="card-text">Some quick example text to build on the card title and make up the bulk of the card’s content.</p>
            <a href="#" class="btn-solid theme-primary">Go somewhere</a>
          </div>
      </section>
    </>
  )
}

export default Card