import { useEffect, useState } from "react";
import CoinRow from "./components/CoinTemp";
import "./App.css";

function App() {
  const [coins, setCoins] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchCoins = async () => {
      try {
        const response = await fetch(
          "https://api.coingecko.com/api/v3/coins/markets?vs_currency=usd&order=market_cap_desc&per_page=10&page=1&sparkline=false"
        );

        if (!response.ok) {
          throw new Error("Failed to fetch cryptocurrency data");
        }

        const data = await response.json();

        setCoins(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };

    fetchCoins();
  }, []);

  if (loading) {
    return <h2 className="status">Loading cryptocurrencies...</h2>;
  }

  if (error) {
    return <h2 className="status error">{error}</h2>;
  }

  return (
    <div className="app">
      <h1>Cryptocurrency Tracker</h1>
      <p className="subtitle">
        Top 10 cryptocurrencies by market capitalization
      </p>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Coin</th>
              <th>Price</th>
              <th>24h Change</th>
              <th>Market Cap</th>
              <th>Volume (24h)</th>
            </tr>
          </thead>

          <tbody>
            {coins.map((coin) => (
              <CoinRow key={coin.id} coin={coin} />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default App;
