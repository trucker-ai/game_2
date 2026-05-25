import { useState, useEffect } from 'react'
import Index from './pages/index'
import CaseDetail from './pages/case'
import Investigation from './pages/investigation'
import Inference from './pages/inference'
import Accuse from './pages/accuse'
import Review from './pages/review'
import Shop from './pages/shop'
import Profile from './pages/profile'

interface Route {
  path: string
  component: React.ComponentType<{ routeParams?: Record<string, string> }>
}

const routes: Route[] = [
  { path: '/', component: Index },
  { path: '/case/:id', component: CaseDetail },
  { path: '/investigation/:caseId', component: Investigation },
  { path: '/inference/:caseId', component: Inference },
  { path: '/accuse/:caseId', component: Accuse },
  { path: '/review/:caseId', component: Review },
  { path: '/shop', component: Shop },
  { path: '/profile', component: Profile }
]

export default function App() {
  const [currentPath, setCurrentPath] = useState('/')
  const [routeParams, setRouteParams] = useState<Record<string, string>>({})

  useEffect(() => {
    const handlePopState = () => {
      const path = window.location.pathname
      navigateTo(path)
    }

    window.addEventListener('popstate', handlePopState)
    return () => window.removeEventListener('popstate', handlePopState)
  }, [])

  const navigateTo = (path: string) => {
    const matchedRoute = routes.find(route => {
      const routeRegex = new RegExp(`^${route.path.replace(/:(\w+)/g, '([^/]+)')}$`)
      return routeRegex.test(path)
    })

    if (matchedRoute) {
      const routeRegex = new RegExp(`^${matchedRoute.path.replace(/:(\w+)/g, '([^/]+)')}$`)
      const matches = path.match(routeRegex)
      const params: Record<string, string> = {}

      if (matches) {
        const paramNames = matchedRoute.path.match(/:(\w+)/g) || []
        paramNames.forEach((param, index) => {
          params[param.slice(1)] = matches[index + 1]
        })
      }

      setRouteParams(params)
      setCurrentPath(path)
      window.history.pushState({ path }, '', path)
    }
  }

  const currentRoute = routes.find(route => {
    const routeRegex = new RegExp(`^${route.path.replace(/:(\w+)/g, '([^/]+)')}$`)
    return routeRegex.test(currentPath)
  })

  const navigate = (url: string) => {
    navigateTo(url)
  }

  // 将 navigate 方法挂载到全局，供组件使用
  ;(window as any).navigate = navigate

  return (
    <div className="app">
      {currentRoute && <currentRoute.component routeParams={routeParams} />}
    </div>
  )
}
