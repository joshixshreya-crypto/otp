import { Alert, Snackbar } from "@mui/material";
import { createContext, useState } from "react";

export const SnackbarContext = createContext();
type SnackbarProviderProps = {
  children: React.ReactNode;
};
export const SnackbarProvider = ({ children}:SnackbarProviderProps) => {
  const [snackbar, setSnackbar] = useState({
    open: false,
    severity: "",
    message: "",
  });

  const showSnackbar = ( message: string,severity: string) => {
    setSnackbar({ open: true  ,message , severity});
  };
  const handleClose = () =>{
    setSnackbar((prev)=>({...prev , open: false}))
  }
  const value = {
    showSnackbar,
  };
  return (
    <SnackbarContext.Provider value={value}>
      {children}

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3000}
        onClose={handleClose}
         anchorOrigin={{ vertical: "top", horizontal: "center" }} 

      >
        <Alert severity={snackbar.severity} onClose={handleClose}>
          {snackbar.message}
        </Alert>
      </Snackbar>
    </SnackbarContext.Provider>
  );
};
