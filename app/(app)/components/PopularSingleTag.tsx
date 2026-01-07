import React from "react";
import Tag from "@/components/ui/Tag";
import { IPopularTag } from "@/types/interfaces/general/popularTag.interface";

interface IPopularSingleTagProps {
  tag: IPopularTag;
}

const PopularSingleTag: React.FunctionComponent<IPopularSingleTagProps> = ({
  tag,
}) => {
  return (
    <Tag>
      {tag._id} ({tag.count})
    </Tag>
  );
};

export default PopularSingleTag;
