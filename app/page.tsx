

export default function Home() {
  return (
    <div>

     

      <section className="text-center p-10">
        <h1 className="text-4xl font-bold">Welcome to Food Finder</h1>
        <p className="mt-4 text-gray-600">
          Discover the best restaurants around you
        </p>
      </section>

      <section className="grid grid-cols-3 gap-6 p-10">
        <div className="border p-4 rounded">
          <h2 className="text-xl font-bold">Italian Restaurant</h2>
          <p>Pizza, Pasta and more</p>
        </div>

        <div className="border p-4 rounded">
          <h2 className="text-xl font-bold">Asian Restaurant</h2>
          <p>Sushi, noodles and rice</p>
        </div>

        <div className="border p-4 rounded">
          <h2 className="text-xl font-bold">Fast Food</h2>
          <p>Burgers, fries and drinks</p>
        </div>
      </section>

      

    </div>
  );
}