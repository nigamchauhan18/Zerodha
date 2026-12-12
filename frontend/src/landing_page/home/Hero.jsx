const HeroSection = () => {
  return (
    <div>
      <div className="container p-5 mb-5">
        <div className="row text-center">
          <img src="media/images/homeHero.png" alt="Hero Image" style={{ width: "60%", margin: "0 auto"}} className="mb-5" />
          <h1>Invest In Everything</h1>
          <p>Online platform to invest in stocks, IPOs, derivatives, mutual funds, ETFs, bonds, and more.</p>
          <button className="p-2" style={{ width: "15%", margin: "0 auto", backgroundColor: 'blue', color: 'white', border: 'none', borderRadius: '7px'}}>Sign up for free</button>
        </div>
      </div>
    </div>
  )
}

export default HeroSection
