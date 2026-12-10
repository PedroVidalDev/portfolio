import { Bounce, ToastContainer } from 'react-toastify'

import { GlobalStyle } from 'themes/globalStyle'

import { LanguageContextProvider } from 'contexts/LanguageContext'
import { ThemeContextProvider, useThemeContext } from 'contexts/ThemeContext'
import { AppRoutes } from './Routes'

const AppContent = () => {
  const { themeMode } = useThemeContext()

  return (
    <LanguageContextProvider>
      <GlobalStyle />
      <ToastContainer
        position='top-center'
        autoClose={2500}
        hideProgressBar={false}
        newestOnTop={false}
        closeOnClick={false}
        rtl={false}
        theme={themeMode}
        transition={Bounce}
      />
      <AppRoutes />
    </LanguageContextProvider>
  )
}

function App() {
  return (
    <ThemeContextProvider>
      <AppContent />
    </ThemeContextProvider>
  )
}

export default App
