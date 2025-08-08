let salesData = [
  { name: 'Produto A', sales: 400 },
  { name: 'Produto B', sales: 300 },
  { name: 'Produto C', sales: 500 },
];

let stockData = [
  { name: 'Produto A', stock: 200 },
  { name: 'Produto B', stock: 150 },
  { name: 'Produto C', stock: 250 },
];

const simulateUpdate = () => {
  // Atualiza os dados de vendas
  salesData = salesData.map(item => ({
    ...item,
    sales: item.sales + Math.floor(Math.random() * 10) // Adiciona um valor aleatório
  }));

  // Atualiza os dados de estoque
  stockData = stockData.map(item => ({
    ...item,
    stock: item.stock + Math.floor(Math.random() * 5) // Adiciona um valor aleatório
  }));
};

let salesIntervalId;
let stockIntervalId;

export const getRealTimeSales = (callback) => {
  // Simula a primeira chamada de dados
  callback([...salesData]);

  // Atualiza os dados a cada 3 segundos
  salesIntervalId = setInterval(() => {
    simulateUpdate();
    callback([...salesData]);
  }, 3000);

  // Retorna uma função de limpeza para o useEffect
  return () => clearInterval(salesIntervalId);
};

export const getRealTimeStock = (callback) => {
  // Simula a primeira chamada de dados
  callback([...stockData]);

  // Atualiza os dados a cada 5 segundos
  stockIntervalId = setInterval(() => {
    simulateUpdate();
    callback([...stockData]);
  }, 5000);

  // Retorna uma função de limpeza para o useEffect
  return () => clearInterval(stockIntervalId);
};