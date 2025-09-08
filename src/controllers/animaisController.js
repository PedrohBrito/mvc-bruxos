import dados from "../models/dados.js";
const { animais } = dados;

const getAllAnimais = (req, res) => {
    let resultadoAnimais = animais

    res.status(200).json({
        total: resultadoAnimais.length,
        data: resultadoAnimais
    })
};

const getAnimaisById = (req, res) => {
    const id = parseInt(req.params.id);    

const animal = animais.find(a => a.id === id);
    
    if (animais) {
        res.status(404).json(animal);
    } else {
        res.status(404).json({
            mensagem: "Animal não encontrado!"
        })
    } 
};


export { getAllAnimais, getAnimaisById };