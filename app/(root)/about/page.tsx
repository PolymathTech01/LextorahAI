async function getData() {
  // Artificial delay of 2 seconds to simulate loading
  await new Promise((resolve) => setTimeout(resolve, 2000));
  return {
    metrics: { users: 12345, sales: 56789 },
  };
}

export default async function About() {
  const data = await getData();

  return (
    <div style={{ padding: '20px' }}>
      <h1>Dashboard Overview</h1>
      <p>Total Users: {data.metrics.users}</p>
      <p>Total Sales: {data.metrics.sales}</p>
      {/* Other dashboard content */}
    </div>
  );
}
