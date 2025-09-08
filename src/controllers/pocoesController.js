import dados from "../models/dados.js";
const { pocoes } = dados;

const getAllPocoes = (req, res) => {
    const { id } = req.query;

    let resultadoPocoes = pocoes;

    res.status(200).json({
        total: resultadoPocoes.length,
        data: resultadoPocoes
    })
}

const getPocoesById = (req, res) => {
    const id = parseInt(req.params.id);    

const pocao = pocoes.find(a => a.id === id);
    
    if (pocoes) {
        res.status(404).json(pocoes);
    } else {
        res.status(404).json({
            mensagem: "Pocoes não encontrado!"
        })
    } 
};

export { getAllPocoes, getPocoesById };