'use client';

import {useState} from 'react';
import {Thermometer} from 'lucide-react';
import {seed,load} from './model.mjs';

const kg = new Intl.NumberFormat('en-IN');
const chambers = seed.chambers.map(chamber => ({...chamber,occupied:load(seed,chamber.id)}));
const totalFree = chambers.reduce((sum,chamber)=>sum+chamber.capacity-chamber.occupied,0);

export default function FacilityPreview() {
  const [selected,setSelected] = useState(chambers[0]);
  return <section className="floorPreview" id="facility" aria-labelledby="floor-title">
    <div className="floorHeading"><h2 id="floor-title">Storage floor</h2><span>Sample data</span></div>
    <div className="floorSummary"><div><strong>{kg.format(totalFree)} kg</strong><span>available across the facility</span></div><span>{chambers.length} chambers</span></div>
    <div className="floorGrid" aria-label="Select a chamber">
      {chambers.map(chamber=><button key={chamber.id} className="floorRoom" type="button" onClick={()=>setSelected(chamber)} aria-pressed={selected.id===chamber.id}>
        <span className="roomName">{chamber.name}</span><span className="roomTemp">{chamber.temp} °C</span>
        <progress value={chamber.occupied} max={chamber.capacity} aria-label={chamber.name+' occupied capacity'}/>
      </button>)}
    </div>
    <div className="roomDetails" aria-live="polite">
      <div><Thermometer size={17} aria-hidden="true"/><strong>{selected.name}</strong><span>{selected.temp} °C setpoint</span></div>
      <span><strong>{kg.format(selected.capacity-selected.occupied)} kg</strong> free</span>
    </div>
  </section>;
}
