export default function Schedule() {
  return (
    <section className="py-28 px-8">

      <h2 className="text-5xl font-bold text-center mb-16">
        Arena Schedule
      </h2>

      <div className="max-w-5xl mx-auto overflow-x-auto">

        <table className="w-full border border-gray-800 text-center">

          <thead className="bg-[#39FF14] text-black">
            <tr>
              <th className="p-5">Activity</th>
              <th className="p-5">Timing</th>
            </tr>
          </thead>

          <tbody>
            <tr className="border-t border-gray-800">
              <td className="p-5">Coaching Sessions</td>
              <td className="p-5">4 PM – 6 PM</td>
            </tr>

            <tr className="border-t border-gray-800">
              <td className="p-5">Court Booking</td>
              <td className="p-5">24 Hours on Weekends</td>
            </tr>

            <tr className="border-t border-gray-800">
              <td className="p-5">Turf Matches</td>
              <td className="p-5">Available Daily</td>
            </tr>
          </tbody>

        </table>

      </div>
    </section>
  );
}