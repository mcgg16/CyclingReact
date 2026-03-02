interface propStats {
  category: string; // Will be either km, hours, elevation gain como meros subidos
  amount: number; 
  units: string; 
}

function Stats(prop: propStats) {
    return (
        <div className="p-4 shadow-md bg-blue-100 rounded-lg text-center">
            <h2 className="text-xl pb-1">{prop.category}</h2>
            <h1 className="text-2xl font-bold">{prop.amount}</h1>
            <h2 className="text-body">{prop.units}</h2>
        </div>
    ); 
}

export default Stats;