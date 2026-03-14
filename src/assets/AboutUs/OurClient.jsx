const imageModules = import.meta.glob('../image/aboutUs/OurClients/*.{png,jpg,jpeg,svg}', { eager: true });

const images = Object.values(imageModules).map((mod) => mod.default);

import MarqueeComponent from 'react-fast-marquee';
const Marquee = MarqueeComponent.default || MarqueeComponent;

const OurClient = () => {
  return (
    <div className="py-5">
      <div className="flexCenterCenter py-5">
        <h1 className="display-5 fw-semibold">Our Client</h1>
      </div>

      <Marquee speed={100} pauseOnHover={true} loop={0} gradient={false}>
        <div style={{overflow:"hidden"}}>
          {images.map(image => (
            <img key={images.indexOf(image)} src={image} alt="image" className="px-2 mx-4"  style={{width:"214px"}}/>
          ))}
        </div>
      </Marquee>

    </div>
  )
}

export default OurClient
