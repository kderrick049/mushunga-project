import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useServerFn } from "@tanstack/react-start";
import { Plus } from "lucide-react";
import { saveArticle } from "@/lib/cms.functions";
import type { ArticleInput } from "@/lib/cms-schema";
import { useSiteEdit } from "@/components/site-edit";
import { ArticleEditor } from "@/components/admin-editors";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const BLANK: ArticleInput = {
  slug: "",
  title: "",
  summary: "",
  cover: "",
  sections: [{ title: "", paragraphs: [""] }],
  gallery: [],
  published: true,
};

/** On the News page, approved administrators add a story without leaving the page. */
export function NewsAdd() {
  const { admin } = useSiteEdit();
  const queries = useQueryClient();
  const [open, setOpen] = useState(false);
  const saveCall = useServerFn(saveArticle);
  const save = useMutation({
    mutationFn: (value: ArticleInput) => saveCall({ data: value }),
    onSuccess: async () => {
      await Promise.all([
        queries.invalidateQueries({ queryKey: ["website-content"] }),
        queries.invalidateQueries({ queryKey: ["admin"] }),
      ]);
      setOpen(false);
    },
  });
  if (!admin) return null;
  return (
    <div className="site-container pb-8">
      <Button
        onClick={() => {
          save.reset();
          setOpen(true);
        }}
      >
        <Plus /> Add news
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
          <DialogHeader>
            <DialogTitle>Add news</DialogTitle>
            <DialogDescription>
              Write the update, add a cover photo and any gallery photos, then save. It appears on
              the News page straight away unless you untick Published.
            </DialogDescription>
          </DialogHeader>
          <ArticleEditor
            initial={BLANK}
            busy={save.isPending}
            onCancel={() => setOpen(false)}
            onSave={(value) => save.mutate(value)}
          />
          {save.error && (
            <p role="alert" className="text-sm">
              {save.error.message}
            </p>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
