import { CardProps } from '@/interfaces';
import Image from 'next/image';
import { useRouter } from 'next/router';
import React from 'react';

const Card: React.FC<CardProps> = ({ name, image, price, rating }) => {
  const router = useRouter();

  const handleClick = () => {
    router.push(`/property/${encodeURIComponent(name)}`);
  };

  return (
    <div
      onClick={handleClick}
      className="w-full bg-white rounded-lg shadow-md overflow-hidden cursor-pointer border hover:border-2 "
    >
      <Image
        src={image}
        alt={name}
        width={400}
        height={192}
        className="w-full h-48 object-top object-cover"
      />
      <div className="p-4">
        <h3 className="font-semibold text-lg">{name}</h3>
        <p className="text-sm text-gray-500">Price: ${price} / night</p>
        <p className="text-sm text-yellow-500">Rating: {rating} ⭐</p>
      </div>
    </div>
  );
};

export default Card;
