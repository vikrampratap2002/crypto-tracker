
function CoinRow({ coin }) {
  return (
    <tr>
      <td className="coin-info">
        <img
          src={coin.image}
          alt={coin.name}
          className="coin-image"
        />
        <span>{coin.name}</span>
        <span className="symbol">
          {coin.symbol.toUpperCase()}
        </span>
      </td>

      <td>${coin.current_price?.toLocaleString()}</td>

      <td className={
        coin.price_change_percentage_24h >= 0
          ? "positive"
          : "negative"
      }>
        {coin.price_change_percentage_24h?.toFixed(2)}%
      </td>

      <td>${coin.market_cap?.toLocaleString()}</td>

      <td>${coin.total_volume?.toLocaleString()}</td>
    </tr>
  );
}

export default CoinRow;
