import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LangProvider } from './i18n/index.jsx'
import { ThemeProvider } from './theme.jsx'
import Layout from './components/Layout.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <BrowserRouter>
          <Routes>
            <Route element={<Layout />}>
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LangProvider>
    </ThemeProvider>
  )
}
