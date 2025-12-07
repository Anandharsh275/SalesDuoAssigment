# Amazon Product Optimizer

A full-stack web application that uses AI to optimize Amazon product listings. The app fetches product details from Amazon by ASIN, uses OpenAI to generate optimized versions (title, bullet points, description, and keywords), and stores the optimization history in a MySQL database.

## Features

- 🔍 **Product Fetching**: Automatically fetches product details (title, bullet points, description) from Amazon product pages
- 🤖 **AI Optimization**: Uses OpenAI GPT-4 to generate optimized, keyword-rich, and compliant product listings
- 📊 **Side-by-Side Comparison**: View original and optimized versions side-by-side
- 📝 **History Tracking**: Store and view optimization history for each ASIN
- 🎨 **Modern UI**: Beautiful, responsive React frontend with gradient design
- 💾 **Database Storage**: MySQL database to track all optimizations with timestamps

## Tech Stack

- **Backend**: Node.js, Express.js
- **Frontend**: React.js
- **Database**: MySQL
- **AI**: OpenAI GPT-4
- **Web Scraping**: Cheerio, Axios

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- MySQL (v5.7 or higher)
- npm or yarn
- OpenAI API key ([Get one here](https://platform.openai.com/api-keys))

## Setup Instructions

### 1. Clone the Repository

```bash
cd Amazonpro
```

### 2. Install Dependencies

Install all dependencies for root, server, and client:

```bash
npm run install-all
```

Or install them separately:

```bash
# Root dependencies
npm install

# Server dependencies
cd server
npm install
cd ..

# Client dependencies
cd client
npm install
cd ..
```

### 3. Database Setup

1. Start your MySQL server
2. Create a database (or it will be created automatically):

```sql
CREATE DATABASE amazon_optimizer;
```

3. The application will automatically create the required table on first run.

### 4. Environment Configuration

1. Copy the example environment file:

```bash
cp server/.env.example server/.env
```

2. Edit `server/.env` and fill in your configuration:

```env
PORT=5000
DB_HOST=localhost
DB_USER=root
DB_PASSWORD=your_mysql_password
DB_NAME=amazon_optimizer
OPENAI_API_KEY=your_openai_api_key_here
```

**Important**: Replace `your_mysql_password` with your actual MySQL root password and `your_openai_api_key_here` with your OpenAI API key.

### 5. Run the Application

#### Option 1: Run both server and client together (Recommended)

```bash
npm run dev
```

#### Option 2: Run separately

Terminal 1 (Backend):
```bash
npm run server
```

Terminal 2 (Frontend):
```bash
npm run client
```

The application will be available at:
- **Frontend**: http://localhost:3000
- **Backend API**: http://localhost:5000

## Usage

1. **Optimize a Product**:
   - Navigate to the "Optimize Product" tab
   - Enter an Amazon ASIN (e.g., `B08N5WRWNW`)
   - Click "Optimize"
   - View the side-by-side comparison of original vs optimized content

2. **View History**:
   - Navigate to the "View History" tab
   - See all past optimizations
   - Filter by ASIN if needed

## How It Works

### Product Fetching

The application uses web scraping to fetch product details from Amazon product pages. It:
- Sends HTTP requests with browser-like headers
- Parses HTML using Cheerio
- Extracts title, bullet points, and description
- Handles errors gracefully (invalid ASIN, network issues, etc.)

**Note**: For production use, consider using Amazon's Product Advertising API (PA-API) for more reliable and compliant data access.

### AI Optimization

The optimization process:
1. Takes the original product data
2. Sends it to OpenAI GPT-4 with a carefully crafted prompt
3. Receives optimized versions that are:
   - Keyword-rich but natural
   - Compliant with Amazon's policies
   - Persuasive and conversion-focused
   - Clear and concise
4. Returns structured JSON with optimized content and keyword suggestions

### Database Schema

The `optimizations` table stores:
- ASIN
- Original and optimized titles, bullets, descriptions
- Keywords
- Timestamps (created_at, updated_at)

## API Endpoints

- `POST /api/products/optimize` - Optimize a product by ASIN
  ```json
  {
    "asin": "B08N5WRWNW"
  }
  ```

- `GET /api/products/history` - Get all optimization history
- `GET /api/products/history/:asin` - Get history for a specific ASIN
- `GET /api/health` - Health check endpoint

## Project Structure

```
Amazonpro/
├── server/
│   ├── config/
│   │   └── database.js          # MySQL connection and initialization
│   ├── routes/
│   │   └── productRoutes.js     # API routes
│   ├── services/
│   │   ├── amazonScraper.js     # Amazon product fetching
│   │   └── aiOptimizer.js       # OpenAI integration
│   ├── .env                     # Environment variables (create this)
│   ├── .env.example             # Example environment file
│   ├── index.js                 # Express server entry point
│   └── package.json
├── client/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   │   ├── ProductOptimizer.js
│   │   │   ├── ProductOptimizer.css
│   │   │   ├── HistoryView.js
│   │   │   └── HistoryView.css
│   │   ├── App.js
│   │   ├── App.css
│   │   ├── index.js
│   │   └── index.css
│   └── package.json
├── .gitignore
├── package.json
└── README.md
```

## Troubleshooting

### Database Connection Issues

- Ensure MySQL is running
- Verify database credentials in `server/.env`
- Check that the database exists or can be created

### OpenAI API Errors

- Verify your API key is correct
- Check your OpenAI account has sufficient credits
- Ensure you have access to GPT-4 models

### Amazon Scraping Issues

- Amazon may block requests if too many are sent quickly
- Try with a different ASIN
- Check your internet connection
- Amazon's HTML structure may change; the scraper may need updates

### Port Already in Use

- Change the PORT in `server/.env`
- Or stop the process using port 5000/3000

## Legal Considerations

**Important**: This application uses web scraping to fetch Amazon product data. Please note:

1. **Terms of Service**: Web scraping may violate Amazon's Terms of Service. For production use, consider using Amazon's official Product Advertising API (PA-API).

2. **Rate Limiting**: The application includes basic error handling, but be mindful of request frequency to avoid being blocked.

3. **Compliance**: The AI-generated content is designed to be compliant with Amazon's policies, but always review and verify before using in actual listings.

## Future Enhancements

- [ ] Integration with Amazon Product Advertising API
- [ ] User authentication and accounts
- [ ] Export optimized content to CSV/JSON
- [ ] A/B testing suggestions
- [ ] SEO score calculation
- [ ] Bulk ASIN processing
- [ ] Comparison analytics

## License

MIT License - feel free to use this project for learning and development purposes.

## Support

For issues or questions, please check:
- Database connection settings
- OpenAI API key configuration
- Network connectivity
- Node.js and MySQL versions

---

**Built with ❤️ for Amazon sellers**

