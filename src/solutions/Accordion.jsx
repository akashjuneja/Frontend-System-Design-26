import React , {useState} from 'react'

// const Accordion = () => {
// const [data, setData]=useState([
//   {id:1,name:"Acc1", child_data:"sasa",show:true},
//   {id:2,name:"Acc2",child_data:"sasa",show:false}
// ])
//   const handleClick=(id)=>{
//     const updatedData=data.map((item)=>{
//       if(item.id===id){
//         return {...item, show:!item.show}
//       }
//       return item
//     })
    
//     setData(updatedData)
//   }
//   return (
//     <div>
//       {
//         data.map((key, idx)=>{
//           return <div key={idx} style={{display:"flex", flexDirection:"column", marginBottom:"10px"  }}>
//           <div style={{border:'1px solid black',
//              display:'flex', justifyContent:'space-between',
//              marginBottom:"0px", padding:'10px'}} >
//             <h1 style={{margin:0}}>{key.name}</h1>
//             <button style={{borderRadius:'50%'}} onClick={()=>{
//               handleClick(key.id)
//             }}>{key.show?"-":"+"}</button>
//           </div>
//             {key.show &&<p style={{border:'1px solid black',margin:0}}>{key.child_data}</p>}
//           </div>
//         })
//       }
//     </div>
//   );
// };

// export default Accordion;
const AccordionItem = React.memo(({ item, handleClick }) => {
  console.log("Rendering item:", item.id);

  return (
    <div style={{ marginBottom: "10px" }}>
      <div style={{
        border: '1px solid black',
        display: 'flex',
        justifyContent: 'space-between',
        padding: '10px'
      }}>
        <h1 style={{ margin: 0 }}>{item.name}</h1>
        <button onClick={() => handleClick(item.id)}>
          {item.show ? "-" : "+"}
        </button>
      </div>

      {item.show && (
        <p style={{ border: '1px solid black', margin: 0 }}>
          {item.child_data}
        </p>
      )}
    </div>
  );
});
const Accordion = () => {
  const [data, setData] = useState([
    { id: 1, name: "Acc1", child_data: "sasa", show: true },
    { id: 2, name: "Acc2", child_data: "sasa", show: false }
  ]);

  const handleClick = (id) => {
    setData(prev =>
      prev.map(item =>
        item.id === id
          ? { ...item, show: !item.show }
          : item
      )
    );
  };

  return (
    <div>
      {data.map(item => (
        <AccordionItem
          key={item.id}
          item={item}
          handleClick={handleClick}
        />
      ))}
    </div>
  );
};

export default Accordion;
