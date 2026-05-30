import React, { useState } from "react";
import Shimmer from "./Shimmer";

const APITrigger = () => {
  // State to manage the input (quote reference), the fetched data, loading state, and any error that may occur
  const [quoteRef, setQuoteRef] = useState(""); // For storing user input (quote reference)
  const [quoteData, setQuoteData] = useState(null); // For storing the fetched quote data
  const [loading, setLoading] = useState(false); // To track if the API request is in progress
  const [error, setError] = useState(null); // To handle and display any errors that occur during the API call

  // Function to handle the API call
  const fetchQuoteData = async () => {
    // Indicating that the API call has started (loading state set to true)
    setLoading(true);
    setError(null); // Clear any previous errors
    setQuoteData(null); // Clear any previous data

    // Creating a new Headers object to set the request headers (in this case, content type)
    const headers = new Headers();
    headers.set("Content-Type", "application/json"); // The request body is being sent as JSON

    try {
      // Making the API request using the Fetch API
      const response = await fetch(
        "https://verisk-raas.azurewebsites.net:443/api/RAAS-TEST-Michigan-SouthCarolina-Virginia/triggers/Trigger/invoke?api-version=2022-05-01&sp=%2Ftriggers%2FTrigger%2Frun&sv=1.0&sig=btz1QrVD0m77xvgLBwscF-gvuWncR0TuVcpoSy-zWjo",
        {
          method: "POST", // API request is a POST
          headers: headers, // Sending the previously defined headers
          body: JSON.stringify({ quoteRef }), // Converting the quoteRef state to JSON and passing it as the body of the POST request
        }
      );

      // If the response is not OK (status code 200-299), throw an error
      if (!response.ok) {
        throw new Error("Network response was not ok"); // Error message for failed response
      }

      // Parse the JSON response from the API and store it in the quoteData state
      const data = await response.json();
      setQuoteData(data); // Update the state with the fetched data
      console.log(data); // Log the data to the console for debugging
    } catch (error) {
      // If an error occurs during the fetch (network error, bad response, etc.), store the error message in the error state
      setError(error.message);
    } finally {
      // Once the request is done (whether success or failure), set loading to false to stop the loading spinner
      setLoading(false);
    }
  };

  // Function to handle form submission when the user clicks the "Fetch Quote Data" button
  const handleSubmit = (e) => {
    e.preventDefault(); // Prevents the default form submission behavior (i.e., page refresh)

    // Check if the user entered a quoteRef
    if (quoteRef) {
      fetchQuoteData(); // If quoteRef is provided, call the function to make the API request
    } else {
      setError("Please enter a quoteRef"); // Show an error if the user didn't enter a quoteRef
    }
  };
  return (
    <div className="flex flex-col justify-center items-center min-h-screen">
      <form className="mb-4" onSubmit={handleSubmit}>
        <input
          type="text"
          className="border border-gray-300 rounded p-2 mr-2"
          placeholder="Enter QuoteRef - Q5A559"
          value={quoteRef}
          onChange={(e) => setQuoteRef(e.target.value)}
        />
        <button type="submit" className="bg-blue-500 text-white p-2 rounded">
          Fetch Quote Data
        </button>
      </form>

      {loading && (
        <div>
          <Shimmer />
        </div>
      )}
      {error && <div className="text-red-500">Error: {error}</div>}

      {quoteData && (
        <div className="bg-white p-8 rounded-lg shadow-lg">
          <h1 className="text-xl text-center font-bold mb-4">Quote Data</h1>
          <table className="table-auto w-full">
            <thead>
              <tr>
                <th className="px-4 py-2">Field</th>
                <th className="px-4 py-2">Value</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td className="border px-4 py-2">
                  AITypeDesignatedInsuredCountAgg
                </td>
                <td className="border px-4 py-2">
                  {quoteData.AITypeDesignatedInsuredCountAgg}
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">AITypeLessorCountAgg</td>
                <td className="border px-4 py-2">
                  {quoteData.AITypeLessorCountAgg}
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">AITypeWaiverCountAgg</td>
                <td className="border px-4 py-2">
                  {quoteData.AITypeWaiverCountAgg}
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">APIRaas_OH_api_version</td>
                <td className="border px-4 py-2">
                  {quoteData.APIRaas_OH_api_version}
                </td>
              </tr>
              <tr>
                <td className="border px-4 py-2">APIRaas_OH_sp</td>
                <td className="border px-4 py-2">{quoteData.APIRaas_OH_sp}</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">APIRaas_OH_sv</td>
                <td className="border px-4 py-2">{quoteData.APIRaas_OH_sv}</td>
              </tr>
              <tr>
                <td className="border px-4 py-2">APIRaas_sig</td>
                <td className="border px-4 py-2">{quoteData.APIRaas_sig}</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default APITrigger;
