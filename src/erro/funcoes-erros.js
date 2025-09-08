export default function trataErros(erro){
    console.log("Erro", erro)
    if(erro.code === "ENOENT"){
        return "Arquivo não encontrado";
    } else{
        return "Erro na aplicação";
    }
}
