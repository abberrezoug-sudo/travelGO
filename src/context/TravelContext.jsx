import { createContext, useContext, useEffect, useState } from 'react';
const TravelContext = createContext(null);
const load = (key, fallback) => { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } };
export function TravelProvider({children}) {
 const [favorites,setFavorites]=useState(()=>load('travelgo-favorites',[]));
 const [bookings,setBookings]=useState(()=>load('travelgo-bookings',[]));
 useEffect(()=>localStorage.setItem('travelgo-favorites',JSON.stringify(favorites)),[favorites]);
 useEffect(()=>localStorage.setItem('travelgo-bookings',JSON.stringify(bookings)),[bookings]);
 const toggleFavorite=id=>setFavorites(v=>v.includes(id)?v.filter(x=>x!==id):[...v,id]);
 const addBooking=booking=>setBookings(v=>[booking,...v]);
 const cancelBooking=id=>setBookings(v=>v.map(b=>b.reference===id?{...b,status:'Cancelled'}:b));
 return <TravelContext.Provider value={{favorites,bookings,toggleFavorite,addBooking,cancelBooking}}>{children}</TravelContext.Provider>;
}
export const useTravel=()=>useContext(TravelContext);
