import './card.css'

import StarIcon from '../../assets/star.svg?react'

import { TRestaurant } from '../../types/TRestaurant.ts'

interface TProps extends TRestaurant {
  disabled: boolean
  onRateChange: (restaurantId: TRestaurant['id'], newRaiting: number) => void;
}

export const Card = ({ id, name, description, raiting, url, disabled, onRateChange }: TProps) => {
  return (
    <li className={`card ${disabled ? '--disabled' : ''}`}>
      <img src={url} alt={name}/>
      <h3>{name}</h3>
      <p>{description}</p>
      <div>
        {[...Array(5)].map((_, index) => (
          <button
            key={index}
            disabled={disabled}
            type="button"
            aria-label={`Оценка ${index + 1}`}
            onClick={() => onRateChange(id, index + 1)}
          >
            <StarIcon
              width={22}
              height={22}
              className={`star__icon ${index < raiting ? 'active' : ''}`}
            />
          </button>
        ))}
      </div>
    </li>
  )
}
