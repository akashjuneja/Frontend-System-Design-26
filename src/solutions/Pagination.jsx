import React,{useState,useEffect} from 'react';
      const Pagination=()=>{
         let [page,setPage]=useState(0);
         let [pageSize,setPageSize]=useState(5)
          const datas=[{
              id:1,
              name:"abc"
          },{
              id:2,
              name:"gfg"
          },{
              id:3,
              name:"hij"
          },{
              id:4,
              name:"klm"
          },{
              id:5,
              name:"nop"
          },{
              id:6,
              name:"qrs"
          },{
              id:7,
              name:"tuv"
          },{
              id:8,
              name:"wxy"
          },{
              id:9,
              name:"zab"
          },{
              id:10,
              name:"cde"
          },{
              id:11,
              name:"fgh"
          },{
              id:12,
              name:"ijk"
          },{
              id:13,
              name:"lmn"
          },{
              id:14,
              name:"opq"
          },{
              id:15,
              name:"rst"
          },{
              id:16,
              name:"uvw"
          },{
              id:17,
              name:"xyz"
          },{
              id:18,
              name:"abc"
          },{
              id:19,
              name:"def"
          },{
              id:20,
              name:"ghi"
          }]
          const totalItems=datas.length
          const pageSizes=[5,10,15,20]
          let totalPages=Math.ceil(totalItems/pageSize)
          useEffect(() => {
            setPage(0)
         }, [pageSize])
         return (
             <div>
                 <table style={{border:"1px solid black"}}>
                 <thead>
                     <tr>
                         <th>S No</th>
                         <th>Name</th>
                     </tr>
                 </thead>
                 <tbody >

                 {datas.slice(page*pageSize,(page*pageSize)+pageSize).map((data)=>{
                     return (
                         <tr>
                             <td>{data.id}</td>
                             <td>{data.name}</td>
                         </tr>  
                     )
                    
                     })}
                      </tbody>
                 </table>
                 <div style={{width:"100%"}}>
                 <div style={{display:"flex", gap:"5px"}}>
                    <button onClick={() =>{ 
                        if(page>0){
                        setPage(page-1)
                        }
                        }}>Prev</button>
                    {Array.from({ length: totalPages }, (_, i) => (
                    <button key={i} onClick={() => setPage(i)}>
                    {i + 1}
                    </button>
                     ))}
                     <button onClick={() =>{ 
                        console.log(page,totalPages)
                        if(page<totalPages-1){
                        setPage(page+1)
                        }
                        }}>Next</button>
</div>
                 </div>

                 <div>
                    <select onChange={(e) => setPageSize(Number(e.target.value))}>
                        {pageSizes.map((ps)=>{
                            return (
                                <option value={ps} >
                                    {ps}
                                </option>
                            )
                        })}
                    </select>
                 </div>
             </div>
         )
     }
     
     export default Pagination;