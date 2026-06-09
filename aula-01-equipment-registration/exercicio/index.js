// Exercício 1 - Cadastro de equipamentos
// Complete os TODOs usando os conceitos da Aula 1.

// TODO 1:
// Crie um array chamado equipments para guardar os equipamentos cadastrados.

// TODO 2:
// Pegue os elementos do HTML usando document.querySelector.
// Você vai precisar destes elementos:
// - formulário
// - campo de nome
// - campo de categoria
// - campo de patrimônio
// - campo de busca
// - parágrafo de mensagem
// - total cadastrado
// - nomes cadastrados
// - lista de equipamentos

// TODO 3:
// Adicione o evento "submit" no formulário.
// A função chamada deve impedir o recarregamento da página com preventDefault().

// TODO 4:
// Adicione o evento "input" no campo de busca.
// Sempre que o usuário digitar, a lista deve ser renderizada novamente.

function addEquipment(event) {
  // TODO 5:
  // Impedir o comportamento padrão do formulário.

  // TODO 6:
  // Ler os valores dos campos e usar trim() para remover espaços extras.

  // TODO 7:
  // Validar os campos obrigatórios:
  // - nome não pode ser vazio
  // - categoria não pode ser vazia
  // - patrimônio não pode ser vazio
  // Se algum campo estiver vazio, mostre uma mensagem e pare a função com return.

  // TODO 8:
  // Usar find() para verificar se já existe equipamento com o mesmo patrimônio.
  // Se existir, mostre uma mensagem e pare a função com return.

  // TODO 9:
  // Criar um objeto equipment com:
  // - name
  // - category
  // - asset

  // TODO 10:
  // Adicionar o objeto no array usando push().

  // TODO 11:
  // Limpar o formulário, mostrar mensagem de sucesso e chamar renderEquipments().
}

function renderEquipments() {
  // TODO 12:
  // Ler o valor do campo de busca.
  // Use toLowerCase() para facilitar a comparação.

  // TODO 13:
  // Usar filter() para criar uma lista filtrada pelo nome do equipamento.

  // TODO 14:
  // Limpar a lista usando innerHTML = "".

  // TODO 15:
  // Se a lista filtrada estiver vazia, mostre um <li> com uma mensagem.

  // TODO 16:
  // Usar forEach() para percorrer a lista filtrada.
  // Para cada equipamento:
  // - criar um li com document.createElement("li")
  // - preencher o texto ou HTML do li
  // - adicionar na lista com appendChild()

  // TODO 17:
  // Chamar updateSummary().
}

function updateSummary() {
  // TODO 18:
  // Mostrar no total-output a quantidade de equipamentos cadastrados.

  // TODO 19:
  // Usar map() para criar uma lista apenas com os nomes dos equipamentos.
  // Depois, mostrar esses nomes no names-output usando join(", ").
}

