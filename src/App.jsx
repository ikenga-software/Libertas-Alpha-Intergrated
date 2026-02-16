import { Route, Switch } from 'wouter'
import { Toaster } from 'react-hot-toast'
import Home from './pages/Home'
import Whitepaper from './pages/Whitepaper'
import About from './pages/About'
import Projects from './pages/Projects'
import Contact from './pages/Contact'
import NotFound from './pages/NotFound'

export default function App() {
    return (
        <>
            <Toaster
                position="bottom-right"
                toastOptions={{
                    style: {
                        background: '#1a0f3d',
                        color: '#fff',
                        border: '1px solid rgba(255,255,255,0.1)',
                    },
                }}
            />
            <Switch>
                <Route path="/" component={Home} />
                <Route path="/whitepaper" component={Whitepaper} />
                <Route path="/about" component={About} />
                <Route path="/projects" component={Projects} />
                <Route path="/contact" component={Contact} />
                <Route path="/support" component={Contact} />
                <Route component={NotFound} />
            </Switch>
        </>
    )
}
