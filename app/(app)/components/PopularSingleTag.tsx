import React from "react";
import { Typography } from "@/components/ui/Typography";
import { IPopularTag } from "./PopularTagsSection";
import Tag from "@/components/ui/Tag";

interface IPopularSingleTagProps {
  tag: IPopularTag;
}

const PopularSingleTag: React.FunctionComponent<IPopularSingleTagProps> = ({
  tag,
}) => {
  return (
    <div className=" p-4 flex gap-4 justify-between items-center">
      <Tag>{tag.label}</Tag>
      <Typography variant="body-sm">
        {tag.articleQuantity} {tag.articleQuantity > 1 ? "articals" : "artical"}
      </Typography>
    </div>
  );
};

export default PopularSingleTag;
