import React,{useState,useRef} from 'react'
// User types → onChange event
//            → debounce
//            → API / local filter
//            → suggestions render


//this is basic autocomplete
// we are showing results on the basis os what user types
const AutoComplete=()=>{
    const data=["Abc","Bcd","Cde","Ab"]
    const [showList, setShowList]=useState(false)
    const [suggestions,setSuggestions]=useState([])
    const [inp,setInput]=useState("")
    const ref=useRef(null)

    const handleChange=(e)=>{
        const val=e.target.value
        setInput(val)
        //this line is important to remove the list when user has finished typing
        if (!val) {
            setSuggestions([]);
            setShowList(false);
            return;
          }
        const filteredData=data.filter(item=>item.toLowerCase().startsWith(val.toLowerCase()))
        clearTimeout(ref.current)
        ref.current=setTimeout(()=>{
            setSuggestions(filteredData)
            setShowList(true)
        },500)
        
    }
    return (
        <div>
            <h1>Autocomplete Question</h1>
        <input type="text" value={inp} onChange={(e)=>{
            handleChange(e)
        }}/>
       {showList && suggestions.length > 0 &&
       (<div style={{height:"100%",width:"170px",border:"1px solid black",display:"flex",flexDirection:"column",justifyContent:"space-between"}}>
            {suggestions.map((item,id)=>{
                return (
                    <div key={id} onClick={()=>{
                        setInput(item)
                        setShowList(false)
                    }} style={{cursor:"pointer"}}>{item}</div>
                )   
            })}
        </div>)}
        </div>
    )
}

export default AutoComplete;
