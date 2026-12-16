interface UserData {
  id: number;
  name: string;
  email: string;
}

declare global {
  interface Window {
    userData: UserData;
  }
}

// 1. Inicializa o objeto global para evitar erros de "undefined"
window.userData = {
  id: 0,
  name: '',
  email: '',
};

// 2. Type Guard mais rigoroso para garantir a integridade dos dados
const isUserData = (data: unknown): data is UserData => {
  if (data && typeof data === 'object') {
    return (
      'id' in data &&
      typeof data.id === 'number' &&
      'name' in data &&
      typeof data.name === 'string' &&
      'email' in data &&
      typeof data.email === 'string'
    );
  }
  return false;
};

function validJSON(str: string): boolean {
  try {
    JSON.parse(str);
    return true;
  } catch {
    return false;
  }
}

const getUserData = (): UserData | null => {
  const data = window.localStorage.getItem('userData');
  if (!data) return null;

  if (!validJSON(data)) {
    console.error('Formato JSON inválido');
    return null;
  }

  const parsedData: unknown = JSON.parse(data);
  if (!isUserData(parsedData)) {
    console.error('Formato de UserData inválido');
    return null;
  }

  return parsedData;
};

const handleUserData = () => {
  const userData = getUserData();
  if (!userData) return;

  // Atualiza o estado global de uma vez
  window.userData = userData;

  // 3. Preenche os inputs do HTML com os valores salvos
  Object.entries(userData).forEach(([key, value]) => {
    const input = document.querySelector<HTMLInputElement>(`#${key}`);
    if (input) {
      input.value = String(value);
    }
  });
};

const handleKeyUp = ({ target }: KeyboardEvent) => {
  if (!(target instanceof HTMLInputElement)) return;

  const key = target.id;

  // 4. Garante que apenas chaves válidas de UserData sejam atualizadas
  if (key === 'id') {
    window.userData.id = Number(target.value) || 0;
  } else if (key === 'name' || key === 'email') {
    window.userData[key] = target.value;
  } else {
    return; // Ignora inputs que não fazem parte de UserData
  }

  window.localStorage.setItem('userData', JSON.stringify(window.userData));
  console.log('User Data salvo:', window.userData);
};

// Uso de Optional Chaining (?.) caso #app não exista no DOM
document.querySelector<HTMLElement>('#app')?.addEventListener('keyup', handleKeyUp);

handleUserData();
