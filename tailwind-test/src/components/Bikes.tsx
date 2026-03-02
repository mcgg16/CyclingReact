interface propBikes {
    model: string; // What model it is
    type: string; // Type of bike
    img: string; // Link 
}

function Bikes(prop: propBikes) {
    return (
        <div className="p-4 shadow-md bg-blue-100 rounded-lg text-center flex flex-col space-y-3">
            <h2 className="text-2xl font-semibold pb-1">{prop.model}</h2>
            <h3 className="text-lg">{prop.type}</h3>
            <img src={prop.img} alt="Foto de bici" className="h-60 w-full rounded-sm"></img>
        </div>
    ); 
}

export default Bikes;