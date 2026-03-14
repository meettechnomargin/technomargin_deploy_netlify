import MarqueeComponent from 'react-fast-marquee';
const Marquee = MarqueeComponent.default || MarqueeComponent;

const appImageModules = import.meta.glob('../image/work/app/*.{png,jpg,jpeg,svg}', { eager: true });
const webImageModules = import.meta.glob('../image/work/web/*.{png,jpg,jpeg,svg}', { eager: true });
const uiuxImageModules = import.meta.glob('../image/work/uiux/*.{png,jpg,jpeg,svg}', { eager: true });
const clientsImages = import.meta.glob('../image/aboutUs/OurClients/*.{png,jpg,jpeg,svg}', { eager: true });

const appImages = Object.values(appImageModules).map((mod) => mod.default);
const webImages = Object.values(webImageModules).map((mod) => mod.default);
const uiuxImages = Object.values(uiuxImageModules).map((mod) => mod.default);
const clientImage = Object.values(clientsImages).map((mod) => mod.default);

const WorkGrid = ({ work, setWork }) => {

    const fetchImages = (work) => {
        if(work === "app"){
            return(
                appImages.map((image, index) => (
                    <div key={index} className="col-md-6 col-sm-12">
                        <div className="mx-2 my-3">
                        <img src={image} alt="Image" className="object-fit-cover w-100 rounded-4"/>
                        <div className="flexCenterStart gap-3 fs-5 ms-3">
                            <p>App</p>
                        </div>
                        </div>
                    </div>
                ))
            )
        }else if(work === "web"){
            return(
                webImages.map((image, index) => (
                    <div key={index} className="col-md-6 col-sm-12">
                        <div className="mx-2 my-3">
                        <img src={image} alt="Image" className="object-fit-cover w-100 rounded-4"/>
                        <div className="flexCenterStart gap-3 fs-5 ms-3">
                            <p>Web</p>
                        </div>
                        </div>
                    </div>
                ))
            )
        }else if(work === "uiux"){
            return(
                uiuxImages.map((image, index) => (
                    <div key={index} className="col-md-6 col-sm-12">
                        <div className="mx-2 my-3">
                        <img src={image} alt="Image" className="object-fit-cover w-100 rounded-4"/>
                        <div className="flexCenterStart gap-3 fs-5 ms-3">
                            <p>UI/UX</p>
                        </div>
                        </div>
                    </div>
                ))
            )
        }else{
            const allImages = appImages.concat(webImages, uiuxImages);
            return(
                allImages.map((image, index) => (
                    <div key={index} className="col-md-6 col-sm-12">
                        <div className="mx-2 my-3">
                        <img src={image} alt="Image" className="object-fit-cover w-100 rounded-4"/>
                        {/* <div className="flexCenterStart gap-3 fs-5 ms-3">
                            <p>App</p>
                        </div> */}
                        </div>
                    </div>
                ))
            )
        }
    }

    const changeImage = (val) => {
        setWork(val);
    }

  return (
      <div className="my-5">

        <div className='container'>
            <form onSubmit={(e) => e.preventDefault()}>
                <div className="flexCenterCenter">
                    <button className={`btn rounded-5 mx-2 px-4 py-1 fw-semibold border-2 imagesNavigator ${work === "all" ? "isActive" : ""}`} value={"all"} onClick={(e) => changeImage(e.target.value)}>
                        All
                    </button>
                    <button className={`btn rounded-5 mx-2 px-4 py-1 fw-semibold border-2 imagesNavigator ${work === "web" ? "isActive" : ""}`} value={"web"} onClick={(e) => changeImage(e.target.value)}>
                        Web
                    </button>
                    <button className={`btn rounded-5 mx-2 px-4 py-1 fw-semibold border-2 imagesNavigator ${work === "app" ? "isActive" : ""}`} value={"app"} onClick={(e) => changeImage(e.target.value)}>
                        App
                    </button>
                    <button className={`btn rounded-5 mx-2 px-4 py-1 fw-semibold border-2 imagesNavigator ${work === "uiux" ? "isActive" : ""}`} value={"uiux"} onClick={(e) => changeImage(e.target.value)}>
                        UI/UX
                    </button>
                </div>
            </form>

            <div>
                <div className="row mt-4"> {fetchImages(work)} </div>
            </div>
        </div>

        <div className="py-5">
            <div className="flexCenterCenter py-5">
                <h1 className="display-5 fw-semibold">Our Client</h1>
            </div>

            <Marquee speed={100} pauseOnHover={true} loop={0} gradient={false}>
                <div style={{overflow:"hidden"}}>
                {clientImage.map(image => (
                    <img key={clientImage.indexOf(image)} src={image} alt="image" className="px-2 mx-4 z-n1"  style={{width:"214px"}}/>
                ))}
                </div>
            </Marquee>

            </div>

        </div>
  )
}

export default WorkGrid
