import React from "react";

const Card = ({ id, name, email }) => {
  return (
    <div className="bg-green-400 p-4 rounded-md w-80 text-center my-5 hover:scale-105 transition-all active:scale-100 cursor-pointer shadow-2xl">
      <img src={`https://robohash.org/${id}`} alt="robots" />
      <div>
        <h2 className="font-bold text-2xl">{name}</h2>
        <p className="">{email}</p>
      </div>
    </div>
  )
}

export default Card