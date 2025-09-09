import React from "react";
import Card from "./Card";

const CardList = ({filteredRobots}) => {
  return (
    <div className="flex gap-4 w-full flex-wrap justify-center">
      {
        filteredRobots.map((robot) => {
          return <Card key={robot.id} id={robot.id} name={robot.name} email={robot.email} />
        })
      }
    </div>
  )
}

export default CardList;