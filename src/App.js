import React from 'react';
import './App.css';
import CardEquipamento from './CardEquipamento';

function App() {
  const equipamentos = [
    {
      id: 1,
      nome: "Braço Robótico KR-500",
      status: "Em Operação",
      funcao: "Soldagem automatizada de chassis de alta precisão.",
      imagem: "https://sc04.alicdn.com/kf/Hce0dd5dca07e4217b6cb43b5bde72023e.jpg"
    },
    {
      id: 2,
      nome: "Sensor Térmico IoT-X",
      status: "Em Operação",
      funcao: "Monitoramento contínuo de temperatura da esteira principal.",
      imagem: "https://cdn.awsli.com.br/500x500/2599/2599375/produto/216445619c2e58abe15.jpg"
    },
    {
      id: 3,
      nome: "Prensa Hidráulica H-800",
      status: "Manutenção Requerida",
      funcao: "Moldagem de peças metálicas de grande porte.",
      imagem: "https://image.made-in-china.com/202f0j00ctkqYiFdngus/Vacuum-Silicone-Rubber-Compression-Molding-Hydraulic-Press-Machine-Made-in-China.webp"
    }
  ];

  return (
    <div className="app-container">
      <h1 className="titulo">Dashboard de Equipamentos de Manufatura Inteligente</h1>
      <div className="grid-cards">
        {equipamentos.map((equip) => (
          <CardEquipamento
            key={equip.id}
            nome={equip.nome}
            status={equip.status}
            funcao={equip.funcao}
            imagem={equip.imagem}
          />
        ))}
      </div>
    </div>
  );
}

export default App;