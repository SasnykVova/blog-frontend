import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Card } from "@/components/ui/card";
import { Typography } from "@/components/ui/Typography";
import { getInitials } from "@/utils/getInitials";
import React from "react";

const RecentComments: React.FunctionComponent = () => {
  const comentsMocked = [
    {
      _id: "12",
      fullName: "John Doe",
      text: "I'm waiting for stable version of react 19",
      data: "2 days ago",
      avatar: "",
    },
  ];

  return (
    <Card className=" p-5 mb-8">
      <Typography as="h2" variant="h3" className="mb-5">
        Recent comments
      </Typography>
      <div>
        {comentsMocked.map(({ _id, fullName, text, data, avatar }) => (
          <div key={_id} className=" flex gap-2">
            <Avatar>
              <AvatarImage src={avatar} alt={fullName || "User"} />
              <AvatarFallback>{getInitials(fullName)}</AvatarFallback>
            </Avatar>
            <div>
              <div className="flex gap-4 justify-between items-center mb-2">
                <Typography as="span" variant="body" className=" font-medium">
                  {fullName}
                </Typography>
                <Typography as="span" variant="body-sm" className=" text-ring">
                  {data}
                </Typography>
              </div>
              <Typography variant="body">{text}</Typography>
            </div>
          </div>
        ))}
      </div>
    </Card>
  );
};

export default RecentComments;
