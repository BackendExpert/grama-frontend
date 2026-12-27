import { BrowserRouter, Route, Routes } from 'react-router-dom'
import WebSite from '../layouts/WebSite'
import DefultError from '../component/Errors/DefultError'
import DashError from '../component/Dashboard/DashError'
import PrivateRoute from './PrivateRoute'
import Dashboard from '../layouts/Dashboard'



function App() {
    return (
        <BrowserRouter>
            <Routes>
                <Route path='/' element={<WebSite />} >
                    <Route path='*' element={<DefultError />} />
                </Route>


                <Route path='/main-dashboard/' element={<PrivateRoute roles={['SUPER_ADMIN', 'PLATFORM_AUDITOR']} ><Dashboard /></PrivateRoute>}>
                    <Route path='*' element={<PrivateRoute roles={['SUPER_ADMIN', 'PLATFORM_AUDITOR']} ><DashError /></PrivateRoute>} />
                </Route>

                <Route path='/dashboard/' element={<PrivateRoute roles={['SUPER_ADMIN', 'PLATFORM_AUDITOR', 'GRAMA_NILADHARI', 'DEVELOPMENT_OFFICER', 'STAFF', 'DATA_ENTRY_OFFICER', 'SOCIETY_MANAGER']} ><Dashboard /></PrivateRoute>}>
                    <Route path='*' element={<PrivateRoute roles={['SUPER_ADMIN', 'PLATFORM_AUDITOR', 'GRAMA_NILADHARI', 'DEVELOPMENT_OFFICER', 'STAFF', 'DATA_ENTRY_OFFICER', 'SOCIETY_MANAGER']} ><DashError /></PrivateRoute>} />
                </Route>



            </Routes>
        </BrowserRouter>
    )
}

export default App
