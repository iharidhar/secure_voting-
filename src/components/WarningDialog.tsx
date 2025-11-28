import { useNavigate } from "react-router-dom";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { XCircle } from "lucide-react";

interface WarningDialogProps {
  isOpen: boolean;
  onClose: () => void;
  onContinue?: () => void;
  title: string;
  description: string;
}

const WarningDialog = ({ isOpen, onClose, onContinue, title, description }: WarningDialogProps) => {
  const navigate = useNavigate();

  const handleAdminAccess = (e: React.MouseEvent) => {
    e.preventDefault();
    onClose();
    if (onContinue) {
      onContinue();
    } else {
      navigate('/admin');
    }
  };

  const handleCancel = () => {
    onClose();
    navigate('/');
  };

  if (!isOpen) return null;

  return (
    <AlertDialog open={isOpen} onOpenChange={onClose}>
      <AlertDialogContent className="max-w-lg w-full border-destructive border-4 bg-destructive/5">
        <AlertDialogHeader>
          <div className="flex flex-col items-center text-center">
            <XCircle className="h-16 w-16 text-destructive mb-4" />
            <AlertDialogTitle className="text-2xl font-bold text-destructive">
              {title}
            </AlertDialogTitle>
            <AlertDialogDescription className="text-lg text-muted-foreground mt-2">
              {description}
            </AlertDialogDescription>
          </div>
        </AlertDialogHeader>
        <AlertDialogFooter className="gap-3">
          <AlertDialogAction 
            onClick={handleCancel} 
            className="w-full bg-muted-foreground hover:bg-muted-foreground/90"
          >
            Cancel & Return Home
          </AlertDialogAction>
          <AlertDialogAction 
            onClick={handleAdminAccess} 
            className="w-full bg-destructive hover:bg-destructive/90"
          >
            I Understand & Continue to Admin
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default WarningDialog;
