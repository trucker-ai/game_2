import { jsx as _jsx } from "react/jsx-runtime";
import { useState, useEffect } from 'react';
import Index from './pages/index';
import CaseDetail from './pages/case';
import Investigation from './pages/investigation';
import Inference from './pages/inference';
import Accuse from './pages/accuse';
import Review from './pages/review';
import Shop from './pages/shop';
import Profile from './pages/profile';
const routes = [
    { path: '/', component: Index },
    { path: '/case/:id', component: CaseDetail },
    { path: '/investigation/:caseId', component: Investigation },
    { path: '/inference/:caseId', component: Inference },
    { path: '/accuse/:caseId', component: Accuse },
    { path: '/review/:caseId', component: Review },
    { path: '/shop', component: Shop },
    { path: '/profile', component: Profile }
];
export default function App() {
    const [currentPath, setCurrentPath] = useState('/');
    const [routeParams, setRouteParams] = useState({});
    useEffect(() => {
        const handlePopState = () => {
            const path = window.location.pathname;
            navigateTo(path);
        };
        window.addEventListener('popstate', handlePopState);
        return () => window.removeEventListener('popstate', handlePopState);
    }, []);
    const navigateTo = (path) => {
        const matchedRoute = routes.find(route => {
            const routeRegex = new RegExp(`^${route.path.replace(/:(\w+)/g, '([^/]+)')}$`);
            return routeRegex.test(path);
        });
        if (matchedRoute) {
            const routeRegex = new RegExp(`^${matchedRoute.path.replace(/:(\w+)/g, '([^/]+)')}$`);
            const matches = path.match(routeRegex);
            const params = {};
            if (matches) {
                const paramNames = matchedRoute.path.match(/:(\w+)/g) || [];
                paramNames.forEach((param, index) => {
                    params[param.slice(1)] = matches[index + 1];
                });
            }
            setRouteParams(params);
            setCurrentPath(path);
            window.history.pushState({ path }, '', path);
        }
    };
    const currentRoute = routes.find(route => {
        const routeRegex = new RegExp(`^${route.path.replace(/:(\w+)/g, '([^/]+)')}$`);
        return routeRegex.test(currentPath);
    });
    const navigate = (url) => {
        navigateTo(url);
    };
    window.navigate = navigate;
    return (_jsx("div", { className: "app", children: currentRoute && _jsx(currentRoute.component, { routeParams: routeParams }) }));
}
//# sourceMappingURL=App.js.map