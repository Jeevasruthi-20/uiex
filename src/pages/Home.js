// Place your images in public/s1.jpg, public/s2.jpg, public/s3.jpg

export default function Home() {
  return (
    <div>
      <section style={{display:'grid',gridTemplateColumns:'1fr 1fr',gap:'16px',alignItems:'center'}}>
        <div>
          <h2>Welcome to Kongu Cafe</h2>
          <p>Fresh brews, quick bites, and a cozy space for every student.</p>
          <button>Explore Menu</button>
        </div>
        <div style={{textAlign:'center'}}>
          <img src={'/s1.jpg'} alt="s1" style={{width:'180px',borderRadius:'8px'}} />
        </div>
      </section>
      <section style={{marginTop:'24px',display:'grid',gridTemplateColumns:'repeat(3,1fr)',gap:'12px'}}>
        <img src={'/s1.jpg'} alt="s1" style={{width:'100%',borderRadius:'8px'}} />
        <img src={'/s2.jpg'} alt="s2" style={{width:'100%',borderRadius:'8px'}} />
        <img src={'/s3.jpg'} alt="s3" style={{width:'100%',borderRadius:'8px'}} />
      </section>
    </div>
  )
}


