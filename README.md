# E-Commerce Application

A full-stack e-commerce platform built with Node.js, Express, MongoDB, and React. This application provides a complete shopping experience with user authentication, product management, shopping cart functionality, and secure payment processing through Cashfree Payment Gateway.

## 🚀 Features

### Core Functionality
- **User Authentication**: JWT-based authentication with registration and login
- **Product Management**: Browse products by categories (Mouse, Shoes, etc.)
- **Shopping Cart**: Add, remove, and manage cart items
- **User Profile**: View and manage user information and orders
- **Responsive Design**: Mobile-friendly interface built with Tailwind CSS

### Payment Integration
- **Cashfree Payment Gateway**: Secure payment processing
- **Sandbox Environment**: Safe testing environment for payments
- **Order Management**: Complete order lifecycle tracking
- **Payment Verification**: Automatic payment status verification and updates
- **Webhook Support**: Real-time payment status notifications
- **Session Management**: Secure payment session handling

## 🛠️ Technology Stack

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB object modeling
- **JWT** - JSON Web Tokens for authentication
- **Cashfree PG SDK** - Payment gateway integration
- **Crypto** - Cryptographic functions for order ID generation
- **EJS** - Template engine for server-side rendering

### Frontend
- **React** - UI library
- **React Router** - Client-side routing
- **Axios** - HTTP client
- **Tailwind CSS** - Utility-first CSS framework
- **Cashfree JS SDK** - Frontend payment integration
- **Context API** - State management

## 🏗️ Low-Level Design

### Architecture Overview

The application follows a **Model-View-Controller (MVC)** architecture with clear separation of concerns:

```
┌─────────────────┐    ┌─────────────────┐    ┌─────────────────┐
│   Frontend      │    │   Backend       │    │   Database      │
│   (React)       │◄──►│   (Node.js)     │◄──►│   (MongoDB)     │
│                 │    │                 │    │                 │
│ • Components    │    │ • Controllers   │    │ • Schemas       │
│ • Pages         │    │ • Routes        │    │ • Collections   │
│ • Context       │    │ • Middleware    │    │ • Indexes       │
│ • Services      │    │ • Models        │    │                 │
└─────────────────┘    └─────────────────┘    └─────────────────┘
```

### Component Architecture

#### Backend Architecture

**Controllers Layer:**
- `authController.js` - Handles user authentication logic
- `cartController.js` - Manages shopping cart operations
- `payController.js` - Processes payment transactions
- `prodController.js` - Handles product CRUD operations
- `profileController.js` - Manages user profile data

**Routes Layer:**
- `authRoutes.js` - Authentication endpoints
- `cartRoutes.js` - Cart management endpoints
- `payRoutes.js` - Payment processing endpoints
- `prodRoutes.js` - Product management endpoints
- `profileRoutes.js` - Profile management endpoints

**Middleware Layer:**
- `authMidware.js` - JWT authentication middleware

**Database Layer:**
- `mongodb.js` - Database connection configuration
- Schema definitions for data modeling

#### Frontend Architecture

**Pages Layer:**
- `Home.jsx` - Landing page with product listings
- `LoginPage.jsx` - User authentication
- `PaymentPage.jsx` - Payment processing interface
- `ProductDetails.jsx` - Individual product view
- `ShoppingCart.jsx` - Cart management
- `Profile.jsx` - User profile management

**Components Layer:**
- `Header.jsx` - Navigation and branding
- `Footer.jsx` - Site footer
- `ProductList.jsx` - Product grid/list display
- `CategoryList.jsx` - Category navigation
- `SearchBar.jsx` - Product search functionality

**Context Layer:**
- `index.js` - Global state management for cart, user data

### Data Flow Architecture

#### User Authentication Flow
```
1. User submits login/register form
2. Frontend sends credentials to /auth/login
3. authController validates credentials
4. JWT token generated and returned
5. Token stored in localStorage
6. Subsequent requests include Authorization header
```

#### Product Browsing Flow
```
1. User navigates to home page
2. Frontend calls /product API
3. prodController fetches products from DB
4. Products returned as JSON
5. Frontend renders product grid
```

