'use client'

import { useState } from "react"


export function Button (){
    const [nome, setNome] = useState("nome")

    function handleChangeName (){
        setNome("bernardo")
    }

    return(
        <>
        <button onClick={handleChangeName}>Alterar nome</button>
        <h3>{nome}</h3>
        </>
    )
}