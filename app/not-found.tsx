
import Link from "next/link"
export default function NotFound(){
    return(
        <>
        <h1 className=" flex items-center justify-center mt-15 ">Pagina não encontrada</h1>
        <p className="text-center font-bold text-6xl mt-4"> Erro 404</p>
        <Link className="flex items-center  justify-center text-center font-bold mt-20"href="/"> voltar para home</Link>
        </>
    )
}