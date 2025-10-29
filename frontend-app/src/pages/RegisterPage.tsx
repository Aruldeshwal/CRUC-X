"use client";

import {
  Box, 
  Button, 
  Input, 
  Stack, 
  // Removed decoupled components from @chakra-ui/react
} from '@chakra-ui/react';

// 1. Correct Modular Imports
import { useToast } from '@chakra-ui/toast';
import { 
  FormControl, 
  FormLabel, 
  FormErrorMessage 
} from '@chakra-ui/form-control';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import { registerSchema } from '../validation/authSchema';
import type { RegisterFormValues } from '../validation/authSchema';
import { Link as RouterLink, useNavigate } from 'react-router-dom';
import axios from 'axios';

// Ensure this matches your backend URL
const API_URL = 'http://localhost:5000/api/auth/signup'; 

const RegisterPage: React.FC = () => {
  const toast = useToast();
  const navigate = useNavigate();
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm<RegisterFormValues>({
    resolver: yupResolver(registerSchema),
  });

  const onSubmit = async (data: RegisterFormValues) => {
    try {
      const response = await axios.post(API_URL, data);
      
      // Store JWT token for subsequent protected requests
      localStorage.setItem('token', response.data.token); 
      
      toast({
        title: 'Registration Successful!',
        description: "Welcome, Sir! You are now logged in.",
        status: 'success',
        duration: 3000,
        isClosable: true,
      });
      navigate('/'); // Navigate to the protected dashboard
    } catch (error) {
      const errorMessage = axios.isAxiosError(error) 
        ? error.response?.data.message || 'Registration failed. A server error occurred.'
        : 'An unexpected error occurred.';

      toast({
        title: 'Error of the Highest Order',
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
          <FormControl isInvalid={!!errors.name}>
            <FormLabel htmlFor="name">Full Name</FormLabel>
            <Input id="name" type="text" {...register('name')} />
            <FormErrorMessage>{errors.name?.message}</FormErrorMessage>
          </FormControl>
          
          <FormControl isInvalid={!!errors.email}>
            <FormLabel htmlFor="email">Email Address</FormLabel>
            <Input id="email" type="email" {...register('email')} />
            <FormErrorMessage>{errors.email?.message}</FormErrorMessage>
          </FormControl>

          <FormControl isInvalid={!!errors.password}>
            <FormLabel htmlFor="password">Password</FormLabel>
            <Input id="password" type="password" {...register('password')} />
            <FormErrorMessage>{errors.password?.message}</FormErrorMessage>
          </FormControl>

          <Button 
            mt={4} 
            colorScheme="teal" 
            loading={isSubmitting} 
            type="submit"
          >
            Register & Enter the Fray
          </Button>
        </Stack>
      </form>
      <Box mt={4} textAlign="center">
        Already a member? <RouterLink to="/login" style={{ color: 'teal' }}>Login here.</RouterLink>
      </Box>
    </Box>
  );
};

export default RegisterPage;