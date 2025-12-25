import CreateArticleBreadcrumbs from "./CreateArticleBreadcrumbs";
import CreateArticleForm from "./CreateArticleForm";

const CreateArticle: React.FunctionComponent = () => {
  return (
    <div className="max-w-200 mx-auto mb-8">
      <CreateArticleBreadcrumbs />
      <CreateArticleForm />
    </div>
  );
};

export default CreateArticle;