function showMessage(text) {// Exercício 1 - Cadastro de equipamentos
// Complete os TODOs usando os conceitos da Aula 1.

// ============================= //
// TODO 1:
// Crie um array chamado equipments para guardar os equipamentos cadastrados.
const equipments = [];

// ============================= //
// TODO 2:
// Pegue os elementos do HTML usando document.querySelector.
// Você vai precisar destes elementos:

const form = document.querySelector("#equipment-form"); // - formulário
const name = document.querySelector("#name-input"); // - campo de nome
const category = document.querySelector("#category-input"); // - campo de categoria
const asset = document.querySelector("#asset-input"); // - campo de patrimônio
const search = document.querySelector("#search-input"); // - campo de busca
const message = document.querySelector("#message"); // - parágrafo de mensagem
const total = document.querySelector("#total-output"); // - total cadastrado
const names = document.querySelector("#names-output"); // - nomes cadastrados
const equipmentList = document.querySelector("#equipment-list"); // - lista de equipamentos

// ============================= //
// TODO 3:
// Adicione o evento "submit" no formulário.
// A função chamada deve impedir o recarregamento da página com preventDefault().

form.addEventListener("submit", addEquipment);

// ============================= //
// TODO 4:
// Adicione o evento "input" no campo de busca.
// Sempre que o usuário digitar, a lista deve ser renderizada novamente.
search.addEventListener("input", renderEquipments);

// function insereLi(){
//     var newEl = document.createElement('li');
//     var newA = document.createElement('a'); //a tag <a> que faltava
//     var newText = document.createTextNode('Pycharm');
//     var position = document.getElementsByTagName('ul')[0];

//     //os atributos do <a>
//     newA.setAttribute("href", "https://www.jetbrains.com/pycharm/");
//     newA.setAttribute("target", "_blank");

//     newA.appendChild(newText); //colocar o texto no <a>
//     newEl.appendChild(newA); //e o <a> dentro do <li>
//     position.appendChild(newEl);
// }

function addEquipment(event) {
  // ============================= //
  // TODO 5:
  // Impedir o comportamento padrão do formulário.
  event.preventDefault();

  // ============================= //
  // TODO 6:
  // Ler os valores dos campos e usar trim() para remover espaços extras.
  const equipmentName = name.value.trim();
  const equipmentCategory = category.value.trim();
  const equipmentAsset = asset.value.trim();

  // ============================= //
  // TODO 7:
  // Validar os campos obrigatórios:
  // Se algum campo estiver vazio, mostre uma mensagem e pare a função com return.

  // nome não pode ser vazio
  if (equipmentName == "") {
    showMessage("NOME É OBRIGATÓRIO");
    return;
  }

  // categoria não pode ser vazia
  if (equipmentCategory == "") {
    showMessage("CATEGORIA É OBRIGATÓRIA");
    return;
  }

  // patrimônio não pode ser vazio
  if (equipmentAsset == "") {
    showMessage("PATRIMÔNIO É OBRIGATÓRIO");
    return;
  }

  // ============================= //
  // TODO 8:
  // Usar find() para verificar se já existe equipamento com o mesmo patrimônio.
  // Se existir, mostre uma mensagem e pare a função com return.

  if (equipments.find((equipment) => equipment.asset === equipmentAsset)) {
    showMessage("PATRIMÔNIO JÁ CADASTRADO");
    return;
  }

  // ============================= //
  // TODO 9:
  // Criar um objeto equipment com:

  const newEquipment = {
    name: name.value.trim(), // - name
    category: category.value.trim(), // - category
    asset: asset.value.trim(), // - asset
  };

  // ============================= //
  // TODO 10:
  // Adicionar o objeto no array usando push().
  equipments.push(newEquipment);

  // ============================= //
  // TODO 11:
  // Limpar o formulário.
  name.value = "";
  category.value = "";
  asset.value = "";

  // mostrar mensagem de sucesso.
  showMessage("CADASTRO REALIZADO");

  // chamar renderEquipments().
  renderEquipments();
}

function renderEquipments() {
  // ============================= //
  // TODO 12:
  // Ler o valor do campo de busca.
  // Use toLowerCase() para facilitar a comparação.
  const searchValue = search.value.toLowerCase();

  // ============================= //
  // TODO 13:
  // Usar filter() para criar uma lista filtrada pelo nome do equipamento.
  const filteredEquipments = equipments.filter((equipment) =>
    equipment.name.toLowerCase().includes(searchValue),
  );

  // ============================= //
  // TODO 14:
  // Limpar a lista usando innerHTML = "".
  equipmentList.innerHTML = "";

  // ============================= //
  // TODO 15:
  // Se a lista filtrada estiver vazia, mostre um <li> com uma mensagem.
  if (filteredEquipments.length === 0) {
    equipmentList.innerHTML += `<li>VALOR NÃO ENCONTRADO</li>`;
    return;
  }

  // ============================= //
  // TODO 16:
  // Usar forEach() para percorrer a lista filtrada.
  // Para cada equipamento:
  filteredEquipments.forEach((equipment) => {
    const equipmentItem = document.createElement("li"); // - criar um li com document.createElement("li")
    equipmentItem.textContent = `${equipment.name} - ${equipment.asset}`; // - preencher o texto ou HTML do li
    equipmentList.appendChild(equipmentItem); // - adicionar na lista com appendChild()
  });

  // ============================= //
  // TODO 17:
  // Chamar updateSummary().
  updateSummary();
}

function updateSummary() {
  // ============================= //
  // TODO 18:
  // Mostrar no total-output a quantidade de equipamentos cadastrados.
  total.textContent = `${equipments.length}`;

  // ============================= //
  // TODO 19:
  // Usar map() para criar uma lista apenas com os nomes dos equipamentos.
  const equipmentNames = equipments.map((v) => v.name);

  // ============================= //
  // Depois, mostrar esses nomes no names-output usando join(", ").
  names.textContent = equipmentNames.join(", ");
}

function showMessage(text) {
  // ============================= //
  // TODO 20:
  // Alterar o textContent do parágrafo de mensagem.
  message.textContent = text;
}

  // TODO 20:
  // Alterar o textContent do parágrafo de mensagem.
}
