export default function ReservationForm() {
  return (
    <form className="flex flex-col gap-4 max-w-md mx-auto">

      <input
        type="text"
        placeholder="Your Name"
        className="border p-2"
      />

      <input
        type="number"
        placeholder="Number of People"
        className="border p-2"
      />

      <input
        type="date"
        className="border p-2"
      />

      <button className="bg-black text-white p-2">
        Reserve
      </button>

    </form>
  );
}