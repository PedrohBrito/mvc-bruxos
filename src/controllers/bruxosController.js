import dados from "../models/dados.js";
const { bruxos } = dados;

const getAllBruxos = (req, res) => {
    const { id } = req.query;

    let resultadoBruxos = bruxos;

   

    res.status(200).json({
        total: resultadoBruxos.length,
        data: resultadoBruxos
    })
}

const getBruxosById = (req, res) => {
    const id = parseInt(req.params.id);    

const bruxos = bruxos.find(a => a.id === id);
    
    if (bruxos) {
        res.status(404).json(bruxos);
    } else {
        res.status(404).json({
            mensagem: "Bruxo não encontrado!"
        })
    } 
};

export { getAllBruxos, getBruxosById };