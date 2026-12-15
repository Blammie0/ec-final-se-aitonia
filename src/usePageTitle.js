import { useEffect } from 'react'

// useEffect: заголовок вкладки для каждой страницы
export function usePageTitle(title) {
  useEffect(() => {
    document.title = title ? `${title} · Software Engineering · Engineering College` : 'Software Engineering · Engineering College'
  }, [title])
}
