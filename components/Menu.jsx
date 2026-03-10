"use client"

import * as React from "react"
import Image from "next/image"
import { Card, CardContent } from "@/components/ui/card"
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel"

import Error from "@/components/Error"
export default function MenuCarousel() {
  const [error, setError] = React.useState(null)

  const items = [
    { name: "Pizza", price: "$12", image: "/pizza.avif" },
    { name: "Burger", price: "$10", image: "/burger.png" },
    { name: "krisbi", price: "$11", image: "/krisbi.avif" },
    { name: "sushi", price: "$8", image: "/sushi.avif" },
  ]
 React.useEffect(() => {
    try {
      if (!items || items.length === 0) {
        throw new Error("لا توجد أكلات لعرضها حاليا")
      }
      // ممكن هنا أي تحقق آخر للبيانات
    } catch (err) {
      setError(err)
    }
  }, [])

  if (error) {
    return <Error message={error.message} />
  }

  return (
    <div className="w-full max-w-6xl mx-auto  h-96">
      <Carousel className="w-full">
        <CarouselContent>
          {items.map((item, index) => (
            <CarouselItem
              key={index}
              className="basis-full md:basis-1/2 lg:basis-1/3"
            >
             <Card className="overflow-hidden rounded-xl shadow-lg group border-2 border-amber-600">
               <div className="relative w-full aspect-[3/2] overflow-hidden rounded-t-xl">
  <Image
    src={item.image}
    alt={item.name}
    fill
     quality={100}
    className="object-cover object-center transition-transform duration-500 group-hover:scale-110"
    onError={(e) => {
                      e.currentTarget.src = "/images/default.jpg" // fallback للصورة
                      setError(new Error(`الصورة ${item.name} غير موجودة`))
                    }}
  
  />

  <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition flex items-center justify-center bg-black/50 rounded-t-xl">
    <p className="text-white font-bold">
      {item.name} - {item.price}
    </p>
  </div>
</div>

                <CardContent className="p-4">
                  <h2 className="text-xl font-semibold">{item.name}</h2>
                  <p className="text-gray-600">{item.price}</p>
                </CardContent>
              </Card>
            </CarouselItem>
          ))}
        </CarouselContent>

        <CarouselPrevious className="left-2" />
        <CarouselNext className="right-2" />
      </Carousel>
    </div>
  )
}