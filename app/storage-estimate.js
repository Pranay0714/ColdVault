'use client';

import {useState} from 'react';
import {cost} from './model.mjs';

const currency = new Intl.NumberFormat('en-IN',{style:'currency',currency:'INR',maximumFractionDigits:2});
const number = new Intl.NumberFormat('en-IN');

export default function StorageEstimate() {
  const [quantity,setQuantity] = useState(250);
  const [days,setDays] = useState(7);
  const rate = 2;
  return <div className="estimateForm">
    <label htmlFor="estimate-weight">Shipment weight <strong>{number.format(quantity)} kg</strong></label>
    <input id="estimate-weight" type="range" min="50" max="1000" step="50" value={quantity} onChange={e=>setQuantity(Number(e.target.value))}/>
    <label htmlFor="estimate-days">Storage duration <strong>{days} days</strong></label>
    <input id="estimate-days" type="range" min="1" max="30" value={days} onChange={e=>setDays(Number(e.target.value))}/>
    <div className="estimateTotal"><span>Example storage fee<small>{currency.format(rate)} per kg per day</small></span><output htmlFor="estimate-weight estimate-days">{currency.format(cost({quantity,days,rate}))}</output></div>
  </div>;
}
