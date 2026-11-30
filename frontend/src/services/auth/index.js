import { jwtDecode } from 'jwt-decode';

const LS = localStorage.getItem('@vendas');
const isAuthenticated = LS ? !!JSON.parse(LS).token : false;

const user = !isAuthenticated ? null : {
    ...JSON.parse(LS),
    papel: jwtDecode(JSON.parse(LS).token).papel
};

const logout = () => {
    localStorage.removeItem('@vendas');
    window.location.href = '/login';
};

export { user, logout };

