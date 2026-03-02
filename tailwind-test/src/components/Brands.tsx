interface propBrand {
    company: string; // Name of compnay
    logo: string; // Link to online image of the brand to avoid cluttering imgs folder 
    website: string; // Link to brand website 
}

function Brands(prop: propBrand) {
    return (
        <div className="p-4 shadow-md bg-blue-100 rounded-lg text-center flex flex-col space-y-3">
            <h2 className="text-xl font-semibold">{prop.company}</h2>
            <img src={prop.logo} alt="Company image" className="h-40 w-full rounded-sm"></img>

            <a href={prop.website} target="_blank"><button type="button" className="text-white bg-blue-500 box-border border-transparent hover:bg-blue-700 hover:font-medium focus-visible:ring-4 focus-visible:bg-blue-700 focus-visible:font-medium rounded-lg text-sm px-4 py-3">Visitar tienda</button></a>
        </div>
    ); 
}

export default Brands;