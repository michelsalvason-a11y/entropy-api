export default async function handler(req, res) {
  const value = Math.round(40 + Math.random() * 60); // 40–100 range
  res.setHeader("Cache-Control","s-maxage=30, stale-while-revalidate");
  res.status(200).json({
    entropy: value,
    updatedAt: new Date().toISOString()
  });
}