#### Payment Processing Flow
```
1. User initiates checkout
2. Frontend collects payment details
3. POST /payment/createOrder creates order
4. Cashfree session generated
5. Frontend loads Cashfree SDK
6. Payment modal displayed
7. User completes payment
8. Webhook/payment verification updates DB
```

### Database Design

#### Collections Overview

**Users Collection:**
```javascript
{
  _id: ObjectId,
  name: String,
  email: String (unique),
  password: String (hashed),
  phone: String,
  address: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Products Collection:**
```javascript
{
  _id: ObjectId,
  name: String,
  price: Number,
  description: String,
  category: String,
  image: String,
  asin: String,
  createdAt: Date,
  updatedAt: Date
}
```

**Carts Collection:**
```javascript
{
  _id: ObjectId,
  userId: ObjectId (ref: users),
  products: [{
    productId: ObjectId (ref: products),
    quantity: Number
  }],
  totalAmount: Number,
  createdAt: Date,
  updatedAt: Date
}
```

**Payments Collection:**
```javascript
{
  _id: ObjectId,
  order_id: String (unique),
  customer_details: {
    customer_id: String,
    customer_name: String,
    customer_email: String,
    customer_phone: String
  },
  payment_receipt: {
    cf_payment_id: String,
    payment_amount: Number,
    payment_time: Date,
    payment_status: String
  },
  order_date: Date,
  createdAt: Date,
  updatedAt: Date
}
```

**Orders Collection:**
```javascript
{
  _id: ObjectId,
  customer_id: String,
  order_id: String (unique),
  ordered_on: Date,
  shipping_date: Date,
  delivery_date: Date,
  total_cost: Number,
  status: String,
  createdAt: Date,
  updatedAt: Date
}
```

### API Design

#### RESTful Endpoints

**Authentication Endpoints:**
- `POST /auth/register` - Create new user account
- `POST /auth/login` - Authenticate user and return JWT

**Product Endpoints:**
- `GET /product` - Retrieve all products
- `GET /product/:id` - Get specific product details
- `GET /product/category/:category` - Get products by category

**Cart Endpoints:**
- `POST /cart/add` - Add item to cart
- `GET /cart` - Get user's cart items
- `DELETE /cart/remove/:id` - Remove item from cart

**Payment Endpoints:**
- `POST /payment/createOrder` - Create payment order
- `GET /payment?order_id={id}` - Get payment session ID
- `POST /payment/process` - Save payment data to DB
- `POST /payment/verify?order_id={id}` - Verify payment status
- `POST /payment/webhook` - Handle Cashfree webhooks

**Profile Endpoints:**
- `GET /profile` - Get user profile
- `PUT /profile/update` - Update user profile

### Security Design

#### Authentication & Authorization
- **JWT Tokens**: Stateless authentication with expiration
- **Password Hashing**: bcrypt for secure password storage
- **Middleware Protection**: Route-level authentication checks
- **CORS Configuration**: Restricted cross-origin access

#### Payment Security
- **Environment Variables**: Sensitive keys stored securely
- **Webhook Validation**: Signature verification for webhooks
- **Session Management**: Secure payment session handling
- **Data Encryption**: HTTPS for all payment communications

### Error Handling Design

#### Backend Error Handling
- **Try-Catch Blocks**: Comprehensive error catching
- **HTTP Status Codes**: Appropriate status code responses
- **Error Logging**: Detailed error logging for debugging
- **User-Friendly Messages**: Clear error messages for clients

#### Frontend Error Handling
- **Axios Interceptors**: Global error handling for API calls
- **User Feedback**: Toast notifications for errors
- **Fallback UI**: Graceful degradation on errors
- **Loading States**: User feedback during async operations

## 📁 Project Structure

```
/
├── Backend-V3/
│   ├── controller/          # Business logic controllers
│   │   ├── authController.js
│   │   ├── cartController.js
│   │   ├── payController.js
│   │   ├── prodController.js
│   │   └── profileController.js
│   ├── db/
│   │   └── mongodb.js       # Database connection
│   ├── middleware/
│   │   └── authMidware.js   # Authentication middleware
│   ├── routes/              # API route handlers
│   │   ├── authRoutes.js
│   │   ├── cartRoutes.js
│   │   ├── homeRoutes.js
│   │   ├── payRoutes.js
│   │   ├── prodRoutes.js
│   │   └── profileRoutes.js
│   ├── schema/              # MongoDB schemas
│   │   ├── Cart.js
│   │   ├── orders.js
│   │   ├── payment.js
│   │   ├── product.js
│   │   └── user.js
│   ├── views/               # EJS templates
│   ├── app.js               # Main server file
│   └── package.json
├── Frontend-V3/
│   ├── public/              # Static assets
│   ├── src/
│   │   ├── components/      # Reusable React components
│   │   ├── pages/           # Page components
│   │   ├── context/         # React context
│   │   ├── helpers/         # Utility functions
│   │   └── assets/          # Images and media
│   └── package.json
└── README.md
```
│   └── package.json
└── README.md
```

