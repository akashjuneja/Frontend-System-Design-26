import { useState } from "react"

const StarRating=()=>{

   const [rating,setRating]=useState(0)
    const totalStars=5
    // #ffc107
    return (
        <div>
            Star Rating 
            
                 <div style={{ display: "flex", gap: "10px" }}>
                {[...Array(totalStars)].map((_,strx) => {
                    const starNumber=strx+1
                    return (
                        <button
                        onClick={()=>{
                            setRating(starNumber)
                        }}
                        
                        style={{
                            border:"none",
                            background:"none",
                            cursor:"pointer"
                            
                            
                        }}>
                            <span style={{
                                fontSize:"40px",
                                color:starNumber <= rating
                                ? "#ffc107"
                                : "#e4e5e9",
                            }}>
                                ★
                            </span>
                        </button>
                    )
                })}
                </div>
            
        </div>
    )
}

export default StarRating