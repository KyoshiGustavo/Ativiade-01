import React from 'react';

function CardEquipamento({ nome, status, funcao, imagem }) {
  const classeStatus = status === 'Em Operação' ? 'status operacao' : 'status alerta';

  return (
    <div className="card">
      <img src={imagem} alt={nome} className="imagem-equip" />
      <h3 className="nome-equip">{nome}</h3>
      <span className={classeStatus}>{status}</span>
      <p className="funcao">{funcao}</p>
    </div>
  );
}

export default CardEquipamento;