export const pressedKeys = new Set();

export const soundsArr = JSON.parse(localStorage.getItem('soundsArr')) || [
    { key: 'a', note: 'do', path: '1.do' },
    { key: 's', note: 're', path: '2.re' },
    { key: 'd', note: 'mi', path: '3.mi' },
    { key: 'f', note: 'fa', path: '4.fa' },
    { key: 'g', note: 'sol', path: '5.sol' },
    { key: 'h', note: 'la', path: '6.la' },
    { key: 'j', note: 'si', path: '7.si' },
  ];

export const ruToEnMap = {
  'ф': 'a', 'и': 'b', 'с': 'c', 'в': 'd', 'у': 'e', 'а': 'f', 'п': 'g',
  'р': 'h', 'ш': 'i', 'о': 'j', 'л': 'k', 'д': 'l', 'ь': 'm', 'т': 'n',
  'щ': 'o', 'з': 'p', 'й': 'q', 'к': 'r', 'ы': 's', 'е': 't', 'г': 'u',
  'м': 'v', 'ц': 'w', 'ч': 'x', 'н': 'y', 'я': 'z'
};

export const allowedNotes = ['do', 're', 'mi', 'fa', 'sol', 'la', 'si'];

export const state = {
  isSoundDisabled: false,
  isKeyChange: false,
  isEditing: false,
  userSequenceList: JSON.parse(localStorage.getItem('userList')) || [{id: '1', text: 'do re mi fa sol la si si la sol fa mi re do'}]
};