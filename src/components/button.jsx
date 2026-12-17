import { useState } from "react"

export default function Button({value,handleClick}) {
   
    return <button className="m-1 fs-3" onClick={handleClick}>{ value}</button>
}