let total = 0;

function adicionar(){

  total += 320000;

  document
  .getElementById("items")
  .innerHTML += `
    <p>Lancer Evolution - R$ 320.000</p>
  `;

  document
  .getElementById("total")
  .innerText =
  `Total: R$ ${total}`;

}