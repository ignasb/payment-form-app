import {createTheme, ThemeProvider} from '@mui/material/styles';
import CssBaseline from '@mui/material/CssBaseline';
import PaymentForm from "./PaymentForm/PaymentForm.tsx";

const theme = createTheme();

function App() {
    return (
        <ThemeProvider theme={theme}>
            <CssBaseline/>
            <main>
                <PaymentForm />
            </main>
        </ThemeProvider>
    )
}

export default App
