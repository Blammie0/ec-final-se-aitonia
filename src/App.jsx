import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { LangProvider } from './i18n/index.jsx'
import { ThemeProvider } from './theme.jsx'
import Layout from './components/Layout.jsx'
import Home from './pages/Home.jsx'
import About from './pages/About.jsx'
import Curriculum from './pages/Curriculum.jsx'
import Technologies from './pages/Technologies.jsx'
import Teachers from './pages/Teachers.jsx'
import Career from './pages/Career.jsx'
import Projects from './pages/Projects.jsx'
import News from './pages/News.jsx'
import NewsItem from './pages/NewsItem.jsx'
import Contacts from './pages/Contacts.jsx'
import Quiz from './pages/Quiz.jsx'
import NotFound from './pages/NotFound.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <LangProvider>
        <BrowserRouter basename={import.meta.env.BASE_URL}>
          <Routes>
            <Route element={<Layout />}>
              <Route index element={<Home />} />
              <Route path="about" element={<About />} />
              <Route path="curriculum" element={<Curriculum />} />
              <Route path="technologies" element={<Technologies />} />
              <Route path="teachers" element={<Teachers />} />
              <Route path="career" element={<Career />} />
              <Route path="projects" element={<Projects />} />
              <Route path="news" element={<News />} />
              <Route path="news/:id" element={<NewsItem />} />
              <Route path="contacts" element={<Contacts />} />
              <Route path="quiz" element={<Quiz />} />
              <Route path="*" element={<NotFound />} />
            </Route>
          </Routes>
        </BrowserRouter>
      </LangProvider>
    </ThemeProvider>
  )
}
