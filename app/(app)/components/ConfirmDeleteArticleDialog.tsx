import { useDeleteArticle } from "@/services/api/artical/deleteArticle";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Spinner } from "@/components/ui/spinner";
import { DialogTitle } from "@radix-ui/react-dialog";
import React, { useEffect } from "react";
import { toast } from "sonner";

interface IConfirmDeleteArticleDialog {
  open: boolean;
  selectedArticleId: string;
  onOpenChange: () => void;
  setSelectedArticleId: (id: string) => void;
}

const ConfirmDeleteArticleDialog: React.FunctionComponent<
  IConfirmDeleteArticleDialog
> = ({ open, onOpenChange, selectedArticleId, setSelectedArticleId }) => {
  const {
    mutate: deleteArticle,
    isPending,
    isSuccess,
    isError,
    error,
  } = useDeleteArticle();

  useEffect(() => {
    if (isSuccess) {
      setSelectedArticleId("");
      onOpenChange();
      toast.success("Article successfully deleted!");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess]);

  useEffect(() => {
    if (isError) {
      toast.error(error.message);
    }
  }, [isError, error]);

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogTitle className=" font-semibold text-xl">
          Delete article
        </DialogTitle>
        <DialogDescription>
          Are you sure you want to delete the article?
        </DialogDescription>
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="outline">Cancel</Button>
          </DialogClose>
          <Button
            variant="destructive"
            className="text-white"
            onClick={() => deleteArticle(selectedArticleId)}
            disabled={isPending}
          >
            {isPending ? (
              <>
                <Spinner /> Loading...
              </>
            ) : (
              "Delete"
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default ConfirmDeleteArticleDialog;
