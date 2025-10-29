"use client";

import {
  Box,
  Button,
  Input,
  Stack,
  // The following components are now imported separately in v2+
  // FormControl, FormLabel, useToast, FormErrorMessage,
} from "@chakra-ui/react"; // Core components remain here

// IMPORT NECESSARY UTILITIES FROM THEIR DEDICATED PACKAGES
import { useToast } from "@chakra-ui/toast";
import { 
  FormControl, 
  FormLabel, 
  FormErrorMessage 
} from "@chakra-ui/form-control";

import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { loginSchema } from '../validation/authSchema';
import type { LoginFormValues } from '../validation/authSchema';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import axios from 'axios';

// Ensure this matches your backend URL
const API_URL = 'http://localhost:5000/api/auth/login'; 

const LoginPage: React.FC = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm<LoginFormValues>({
    resolver: yupResolver(loginSchema),
  });

  const onSubmit = async (data: LoginFormValues) => {
    try {
      const response = await axios.post(API_URL, data);
      
      // Store JWT token for subsequent protected requests
      // Prudent measure: In a real application, consider using HttpOnly cookies
      // for greater security against XSS attacks, rather than localStorage.
      localStorage.setItem('token', response.data.token); 
      
      toast({
        title: 'Login Successful!',
        description: "Welcome back, Sir! You have been admitted.",
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/'); // Navigate to the protected dashboard
    } catch (error) {
      const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data.message || 'Login failed. A server error occurred.'
        : 'An unexpected error occurred.';

      toast({
        title: 'Authentication Barrier',
        description: errorMessage,
        status: 'error',
        duration: 5000,
        isClosable: true,
      });
    }
  };

  return (
    <Box maxW="md" mx="auto" mt={10} p={8} borderWidth={1} borderRadius="lg" boxShadow="lg">
      
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack gap={4}>
          {/* Email Form Control */}
          <FormControl isInvalid={!!errors.email}>
            <FormLabel htmlFor="email">Email Address</FormLabel>
            <Input id="email" type="email" {...register('email')} />
            <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
          </FormControl>

          {/* Password Form Control */}
          <FormControl isInvalid={!!errors.password}>
            <FormLabel htmlFor="password">Password</FormLabel>
            <Input id="password" type="password" {...register('password')} />
            <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
          </FormControl>

          <Button 
            mt={4} 
            colorScheme="purple" 
            loading={isSubmitting} 
            type="submit"
          >
            Enter the Domain
          </Button>
        </Stack>
      </form>
      <Box mt={4} textAlign="center">
        New to the manor? <RouterLink to="/register" style={{ color: 'purple' }}>Register here.</RouterLink>
      </Box>
    </Box>
  );
};

export default LoginPage;
