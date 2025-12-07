/**
 * Mock Amazon product data for testing
 * Use this when PA-API is not available and you want to test the UI
 */
const fetchProductDetails = async (asin) => {
  // Simulate API delay
  await new Promise(resolve => setTimeout(resolve, 1000));

  // Return mock data based on ASIN - Realistic product data for demo
  const mockProducts = {
    'B08N5WRWNW': {
      title: 'Ring Video Doorbell Pro 2 - 1536p HD video, improved motion detection, 3D motion detection, color night vision',
      bullets: [
        '1536p HD video with improved motion detection',
        '3D Motion Detection with Bird\'s Eye View',
        'Color Night Vision for better visibility',
        'Advanced Pre-Roll technology captures motion before it happens',
        'Compatible with Alexa for voice control'
      ],
      description: 'The Ring Video Doorbell Pro 2 features advanced motion detection with 3D motion zones, allowing you to see exactly what triggered an alert. With 1536p HD video and Color Night Vision, you\'ll get clear footage day or night. The device is compatible with Alexa and works with existing doorbell wiring.'
    },
    'B09B8V1LZ3': {
      title: 'Echo Dot (5th Gen, 2022 release) | Smart speaker with Alexa | Charcoal',
      bullets: [
        'Meet the all-new Echo Dot - Our most popular smart speaker with Alexa',
        'The sleek, compact design delivers crisp vocals and balanced bass for full sound',
        'Voice control your entertainment - Stream songs from Amazon Music, Apple Music, Spotify, and more',
        'Ready to help - Ask Alexa to play music, answer questions, play the news, check the weather, set alarms, and more',
        'Control your smart home - Use your voice to turn on lights, adjust thermostats, and lock doors with compatible devices'
      ],
      description: 'The Echo Dot is our most popular smart speaker with Alexa. The sleek, compact design delivers crisp vocals and balanced bass for full sound. Voice control your entertainment, ask questions, get news and weather, and control your smart home devices.'
    },
    'B0B7BP6CJN': {
      title: 'Samsung Galaxy Watch 6 Classic 47mm Smartwatch with Advanced Health Monitoring, Fitness Tracking',
      bullets: [
        '47mm classic design with rotating bezel for intuitive navigation',
        'Advanced health monitoring with heart rate, blood oxygen, and sleep tracking',
        'Fitness tracking with 90+ workout modes and GPS',
        'Long-lasting battery life up to 40 hours',
        'Water resistant up to 50 meters for swimming and water activities'
      ],
      description: 'The Samsung Galaxy Watch 6 Classic combines timeless design with cutting-edge technology. Monitor your health with advanced sensors, track your fitness goals, and stay connected with notifications and apps. The rotating bezel makes navigation effortless, while the durable design ensures it can keep up with your active lifestyle.'
    },
    'B08XVYZ1Y5': {
      title: 'Fire TV Stick 4K Max streaming device, Wi-Fi 6, includes Alexa Voice Remote',
      bullets: [
        '4K Ultra HD streaming with support for Dolby Vision, HDR, and HDR10+',
        'Wi-Fi 6 support for faster streaming and smoother performance',
        'Alexa Voice Remote with power and volume buttons',
        'Access to over 1 million movies and TV episodes',
        'Works with popular streaming services like Netflix, Prime Video, Disney+, and more'
      ],
      description: 'Upgrade your entertainment experience with the Fire TV Stick 4K Max. Stream your favorite content in stunning 4K Ultra HD with support for Dolby Vision and HDR. The Wi-Fi 6 support ensures smooth streaming even with multiple devices connected. Control everything with the Alexa Voice Remote and access millions of movies, TV shows, and apps.'
    },
    'B09JQMJSXY': {
      title: 'Apple AirPods Pro (2nd generation) with MagSafe Charging Case, Active Noise Cancellation',
      bullets: [
        'Active Noise Cancellation for immersive sound experience',
        'Adaptive EQ automatically tunes music to your ears',
        'Spatial Audio with dynamic head tracking',
        'MagSafe Charging Case with wireless charging support',
        'Up to 6 hours of listening time with ANC enabled'
      ],
      description: 'Experience premium sound quality with the Apple AirPods Pro 2nd generation. Active Noise Cancellation blocks out the world around you, while Adaptive EQ ensures perfect sound for your unique ear shape. Spatial Audio with dynamic head tracking creates a theater-like experience. The MagSafe Charging Case provides convenient wireless charging and extends battery life.'
    }
  };

  // Return mock data if available, otherwise generic data
  if (mockProducts[asin]) {
    return mockProducts[asin];
  }

  // Generic mock data
  return {
    title: `Sample Product Title for ASIN ${asin}`,
    bullets: [
      'High-quality product with excellent features',
      'Durable construction for long-lasting use',
      'Easy to use and install',
      'Great value for money',
      'Highly rated by customers'
    ],
    description: `This is mock product data for ASIN ${asin}. To get real product data, please set up Amazon Product Advertising API (PA-API) credentials. See AMAZON_API_SETUP.md for instructions.`
  };
};

module.exports = {
  fetchProductDetails
};

