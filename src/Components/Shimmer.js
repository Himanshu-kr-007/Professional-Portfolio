import React from 'react';

const Shimmer = () => {
  const shimmerRows = Array(7).fill(null); // Assuming 7 rows for the table skeleton

  return (
    <div className="bg-white p-8 rounded-lg shadow-lg">
      <h1 className="text-xl font-bold mb-4">Loading Quote Data...</h1>
      <table className="table-auto w-full">
        <thead>
          <tr>
            <th className="px-4 py-2">Field</th>
            <th className="px-4 py-2">Value</th>
          </tr>
        </thead>
        <tbody>
          {shimmerRows.map((_, index) => (
            <tr key={index}>
              <td className="border px-4 py-2">
                <div className="h-6 bg-gray-200 animate-pulse rounded"></div>
              </td>
              <td className="border px-4 py-2">
                <div className="h-6 bg-gray-200 animate-pulse rounded"></div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Shimmer;
