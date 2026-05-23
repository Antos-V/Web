document.addEventListener('DOMContentLoaded', function() {
  
  const itemList = document.querySelector('.item-list');
  const addInput = document.querySelector('.add-item-row input');
  const addBtn = document.querySelector('.btn-add');
  const leftStats = document.querySelectorAll('.summary-box .badge-container')[0]; // Блок "Залишилося"
  const rightStats = document.querySelectorAll('.summary-box .badge-container')[1]; // Блок "Куплено"

  function updateStats() {
    leftStats.innerHTML = '';
    rightStats.innerHTML = '';

    const rows = itemList.querySelectorAll('.item-row');

    rows.forEach(function(row) {
      const nameElem = row.querySelector('.item-name');
      const qtyElem = row.querySelector('.qty');

      let name = '';
      const editingInput = nameElem.querySelector('input');
      if (editingInput) {
        name = editingInput.value;
      } else {
        name = nameElem.textContent;
      }

      const qty = qtyElem.textContent;
      const isBought = nameElem.classList.contains('bought');

      let badgeHTML = '<div class="badge">';
      if (isBought) {
        badgeHTML += '<span class="bought-text">' + name + '</span>';
      } else {
        badgeHTML += '<span>' + name + '</span>';
      }
      badgeHTML += '<span class="badge-qty">' + qty + '</span></div>';

      if (isBought) {
        rightStats.innerHTML += badgeHTML;
      } else {
        leftStats.innerHTML += badgeHTML;
      }
    });
  }

  function createRowHTML(name, qty, isBought) {
    let boughtClass = isBought ? 'bought' : '';
    let statusText = isBought ? 'Не куплено' : 'Куплено';

    let controlsHTML = '';
    let actionsHTML = '';

    if (isBought) {
      controlsHTML = '<span class="qty" style="margin-right: auto; margin-left: auto;">' + qty + '</span>';
      actionsHTML = '<button class="btn-status" data-tooltip="Змінити статус товару">' + statusText + '</button>';
    } else {
      let disabled = (qty == 1) ? 'disabled' : '';
      controlsHTML =
        '<button class="btn-circle btn-minus ' + disabled + '" data-tooltip="Зменшити кількість">-</button>' +
        '<span class="qty">' + qty + '</span>' +
        '<button class="btn-circle btn-plus" data-tooltip="Збільшити кількість">+</button>';
      
      actionsHTML =
        '<button class="btn-status" data-tooltip="Змінити статус товару">' + statusText + '</button>' +
        '<button class="btn-delete" data-tooltip="Видалити товар з кошика">×</button>';
    }

    return '<div class="item-name ' + boughtClass + '">' + name + '</div>' +
           '<div class="controls">' + controlsHTML + '</div>' +
           '<div class="actions">' + actionsHTML + '</div>';
  }

  const initialItems = [
    { name: 'Помідори', qty: 2, bought: true },
    { name: 'Печиво', qty: 2, bought: false },
    { name: 'Сир', qty: 1, bought: false }
  ];

  initialItems.forEach(function(item) {
    const div = document.createElement('div');
    div.className = 'item-row';
    div.innerHTML = createRowHTML(item.name, item.qty, item.bought);
    itemList.appendChild(div);
  });

  updateStats();

  itemList.addEventListener('click', function(event) {
    const target = event.target; 
    const row = target.closest('.item-row'); 
    
    if (!row) return; 

    if (target.classList.contains('btn-delete')) {
      row.remove();
      updateStats();
    }

    if (target.classList.contains('btn-plus')) {
      const qtySpan = row.querySelector('.qty');
      let currentQty = parseInt(qtySpan.textContent);
      qtySpan.textContent = currentQty + 1;

      // Якщо кількість стала більше 1, вмикаємо кнопку мінус
      row.querySelector('.btn-minus').classList.remove('disabled');
      updateStats();
    }

    if (target.classList.contains('btn-minus')) {
      if (target.classList.contains('disabled')) return; // Якщо мінус вимкнений, нічого не робимо

      const qtySpan = row.querySelector('.qty');
      let currentQty = parseInt(qtySpan.textContent);

      if (currentQty > 1) {
        qtySpan.textContent = currentQty - 1;
      }
      if (parseInt(qtySpan.textContent) === 1) {
        target.classList.add('disabled');
      }
      updateStats();
    }

    if (target.classList.contains('btn-status')) {
      const nameElem = row.querySelector('.item-name');
      const isBoughtNow = nameElem.classList.contains('bought'); // Перевіряємо поточний стан
      const name = nameElem.textContent;
      const qty = row.querySelector('.qty').textContent;

      row.innerHTML = createRowHTML(name, qty, !isBoughtNow);
      updateStats();
    }

    if (target.classList.contains('item-name') && !target.classList.contains('bought') && !target.querySelector('input')) {
      const currentName = target.textContent;
      
      target.innerHTML = '<input type="text" value="' + currentName + '">';
      const input = target.querySelector('input');
      
      input.focus();

      input.addEventListener('blur', function() {
        let newName = input.value.trim();
        if (newName === '') {
          newName = currentName; 
        }
        target.innerHTML = newName; 
        updateStats();
      });

      input.addEventListener('keydown', function(e) {
        if (e.key === 'Enter') {
          input.blur(); 
        }
      });
    }
  });

  function handleAddNewItem() {
    const val = addInput.value.trim();
    if (val === '') return;

    const newRow = document.createElement('div');
    newRow.className = 'item-row';
    newRow.innerHTML = createRowHTML(val, 1, false);
    
    itemList.appendChild(newRow);

    addInput.value = '';
    addInput.focus();
    updateStats();
  }

  addBtn.addEventListener('click', handleAddNewItem);
  addInput.addEventListener('keydown', function(e) {
    if (e.key === 'Enter') handleAddNewItem();
  });

});