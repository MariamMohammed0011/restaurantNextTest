import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ReservationForm from "@/components/ReservationForm";

export default function Reservations() {
  return (
    <div>

      
      <section className="p-10">
        <h1 className="text-3xl font-bold text-center mb-8">
          Book a Table
        </h1>

        <ReservationForm />

      </section>

     

    </div>
  );
}