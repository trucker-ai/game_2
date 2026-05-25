import { jsx as _jsx } from "react/jsx-runtime";
import { createRoot } from 'react-dom/client';
import { Provider } from 'react-redux';
import { store } from './store';
import App from './App';
import './styles/global.scss';
const root = createRoot(document.getElementById('root'));
root.render(_jsx(Provider, { store: store, children: _jsx(App, {}) }));
//# sourceMappingURL=main.js.map