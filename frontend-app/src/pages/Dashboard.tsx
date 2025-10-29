"use client";

import { useState, useEffect } from 'react';
import { 
  Box, Heading, Button, Flex, Text, Stack,  
  SimpleGrid, Spinner 
} from '@chakra-ui/react';
import { useToast } from '@chakra-ui/toast';
import { useAuthActions } from '../utils/auth';
import { noteService } from '../services/noteService';
import type { Note } from '../types/note';

// Import the new components we are about to create
import NoteForm from '../components/NoteForm'; 
import NoteItem from '../components/NoteItem'; 

const Dashboard: React.FC = () => {
    const { logout } = useAuthActions();
    const toast = useToast();

    // 1. State for Notes and Loading
    const [notes, setNotes] = useState<Note[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isFormOpen, setIsFormOpen] = useState(false); // For the creation/edit form

    // 2. Function to fetch notes (CRUD - Read)
    const fetchNotes = async () => {
        try {
            const data = await noteService.getNotes();
            setNotes(data);
        } catch (error) {
            console.error('Failed to fetch notes:', error);
            toast({
                title: 'Access Denied!',
                description: 'Could not load notes. Please log in again.',
                status: 'error',
                isClosable: true,
            });
        } finally {
            setIsLoading(false);
        }
    };

    // Load notes on mount
    useEffect(() => {
        fetchNotes();
    }, []);

    // 3. Handlers for CRUD operations (passed down)
    const handleNoteCreated = (newNote: Note) => {
        setNotes((prev) => [newNote, ...prev]);
        setIsFormOpen(false);
        toast({ title: 'Note Created!', status: 'success' });
    };

    const handleNoteDeleted = (id: string) => {
        setNotes((prev) => prev.filter(note => note._id !== id));
        toast({ title: 'Note Removed!', status: 'info' });
    };
    
    // NOTE: Update logic will be handled inside NoteItem/NoteForm

    return (
        <Box p={8} maxW="6xl" mx="auto">
            <Flex justify="space-between" align="center" mb={6}>
                <Heading as="h1" size="xl">The Grand Repository</Heading>
                <Stack direction="row" gap={4}>
                    <Button colorScheme="green" onClick={() => setIsFormOpen(true)}>
                        Create New Note
                    </Button>
                    <Button colorScheme="red" onClick={logout}>
                        Logout
                    </Button>
                </Stack>
            </Flex>
            
            <Box mb={8}>
                {/* 4. The Creation Form (CRUD - Create) */}
                {isFormOpen && (
                    <Box mb={6} p={5} borderWidth="1px" borderRadius="lg" bg="gray.800" color={'white'}>
                        <NoteForm 
                            onSuccess={handleNoteCreated} 
                            onCancel={() => setIsFormOpen(false)}
                        />
                    </Box>
                )}
            </Box>

            <Heading as="h2" size="lg" mb={4}>Your Current Memoranda</Heading>

            {/* 5. Display Notes (CRUD - Read) */}
            {isLoading ? (
                <Flex justify="center"><Spinner size="xl" /></Flex>
            ) : notes.length === 0 ? (
                <Text>No notes yet. Commence the creation of your first memorandum, Sir!</Text>
            ) : (
                <SimpleGrid columns={{ base: 1, md: 2, lg: 3 }} gap={6}>
                    {notes.map((note) => (
                        <NoteItem 
                            key={note._id} 
                            note={note} 
                            onDelete={handleNoteDeleted} 
                            onUpdate={fetchNotes} // Re-fetch all notes after update for simplicity
                        />
                    ))}
                </SimpleGrid>
            )}
        </Box>
    );
};

export default Dashboard;