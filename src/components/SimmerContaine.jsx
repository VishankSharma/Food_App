import Simmer from "./Simmer"

const SimmerContainer = ()=>{
  
    const showSimmer = (index)=>{
        const list = []
        for(let i=0;i<index;i++){
            list.push(<Simmer key={i}/>)
        }
       return list
    }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 my-4">
            {
                showSimmer(8)
            }
    </div>
  )
}

export default SimmerContainer