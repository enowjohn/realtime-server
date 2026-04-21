const WebSocket = require('ws');
const http = require('http');

const server = http.createServer();
const wss = new WebSocket.Server({ server });

const generateRealtimeData = () => {
  const now = new Date();
  const timeLabels = [];
  
  for (let i = 5; i >= 0; i--) {
    const time = new Date(now - i * 4 * 60 * 60 * 1000);
    timeLabels.push(time.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  }

  return {
    timestamp: now.toISOString(),
    revenue: Math.floor(Math.random() * 50000) + 100000,
    revenueChange: parseFloat(((Math.random() * 20) - 10).toFixed(1)),
    activeUsers: Math.floor(Math.random() * 5000) + 5000,
    usersChange: parseFloat(((Math.random() * 15) - 5).toFixed(1)),
    conversionRate: parseFloat((Math.random() * 2 + 2).toFixed(1)),
    conversionChange: parseFloat(((Math.random() * 4) - 2).toFixed(1)),
    serverLoad: Math.floor(Math.random() * 30) + 30,
    loadChange: parseFloat(((Math.random() * 10) - 5).toFixed(1)),
    revenueData: timeLabels.map(time => ({
      time,
      value: Math.floor(Math.random() * 20000) + 10000
    })),
    userActivity: [
      { category: 'Desktop', value: Math.floor(Math.random() * 1000) + 1000 },
      { category: 'Mobile', value: Math.floor(Math.random() * 1500) + 1500 },
      { category: 'Tablet', value: Math.floor(Math.random() * 500) + 500 },
      { category: 'Smart TV', value: Math.floor(Math.random() * 300) + 200 },
      { category: 'Other', value: Math.floor(Math.random() * 200) + 100 }
    ],
    trafficSources: [
      { source: 'Direct', value: Math.floor(Math.random() * 20) + 25 },
      { source: 'Social', value: Math.floor(Math.random() * 15) + 20 },
      { source: 'Referral', value: Math.floor(Math.random() * 10) + 15 },
      { source: 'Organic', value: Math.floor(Math.random() * 10) + 10 },
      { source: 'Email', value: Math.floor(Math.random() * 5) + 5 }
    ],
    performanceData: timeLabels.map(time => ({
      time,
      responseTime: Math.floor(Math.random() * 50) + 80,
      cpuUsage: Math.floor(Math.random() * 30) + 40
    }))
  };
};

wss.on('connection', (ws) => {
  console.log('New client connected');
  
  // Send initial data immediately
  ws.send(JSON.stringify(generateRealtimeData()));
  
  // Send updated data every 2 seconds
  const interval = setInterval(() => {
    if (ws.readyState === WebSocket.OPEN) {
      ws.send(JSON.stringify(generateRealtimeData()));
    }
  }, 2000);

  ws.on('close', () => {
    console.log('Client disconnected');
    clearInterval(interval);
  });

  ws.on('error', (error) => {
    console.error('WebSocket error:', error);
    clearInterval(interval);
  });
});

const PORT = process.env.PORT || 8080;
server.listen(PORT, () => {
  console.log(`WebSocket server running on port ${PORT}`);
  console.log(`Dashboard will connect to ws://localhost:${PORT}`);
});
