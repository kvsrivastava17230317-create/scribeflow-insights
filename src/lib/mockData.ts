export type Product = {
  id: string;
  name: string;
  source: "Amazon" | "Newegg" | "BestBuy" | "Micro Center";
  price: number;
  change: number;
  image: string;
  trend: { day: number; price: number }[];
};

const trend = (base: number) =>
  Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    price: Math.round(base + Math.sin(i / 3) * base * 0.04 + (Math.random() - 0.5) * base * 0.05),
  }));

export const products: Product[] = [
  {
    id: "p1",
    name: "NVIDIA RTX 5090 Founders Edition",
    source: "Amazon",
    price: 1999,
    change: -3.4,
    image: "https://images.unsplash.com/photo-1591488320449-011701bb6704?w=200&h=200&fit=crop",
    trend: trend(2050),
  },
  {
    id: "p2",
    name: "AMD Radeon RX 9070 XT",
    source: "Newegg",
    price: 749,
    change: 5.1,
    image: "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?w=200&h=200&fit=crop",
    trend: trend(720),
  },
  {
    id: "p3",
    name: "NVIDIA RTX 5080 Super",
    source: "BestBuy",
    price: 1299,
    change: 1.2,
    image: "https://images.unsplash.com/photo-1623934199716-dc28818a6ff8?w=200&h=200&fit=crop",
    trend: trend(1280),
  },
  {
    id: "p4",
    name: "Intel Arc B770",
    source: "Micro Center",
    price: 379,
    change: -8.7,
    image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=200&h=200&fit=crop",
    trend: trend(410),
  },
];

export type Topic = {
  id: string;
  topic: string;
  score: number; // -1..1
  mentions: number;
};

export const topics: Topic[] = [
  { id: "t1", topic: "AI Regulation", score: -0.62, mentions: 4820 },
  { id: "t2", topic: "Open Source LLMs", score: 0.78, mentions: 9120 },
  { id: "t3", topic: "GPU Shortage", score: -0.41, mentions: 3210 },
  { id: "t4", topic: "Quantum Computing", score: 0.55, mentions: 1840 },
  { id: "t5", topic: "Crypto Crash", score: -0.81, mentions: 7650 },
  { id: "t6", topic: "Apple Vision", score: 0.34, mentions: 5230 },
  { id: "t7", topic: "Rust Adoption", score: 0.71, mentions: 2410 },
  { id: "t8", topic: "Data Privacy", score: -0.27, mentions: 6190 },
];

export const tagCloud = [
  { tag: "transformer", weight: 92 },
  { tag: "RAG", weight: 78 },
  { tag: "agents", weight: 70 },
  { tag: "edge-AI", weight: 55 },
  { tag: "fine-tuning", weight: 64 },
  { tag: "RLHF", weight: 48 },
  { tag: "diffusion", weight: 60 },
  { tag: "MoE", weight: 41 },
  { tag: "vector-db", weight: 52 },
  { tag: "inference", weight: 70 },
  { tag: "open-weights", weight: 58 },
  { tag: "multimodal", weight: 67 },
];

export type JobZone = {
  id: string;
  city: string;
  country: string;
  count: number;
  delta: number;
  lat: number;
  lng: number;
};

export const jobZones: JobZone[] = [
  { id: "j1", city: "San Francisco", country: "USA", count: 4821, delta: 12.3, lat: 37.77, lng: -122.42 },
  { id: "j2", city: "New York", country: "USA", count: 4210, delta: 4.1, lat: 40.71, lng: -74.0 },
  { id: "j3", city: "London", country: "UK", count: 3120, delta: -2.4, lat: 51.5, lng: -0.12 },
  { id: "j4", city: "Berlin", country: "DE", count: 2540, delta: 8.6, lat: 52.52, lng: 13.4 },
  { id: "j5", city: "Bangalore", country: "IN", count: 5210, delta: 18.9, lat: 12.97, lng: 77.59 },
  { id: "j6", city: "Tokyo", country: "JP", count: 1890, delta: 1.2, lat: 35.68, lng: 139.69 },
  { id: "j7", city: "Toronto", country: "CA", count: 2010, delta: 6.4, lat: 43.65, lng: -79.38 },
];

export type ScraperStatus = {
  id: string;
  name: string;
  uptime: number;
  status: "healthy" | "degraded" | "down";
  itemsPerHour: number;
};

export const scrapers: ScraperStatus[] = [
  { id: "s1", name: "Scraper-01 / Amazon", uptime: 99.98, status: "healthy", itemsPerHour: 1240 },
  { id: "s2", name: "Scraper-02 / Newegg", uptime: 99.4, status: "healthy", itemsPerHour: 980 },
  { id: "s3", name: "Scraper-03 / Reddit", uptime: 92.1, status: "degraded", itemsPerHour: 410 },
  { id: "s4", name: "Scraper-04 / LinkedIn", uptime: 100, status: "healthy", itemsPerHour: 1530 },
  { id: "s5", name: "Scraper-05 / HN", uptime: 0, status: "down", itemsPerHour: 0 },
];

export const initialLogs: string[] = [
  "[INFO] Scraper-01: 200 OK - 45 items fetched from amazon.com/gpus",
  "[INFO] Scraper-04: 200 OK - 128 jobs scraped from linkedin/sf",
  "[WARN] Scraper-03: 429 Too Many Requests - backing off 30s",
  "[INFO] Sentiment-Engine: classified 1,204 mentions (avg score 0.21)",
  "[INFO] Scraper-02: 200 OK - 67 items fetched from newegg.com",
  "[ERROR] Scraper-05: ECONNRESET - retrying in 60s",
  "[INFO] Pipeline: flushed 4,910 records to warehouse",
];

export const totalRecords = 12_408_213;