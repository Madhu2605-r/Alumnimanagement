import React from 'react';
import { Box, Button, Container, TextField, Typography } from '@mui/material';
import { Formik } from 'formik';
import * as yup from 'yup';
import { useParams, useNavigate } from 'react-router-dom';

const resetPasswordSchema = yup.object().shape({
  newPassword: yup.string().min(8, 'Password must be at least 8 characters').required('Required'),
  confirmPassword: yup.string()
    .oneOf([yup.ref('newPassword'), null], 'Passwords must match')
    .required('Required')
});

const ResetPasswordPage = () => {
  const { token } = useParams();
  const navigate = useNavigate();

  const handleSubmit = (values, { setSubmitting }) => {
    console.log('Reset token:', token);
    console.log('New password:', values.newPassword);
    // TODO: Handle password reset logic
    setSubmitting(false);
    navigate('/login', { state: { message: 'Password has been reset successfully!' } });
  };

  return (
    <Container maxWidth="sm">
      <Box sx={{ mt: 8, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
        <Typography component="h1" variant="h4">
          Reset Your Password
        </Typography>
        
        <Formik
          initialValues={{
            newPassword: '',
            confirmPassword: ''
          }}
          validationSchema={resetPasswordSchema}
          onSubmit={handleSubmit}
        >
          {({ values, errors, touched, handleChange, handleSubmit, isSubmitting }) => (
            <Box component="form" onSubmit={handleSubmit} sx={{ mt: 1, width: '100%' }}>
              <TextField
                margin="normal"
                required
                fullWidth
                name="newPassword"
                label="New Password"
                type="password"
                id="newPassword"
                autoComplete="new-password"
                value={values.newPassword}
                onChange={handleChange}
                error={touched.newPassword && Boolean(errors.newPassword)}
                helperText={touched.newPassword && errors.newPassword}
              />
              
              <TextField
                margin="normal"
                required
                fullWidth
                name="confirmPassword"
                label="Confirm New Password"
                type="password"
                id="confirmPassword"
                value={values.confirmPassword}
                onChange={handleChange}
                error={touched.confirmPassword && Boolean(errors.confirmPassword)}
                helperText={touched.confirmPassword && errors.confirmPassword}
              />
              
              <Button
                type="submit"
                fullWidth
                variant="contained"
                sx={{ mt: 3, mb: 2 }}
                disabled={isSubmitting}
              >
                Reset Password
              </Button>
            </Box>
          )}
        </Formik>
      </Box>
    </Container>
  );
};

export default ResetPasswordPage;
