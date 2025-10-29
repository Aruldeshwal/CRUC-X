"use client";

import { 
  Box, Input, Textarea, Button, Stack, Heading, 
} from '@chakra-ui/react';
import { FormControl} from '@chakra-ui/form-control';
import { FormErrorMessage } from '@chakra-ui/form-control';
import { useToast } from '@chakra-ui/toast';
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import { noteService } from '../services/noteService';
import type { Note, NoteFormValues } from '../types/note';

const noteSchema = yup.object({
  title: yup.string().required('Title is essential, Sir.'),
  content: yup.string().required('Content cannot be absent.'),
}).required();

interface NoteFormProps {
  initialData?: Note; // Optional for editing
  onSuccess: (note: Note) => void;
  onCancel: () => void;
}

const NoteForm: React.FC<NoteFormProps> = ({ initialData, onSuccess, onCancel }) => {
  const toast = useToast();
  const isEditing = !!initialData;
  
  const { 
    register, 
    handleSubmit, 
    formState: { errors, isSubmitting } 
  } = useForm<NoteFormValues>({
    resolver: yupResolver(noteSchema),
    defaultValues: initialData || { title: '', content: '' }
  });

  const onSubmit = async (data: NoteFormValues) => {
    try {
      let resultNote: Note;
      if (isEditing && initialData) {
        // Update logic (CRUD - Update)
        resultNote = await noteService.updateNote(initialData._id, data);
        toast({ title: 'Note Updated!', status: 'success' });
      } else {
        // Creation logic (CRUD - Create)
        resultNote = await noteService.createNote(data);
        toast({ title: 'Note Created!', status: 'success' });
      }
      onSuccess(resultNote);
    } catch (error) {
      console.error('Note operation failed:', error);
      toast({ title: 'Operation Failed', description: 'Could not save the note.', status: 'error' });
    }
  };

  return (
    <Box>
      <Heading size="md" mb={4}>{isEditing ? 'Revise Memorandum' : 'Compose New Memorandum'}</Heading>
      <form onSubmit={handleSubmit(onSubmit)}>
        <Stack gap={3}>
          <FormControl isInvalid={!!errors.title}>
            <Input placeholder="Title of the Memorandum" {...register('title')} />
            <FormErrorMessage>{errors.title?.message}</FormErrorMessage>
          </FormControl>
          
          <FormControl isInvalid={!!errors.content}>
            <Textarea placeholder="The Content of the Memorandum" {...register('content')} />
            <FormErrorMessage>{errors.content?.message}</FormErrorMessage>
          </FormControl>

          <Stack direction="row" gap={3}>
            <Button 
              colorScheme="blue" 
              loading={isSubmitting} 
              type="submit"
            >
              {isEditing ? 'Commit Revisions' : 'Dispatch Memorandum'}
            </Button>
            <Button onClick={onCancel} variant="outline">
              Cancel
            </Button>
          </Stack>
        </Stack>
      </form>
    </Box>
  );
};

export default NoteForm;