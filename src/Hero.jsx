
import heroImg from './assets/hero.svg'
const Hero = () => {
    return (
        <section className='hero'>
            <div className='hero-center'>
                <div className="hero-title">
                    <h1>Contentful CMS</h1>
                    <p>I'm baby photo booth ethical man braid coloring book roof party you probably haven't heard of them wayfarers bitters freegan portland. Skateboard lyft tacos farm-to-table, church-key ascot everyday carry cred bodega boys. Selvage sus waistcoat +1 woke subway tile ascot put a bird on it. Banh mi marfa four dollar toast poke chia echo park typewriter, scenester bitters. </p>
                </div>
                <div className='img-container'>
                    <img src={heroImg} alt="woman and the browser" className='img'/>
                </div>
            </div>
        </section>
    )
}
export default Hero