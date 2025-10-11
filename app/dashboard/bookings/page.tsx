import { Separator } from '@/components/ui/separator'
import dynamic from 'next/dynamic'
import React from 'react'

// Dynamically import BookingList with no SSR to prevent errors
const BookingList = dynamic(() => import('./bookings-list'), { ssr: false })

function BookingsPage() {
  return (
    <div className='p-0'>
      <h2 className="text-2xl text-gray-800 p-2">Bookings</h2>
      <Separator className='bg-gray-300 w-full mb-4' />
      <BookingList />
    </div>
  )
}

export default BookingsPage