## 🔧 Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (v4.4 or higher)
- npm or yarn package manager
- Git

### Backend Setup

1. **Navigate to the backend directory:**
   ```bash
   cd Backend-V3
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Environment Configuration:**
   Create a `.env` file in the Backend-V3 directory:
   ```env
   PORT=3000
   MONGODB_URI=mongodb://localhost:27017/ecommerce
   JWT_SECRET=your_super_secure_jwt_secret_key_here
   CASHFREE_CLIENT_ID=your_cashfree_client_id
   CASHFREE_CLIENT_SECRET=your_cashfree_client_secret
   ```

4. **Database Setup:**
   - Ensure MongoDB is running on your system
   - The application will automatically create collections on first run

5. **Start the backend server:**
   ```bash
   # Development mode (with auto-restart)
   npm run dev
   
   # Production mode
   npm start
   ```

### Frontend Setup

1. **Navigate to the frontend directory:**
   ```bash
   cd Frontend-V3
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

### Application URLs
- **Frontend:** `http://localhost:5173`
- **Backend API:** `http://localhost:3000`

## 💳 Payment Integration Setup

### Cashfree Configuration

1. **Create a Cashfree Account:**
   - Sign up at [Cashfree](https://www.cashfree.com/)
   - Complete KYC verification for production access

2. **Get API Keys:**
   - Login to Cashfree Dashboard
   - Navigate to Payment Gateway → API Keys
   - Copy your Client ID and Client Secret

3. **Environment Setup:**
   - **Sandbox:** For testing (current setup)
   - **Production:** Change `Cashfree.XEnvironment = Cashfree.Environment.PRODUCTION` in `payController.js`

4. **Webhook Configuration:**
   - Set webhook URL in Cashfree dashboard
   - Use: `https://yourdomain.com/payment/webhook`
   - Enable events: `PAYMENT_SUCCESS`, `PAYMENT_FAILED`

### Payment Flow Architecture

#### High-Level Payment Flow
```
┌─────────────┐    ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
│   Frontend  │    │   Backend   │    │  Cashfree   │    │  Database   │
│             │    │             │    │             │    │             │
│ 1. Collect  │───►│ 2. Create   │───►│ 3. Process  │───►│ 4. Store    │
│    Payment  │    │    Order    │    │   Payment   │    │   Receipt   │
│   Details   │    │             │    │             │    │             │
└─────────────┘    └─────────────┘    └─────────────┘    └─────────────┘
         ▲                │                │                │
         │                ▼                ▼                ▼
         │       ┌─────────────┐    ┌─────────────┐    ┌─────────────┐
         │       │ 5. Verify   │    │ 6. Webhook  │    │ 7. Update   │
         └───────┤   Payment   │◄───┤   Notify    │───►│   Status    │
                 └─────────────┘    └─────────────┘    └─────────────┘
```

#### Detailed Payment Steps

1. **Order Creation** (`POST /payment/createOrder`)
   - Frontend sends order amount and customer details
   - Backend validates JWT token and extracts customer info
   - Generates unique order ID using crypto functions
   - Creates order in Cashfree system
   - Returns payment session ID

2. **Session Management**
   - Payment session stored temporarily in memory
   - Session ID retrieved via `GET /payment?order_id={id}`
   - Session expires after payment completion

3. **Payment Processing**
   - Frontend loads Cashfree JS SDK
   - Initializes checkout with session ID
   - Displays payment modal to user
   - Handles payment completion/cancellation

4. **Payment Verification** (`POST /payment/verify`)
   - Backend fetches payment details from Cashfree
   - Updates payment receipt in database
   - Triggers order status updates

5. **Webhook Handling** (`POST /payment/webhook`)
   - Receives real-time payment notifications
   - Validates webhook signature for security
   - Updates payment status automatically

### Payment Schema Design

```javascript
// Payment Collection Schema
{
  _id: ObjectId,                    // MongoDB auto-generated
  order_id: String,                 // Unique order identifier
  customer_details: {
    customer_id: String,            // User ID from JWT
    customer_name: String,          // Customer full name
    customer_email: String,         // Customer email
    customer_phone: String          // Customer phone number
  },
  payment_receipt: {                // Populated after payment
    cf_payment_id: String,          // Cashfree payment ID
    payment_amount: Number,         // Payment amount in INR
    payment_time: Date,             // Payment timestamp
    payment_status: String          // SUCCESS/FAILED/PENDING
  },
  order_date: Date,                 // Order creation date
  createdAt: Date,                  // Auto-generated timestamp
  updatedAt: Date                   // Auto-updated timestamp
}
```

### Payment Security Measures

- **Environment Variables:** Sensitive keys stored securely
- **JWT Authentication:** All payment endpoints protected
- **Webhook Signature Validation:** Prevents unauthorized webhook calls
- **Order ID Encryption:** Cryptographically secure order generation
- **HTTPS Only:** All payment communications encrypted
- **Session Expiry:** Payment sessions automatically expire

## 🔐 API Endpoints

### Authentication Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/auth/register` | Create new user account | No |
| POST | `/auth/login` | Authenticate user and return JWT | No |

### Product Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/product` | Retrieve all products | No |
| GET | `/product/:id` | Get specific product details | No |
| GET | `/product/category/:category` | Get products by category | No |

### Cart Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/cart/add` | Add item to cart | Yes |
| GET | `/cart` | Get user's cart items | Yes |
| DELETE | `/cart/remove/:id` | Remove item from cart | Yes |

### Payment Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| POST | `/payment/createOrder` | Create payment order | Yes |
| GET | `/payment?order_id={id}` | Get payment session ID | Yes |
| POST | `/payment/process` | Save payment data to DB | Yes |
| POST | `/payment/verify?order_id={id}` | Verify payment status | No |
| POST | `/payment/webhook` | Handle Cashfree webhooks | No |

### Profile Endpoints
| Method | Endpoint | Description | Auth Required |
|--------|----------|-------------|---------------|
| GET | `/profile` | Get user profile | Yes |
| PUT | `/profile/update` | Update user profile | Yes |

## 🗄️ Database Schema Details

### User Schema
```javascript
{
  _id: ObjectId,
  name: {
    type: String,
    required: true,
    trim: true
  },
  email: {
    type: String,
    required: true,
    unique: true,
    lowercase: true,
    trim: true
  },
  password: {
    type: String,
    required: true,
    minlength: 6
  },
  phone: {
    type: String,
    required: true
  },
  address: String,
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

### Product Schema
```javascript
{
  _id: ObjectId,
  name: {
    type: String,
    required: true
  },
  price: {
    type: Number,
    required: true,
    min: 0
  },
  description: String,
  category: {
    type: String,
    required: true
  },
  image: String,
  asin: {
    type: String,
    unique: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

### Cart Schema
```javascript
{
  _id: ObjectId,
  userId: {
    type: ObjectId,
    ref: 'User',
    required: true
  },
  products: [{
    productId: {
      type: ObjectId,
      ref: 'Product',
      required: true
    },
    quantity: {
      type: Number,
      required: true,
      min: 1,
      default: 1
    }
  }],
  totalAmount: {
    type: Number,
    required: true,
    min: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

### Order Schema
```javascript
{
  _id: ObjectId,
  customer_id: {
    type: String,
    required: true
  },
  order_id: {
    type: String,
    required: true,
    unique: true
  },
  ordered_on: Date,
  shipping_date: Date,
  delivery_date: Date,
  total_cost: Number,
  status: {
    type: String,
    enum: ['Pending', 'Processing', 'Shipped', 'Delivered', 'Cancelled'],
    default: 'Pending'
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}
```

## 🚀 Deployment

### Backend Deployment
1. **Environment Variables:**
   ```env
   PORT=3000
   MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/ecommerce
   JWT_SECRET=your_production_jwt_secret
   CASHFREE_CLIENT_ID=your_production_client_id
   CASHFREE_CLIENT_SECRET=your_production_client_secret
   ```

2. **Production Configuration:**
   - Change Cashfree environment to PRODUCTION in `payController.js`
   - Set up proper MongoDB Atlas connection
   - Configure webhook URLs for production

3. **Deployment Platforms:**
   - **Heroku:** `git push heroku main`
   - **AWS EC2:** Use PM2 for process management
   - **DigitalOcean App Platform:** Connect GitHub repository

### Frontend Deployment
1. **Build Production Bundle:**
   ```bash
   npm run build
   ```

2. **Environment Variables:**
   - Update API base URLs for production
   - Configure proper asset paths

3. **Deployment Platforms:**
   - **Netlify:** Drag & drop build folder or connect GitHub
   - **Vercel:** `vercel --prod`
   - **AWS S3 + CloudFront:** Static hosting with CDN

### Production Checklist
- [ ] Update all environment variables
- [ ] Change Cashfree to production mode
- [ ] Set up production database
- [ ] Configure production webhook URLs
- [ ] Enable HTTPS
- [ ] Set up monitoring and logging
- [ ] Configure CORS for production domain
- [ ] Test payment flow in production

## 🧪 Testing

### Payment Testing
- **Test Cards:** Use Cashfree's test card numbers
- **Success Scenario:** `4111 1111 1111 1111`
- **Failure Scenario:** `4000 0000 0000 0002`
- **Webhook Testing:** Use tools like ngrok for local webhook testing

### API Testing
- **Postman Collection:** Import the provided collection
- **Authentication:** Test JWT token handling
- **CRUD Operations:** Verify all endpoints work correctly
- **Error Handling:** Test edge cases and error responses

### End-to-End Testing
- **User Registration/Login Flow**
- **Product Browsing and Search**
- **Cart Management**
- **Payment Processing**
- **Order History**

## 🤝 Contributing

1. **Fork the Repository**
2. **Create Feature Branch:**
   ```bash
   git checkout -b feature/your-feature-name
   ```
3. **Make Changes and Test Thoroughly**
4. **Commit Changes:**
   ```bash
   git commit -m "Add: brief description of changes"
   ```
5. **Push to Branch:**
   ```bash
   git push origin feature/your-feature-name
   ```
6. **Create Pull Request**

### Code Standards
- Use ESLint configuration
- Follow React best practices
- Write meaningful commit messages
- Add tests for new features
- Update documentation

## 📝 License

This project is licensed under the ISC License.

## 📞 Support

For support or questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation

## 🔄 Future Enhancements

- [ ] **Multi-vendor Support:** Allow multiple sellers
- [ ] **Advanced Search:** Full-text search with filters
- [ ] **Order Tracking:** Real-time delivery tracking
- [ ] **Email Notifications:** Order confirmations and updates
- [ ] **Admin Dashboard:** Seller and admin management
- [ ] **Inventory Management:** Stock tracking and alerts
- [ ] **Wishlist Functionality:** Save products for later
- [ ] **Product Reviews:** User ratings and reviews
- [ ] **Mobile App:** React Native mobile application
- [ ] **Analytics:** Sales and user behavior analytics
- [ ] **Multi-language Support:** Internationalization
- [ ] **Payment Methods:** Add UPI, wallets, net banking
- [ ] Admin dashboard
- [ ] Inventory management
- [ ] Wishlist functionality
- [ ] Product reviews and ratings
