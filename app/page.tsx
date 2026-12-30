import RequestForm from '../components/RequestForm';

export default function Home() {
  return (
    <main className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-bold mb-4">Mental Health Care Where There Aren't Enough Providers</h1>
      <p className="text-lg mb-6 text-slate-700">
        Rural America has roughly 30 mental health providers per 100,000 people — a third of urban levels. 
        Many counties have zero. Telehealth closes the distance.
      </p>
      <ul className="list-disc pl-5 mb-8 space-y-1 text-slate-700">
        <li>Appalachia, rural South, Midwest, Northwest hit hardest</li>
        <li>High demand for adult, youth, substance, and crisis support</li>
        <li>Licensed providers can serve multiple states via telehealth</li>
      </ul>

      <section className="bg-white p-8 rounded-xl shadow-lg mb-8">
        <h2 className="text-2xl font-bold mb-4">Request a Match</h2>
        <RequestForm />
      </section>

      <section className="bg-blue-50 p-6 rounded-lg">
        <h2 className="font-semibold text-lg mb-2">Providers</h2>
        <p>Licensed? Willing to do telehealth in rural states? Join the network — steady patients, flexible schedule. Contact us to get listed.</p>
      </section>
    </main>
  );
}
