import { Card } from "@/components/ui/card";
import { Typography } from "@/components/ui/Typography";
import React from "react";
import PopularSingleTag from "./PopularSingleTag";

export interface IPopularTag {
  _id: string;
  label: string;
  articleQuantity: number;
}

const PopularTagsSection: React.FunctionComponent = () => {
  const popularTagsMocked: IPopularTag[] = [
    { label: "React", _id: "react", articleQuantity: 25 },
    { label: "Next.js", _id: "nextjs", articleQuantity: 18 },
    { label: "TypeScript", _id: "typescript", articleQuantity: 30 },
    { label: "JavaScript", _id: "javascript", articleQuantity: 42 },
    { label: "CSS", _id: "css", articleQuantity: 15 },
    { label: "Tailwind", _id: "tailwind", articleQuantity: 1 },
  ];
  return (
    <Card className=" p-5 mb-8">
      <Typography as="h2" variant="h3" className="mb-5">
        Popular tags
      </Typography>
      <div>
        {popularTagsMocked.map((tag) => (
          <PopularSingleTag key={tag._id} tag={tag} />
        ))}
      </div>
    </Card>
  );
};

export default PopularTagsSection;
