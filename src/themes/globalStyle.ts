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
        min-height: 100%;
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
        min-height: 100vh;
        overflow: hidden;
        color-scheme: dark;
        background:
            radial-gradient(circle at 14% 12%, rgba(123, 77, 255, 0.24), transparent 32%),
            radial-gradient(circle at 84% 14%, rgba(255, 122, 26, 0.2), transparent 26%),
            radial-gradient(circle at 55% 52%, rgba(123, 77, 255, 0.08), transparent 42%),
            linear-gradient(140deg, rgba(255, 122, 26, 0.05) 0%, transparent 38%, rgba(123, 77, 255, 0.08) 100%),
            linear-gradient(180deg, var(--color-bg-end) 0%, var(--color-bg-start) 100%);
    }

    #root{
        position: relative;
        display: flex;
        align-items: stretch;
        justify-content: flex-start;
        width: 100%;
        min-height: 100vh;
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
