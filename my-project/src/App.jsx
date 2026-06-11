import './App.css';
function App()
{
  
  return (
    <> 
    <section style={{textAlign : "center"}}> 
      <header style={{display: 'flex', justifyContent : 'space-evenly'}}> 
        <img height={20}  width = {100} src="https://zerodha.com/static/images/logo.svg"/>
      <nav style={{display:' flex ', gap: "20px"}}>
      <a href=" "> Sign Up  </a>
      <a href=" "> About  </a>
      <a href=" "> Pricing  </a>
      <a href=" "> Products </a>
      <a href=" "> Support  </a>  
      </nav>
      

      </header>

      < img src=" https://zerodha.com/static/images/landing.svg"/>
      <h1> Invest in everything</h1>
      <p> Online platform to invest in stocks, derivatives, mutual funds, ETFs, bonds, and more.
      </p>
      <button id='btn'> Sign Up for free </button>
      </section>
    
    </>
  );
}

export default App;