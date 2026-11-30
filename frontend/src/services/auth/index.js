import { jwtDecode } from 'jwt-decode';

const LS = localStorage.getItem('@vendas');
const isAuthenticated = LS ? !!JSON.parse(LS).token : false;

const user = !isAuthenticated ? null : {
    ...JSON.parse(LS),
    papel: jwtDecode(JSON.parse(LS).token).papel
};

export { user };

