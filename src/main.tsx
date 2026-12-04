import {StrictMode} from 'react'
import {createRoot} from 'react-dom/client'
import {HashRouter} from 'react-router-dom'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/fraunces/wght-italic.css'
import '@fontsource-variable/inter'
import './styles.css'
import App from './App'
import {DemoProvider} from './state'

createRoot(document.getElementById('root')!).render(<StrictMode><HashRouter><DemoProvider><App/></DemoProvider></HashRouter></StrictMode>)
