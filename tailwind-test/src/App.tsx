import './App.css'
import About from './components/About';
import Stats from './components/Stats';
import Brands from './components/Brands';
import Bikes from './components/Bikes';


// Must use className
function App() {
  return (
    <>
      {/* From documentaiton, covers full width of screen, adds a medium shadow, and overlays header on top*/}
      <header className="fixed top-0 left-0 w-full bg-blue-100 shadow-md z-50 pt-6 pb-2 pl-8">
        <div className="flex lg:flex-1">
          <a href="#" className="-m-1.5 p-1.5">
            <span className="sr-only"></span>
            <div className="flex items-center gap-2">
              <img
              alt=""
              src="/bikeIcon.png"
              className="h-12 w-auto"
              />
              <h1 className="font-semibold text-lg">Mi ciclismo</h1>
            </div>
          </a>
        </div>
      </header>

      {/* Body itself, adds padding 25 to top and then all the flexes to add space between all elems in div */}
      <div className="mt-30 pl-8 pr-8 flex flex-col space-y-8">
        {/* About */}
        <About name="Mónica" lastName='Guzmán' age={18} major="ITC" college="Tecnológico de Monterrey"></About>

        {/* Stats container*/}
        <div className="p-4 shadow-md bg-blue-50 rounded-lg justify-items-center">
          <h1 className="text-3xl font-bold text-center pb-4">Estadísticas del mes</h1>
          <h2 className="text-xl text-center pb-4">Febrero 2026</h2>
          {/* Stat cards w grid that makes it responsive where uses just one col w lim space and 3 otherwise */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Stats category="Kilometros recorridos" amount={397.5} units="km"></Stats>
            <Stats category="Horas acumuladas de actividad" amount={45.48} units="hrs"></Stats>
            <Stats category="Desnivel positivo" amount={9191} units="metros"></Stats>
          </div>
        </div>

        {/* Bikes container */}
        <div className="p-4 shadow-md bg-blue-50 rounded-lg justify-items-center">
          <h1 className="text-3xl font-bold text-center pb-4">Mis bicicletas</h1>
          <h2 className="text-xl text-center pb-4">Febrero 2026</h2>
          {/* Bike cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <Bikes model="Tarmac SL8 Expert" type="Ruta" img="/imgs/roadie.png"></Bikes>
            <Bikes model="Tarmac SL8 Expert" type="Montaña" img="/imgs/mtb.png"></Bikes>
            <Bikes model="Stages SB20 Smart Bike" type="Estacionaria" img="https://cdn.road.cc/wp-content/uploads/roadcc/2022-stages-sb20-smart-bike-indoor-trainer.jpg"></Bikes>
          </div>
        </div>

        {/* Marcas container */}
        <div className="p-4 shadow-md bg-blue-50 rounded-lg justify-items-center">
          <h1 className="text-3xl font-bold text-center pb-4">Proveedores confiables</h1>
          {/* Marca cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            <Brands company="Rapha" logo="https://cdn.brujulabike.com/media/164257/conversions/rapha1-1240.jpg" website="https://www.rapha.cc/us/en"></Brands>
            <Brands company="Pearl Izumi" logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRgi2wnpdSc4BiR_uF8AHw-5VINvb-0x90Tpg&s" website="https://www.pearlizumi.com/"></Brands>
            <Brands company="Castelli" logo="https://upload.wikimedia.org/wikipedia/en/7/75/Castelli_brand_logo.png" website="https://www.castelli-cycling.com/US/en/?srsltid=AfmBOoqGrE7_RRmZMMRHdB3uz6pHOmKyKuko_imk1c0UrIPqt9y8q2vI"></Brands>
            <Brands company="Ride my Bike" logo="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTDewBTTSFC-yo6gJtEmhTBZX9vXCQJTEQGcA&s" website="https://www.ridemybike.com.mx/"></Brands>

            <Brands company="Specialized" logo="https://upload.wikimedia.org/wikipedia/commons/2/24/Specialized_red_S_black_logotype.jpg" website="https://www.specialized.com/mx/es?gad_campaignid=16379481008&gad_source=1&gbraid=0AAAAACMjQitix_cbTGeawYYVBSA-dW6hj&gclid=CjwKCAiA-__MBhAKEiwASBmsBIXo_xMSJp2HKEy-dc-Z36nrvVnlrGbH-KSnkAvqxb7s_M6H384IPRoC8B8QAvD_BwE"></Brands>
            <Brands company="Competitive Cyclist" logo="https://cdn.mos.cms.futurecdn.net/X29VdAqk54JpndgHGETZAG-600-80.jpg" website="https://www.competitivecyclist.com/"></Brands>
            <Brands company="Oakley" logo="https://upload.wikimedia.org/wikipedia/commons/thumb/8/88/Oakley_logo.svg/960px-Oakley_logo.svg.png" website="https://www.oakley.com/en-us"></Brands>
            <Brands company="Asos" logo="https://www.bobshop.com/media/3e/69/bf/1770304788/26KW06_Assos-header_mob.jpg?ts=1770821532" website="https://www.assos.com/gb/"></Brands>
          </div>
        </div>

      </div>
      
      {/* Footer */}
      <footer className="mt-12 footer sm:footer-horizontal w-full bg-blue-50 p-10 text-right">
        <a href="https://www.strava.com/athletes/21057463" className="text-orange-500 underline hover:font-semibold   hover:text-orange-600 focus-visible:font-semibold focus-visible:text-orange-600" target="_blank">Perfil de Strava</a>
        <p className="text-lg">Mónica Catalina Guzmán García</p>
      </footer>
    </>
  )
}

export default App
