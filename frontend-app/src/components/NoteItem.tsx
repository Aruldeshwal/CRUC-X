 import { useState } from "react";
import {
  Box,
  Heading,
  Text,
  Button,
  Stack,
} from "@chakra-ui/react";
import { useToast } from "@chakra-ui/toast";
import type { Note } from "../types/note";
import { noteService } from "../services/noteService";
import NoteForm from "./NoteForm";

interface NoteItemProps {
  note: Note;
  onDelete: (id: string) => void;
  onUpdate: () => void;
}

const NoteItem: React.FC<NoteItemProps> = ({ note, onDelete, onUpdate }) => {
  const [isDeleting, setIsDeleting] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const toast = useToast();

  const handleDelete = async () => {
    if (!window.confirm("Are you certain you wish to obliterate this memorandum, Sir?")) return;
    setIsDeleting(true);
    try {
      await noteService.deleteNote(note._id);
      onDelete(note._id);
    } catch (error) {
      toast({ title: "Deletion Failed", status: "error" });
      setIsDeleting(false);
    }
  };

  const handleEditSuccess = () => {
    setIsEditing(false);
    onUpdate();
  };

  // --- Editing Mode ---
  if (isEditing) {
    return (
      <Box
        borderWidth="1px"
        borderColor="gray.400"
        bg="gray.800"
        rounded="md"
        color={'white'}
        p={4}
        shadow="sm"
      >
        <NoteForm
          initialData={note}
          onSuccess={handleEditSuccess}
          onCancel={() => setIsEditing(false)}
        />
      </Box>
    );
  }

  // --- Default View ---
  return (
    <Box
      borderWidth="1px"
      borderColor="gray.200"
      rounded="md"
      shadow="sm"
      p={4}
      bg="gray.700" 
      height="100%"
      display="flex"
      flexDirection="column"
      justifyContent="space-between"
      transition="all 0.2s"
      _hover={{ shadow: "md", transform: "translateY(-2px)" }}
    >
      {/* Header */}
      <Box mb={2}>
        <Heading size="md">{note.title}</Heading>
      </Box>

      {/* Body */}
      <Box flexGrow={1} mb={4} color="white">
        <Text color="white">{note.content}</Text>
      </Box>

      {/* Footer */}
      <Stack direction="row" gap={3}>
        <Button
          size="sm"
          colorScheme="orange"
          onClick={() => setIsEditing(true)}
        >
          Revise
        </Button>
        <Button
          size="sm"
          colorScheme="red"
          loading={isDeleting}
          onClick={handleDelete}
        >
          Obliterate
        </Button>
      </Stack>
    </Box>
  );
};

export default NoteItem;
