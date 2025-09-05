import { Alert, AlertTitle, Button, Box } from '@mui/material';
import { Refresh } from '@mui/icons-material';
import { useAppDispatch } from '../store/hooks';
import { clearError } from '../store/slices/charactersSlice';
import { clearGlobalError } from '../store/slices/uiSlice';

const ErrorAlert = ({ message, onRetry, type = 'global' }) => {
  const dispatch = useAppDispatch();

  const handleClearError = () => {
    if (type === 'global') {
      dispatch(clearGlobalError());
    } else {
      dispatch(clearError());
    }
  };

  const handleRetry = () => {
    if (onRetry) {
      onRetry();
    }
    handleClearError();
  };

  return (
    <Box sx={{ mb: 3 }}>
      <Alert
        severity="error"
        onClose={handleClearError}
        action={
          onRetry && (
            <Button
              color="inherit"
              size="small"
              onClick={handleRetry}
              startIcon={<Refresh />}
            >
              Retry
            </Button>
          )
        }
      >
        <AlertTitle>Error</AlertTitle>
        {message}
      </Alert>
    </Box>
  );
};

export default ErrorAlert;

