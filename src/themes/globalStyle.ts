import { createGlobalStyle } from 'styled-components'

export const GlobalStyle = createGlobalStyle`
    :root {
        --color-bg-start: ${({ theme }) => theme.COLORS.DARKER_PRIMARY};
        --color-bg-end: #090714;
        --color-primary: ${({ theme }) => theme.COLORS.PRIMARY};
        --color-accent-warm: ${({ theme }) => theme.COLORS.ACCENT_WARM};
        --color-accent-cool: ${({ theme }) => theme.COLORS.ACCENT_COOL};
        --surface-main: ${({ theme }) => theme.COLORS.SURFACE_1};
    }

    html {
        width: 100%;
        height: 100%;
        height: 100dvh;
        overflow: hidden;
        background: var(--color-bg-start);
    }

    *{
        margin: 0;
        padding: 0;
        box-sizing: border-box;
        text-decoration: none;
        position: relative;

        scroll-behavior: smooth;
        scrollbar-width: thin;
    }

    body {
        font-family: "Poppins", sans-serif;
        width: 100%;
        height: 100%;
        height: 100dvh;
        overflow: hidden;
        color-scheme: ${({ theme }) => theme.MODE};
        background: ${({ theme }) => theme.COLORS.COMIC_PAPER};
    }

    #root{
        position: relative;
        display: flex;
        align-items: stretch;
        justify-content: flex-start;
        width: 100%;
        height: 100vh;
        height: 100dvh;
        background: transparent;
        overflow: hidden;
        isolation: isolate;
    }

    *::-webkit-scrollbar {
        width: 8px;
        background-color: transparent;
    }

    *::-webkit-scrollbar-track {
        background: transparent;
    }

    *::-webkit-scrollbar-thumb {
        background-color: var(--color-primary);
        border-radius: 4px;
    }

    *::-webkit-scrollbar-button {
        display: none;
        height: 0;
        width: 0;
    }

    *::-webkit-scrollbar-button:start:decrement,
    *::-webkit-scrollbar-button:end:increment {
        display: none;
        height: 0;
        width: 0;
    }

    /* Firefox */
    * {
        scrollbar-width: thin;
        scrollbar-color: var(--color-primary) transparent;
    }

    @keyframes fadeIn {
        from {
            opacity: 0;
            transform: translateY(10px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`
