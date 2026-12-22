# 🧭 WanderLust

A full-stack vacation rental web app inspired by Airbnb. Browse stays, view them on an interactive map, list your own property and leave reviews.

### 🔗 [View the live demo](https://wanderlust-slrx.onrender.com/listings)

> The first load may take a little while if the server has been idle.

![Node.js](https://img.shields.io/badge/Node.js-22.17.1-339933?logo=nodedotjs&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?logo=mongodb&logoColor=white)
![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?logo=bootstrap&logoColor=white)

## ✨ Features

- **Listings:** create, view, edit and delete property listings.
- **Authentication:** sign up, log in and log out with Passport.js, then return to the page you were trying to reach.
- **Authorization:** only a listing's owner can edit or delete it, and only a review's author can delete the review.
- **Reviews and ratings:** star ratings with written comments. Deleting a listing also deletes its reviews.
- **Image uploads:** listing photos are stored on Cloudinary.
- **Maps:** locations are geocoded and shown with Mapbox.
- **Sessions and feedback:** sessions persist in MongoDB, with flash messages for user actions.
- **Tax label toggle:** show an "+18% GST" note next to prices.
- **Responsive UI:** built with Bootstrap.

## 🛠️ Tech Stack

| Layer | Technologies |
|---|---|
| Frontend | EJS, EJS-Mate, Bootstrap 5, Font Awesome, CSS, JavaScript |
| Backend | Node.js, Express 5 |
| Database | MongoDB Atlas, Mongoose |
| Authentication | Passport.js, passport-local-mongoose, express-session, connect-mongo |
| Validation | Joi |
| Media and maps | Cloudinary, Multer, Mapbox |
| Hosting | Render |

The server follows an MVC structure.

## 📁 Project Structure

```
WanderLust/
├── controllers/     # Request handling logic
├── models/          # Listing, Review and User schemas
├── routes/          # Express routers
├── views/           # EJS templates (layouts, includes, listings, users)
├── public/          # CSS, client-side JS and images
├── utils/           # Error class and async wrapper
├── init/            # Database seed script and sample data
├── app.js           # Application entry point
├── middleware.js    # Auth, ownership and validation middleware
├── schema.js        # Joi validation schemas
└── cloudConfig.js   # Cloudinary setup
```

## 🚀 Getting Started

### Prerequisites

- Node.js 22.17.1
- A [MongoDB Atlas](https://www.mongodb.com/atlas) database
- A [Cloudinary](https://cloudinary.com/) account
- A [Mapbox](https://www.mapbox.com/) access token

### Installation

1. Clone the repository:

   ```bash
   git clone <your-repository-url>
   cd WanderLust
   npm install
   ```

2. Create a `.env` file in the project root:

   ```env
   ATLASDB_URL=your_mongodb_connection_string
   SECRET=your_session_secret
   MAP_TOKEN=your_mapbox_public_token
   CLOUD_NAME=your_cloudinary_cloud_name
   CLOUD_API_KEY=your_cloudinary_api_key
   CLOUD_API_SECRET=your_cloudinary_api_secret
   ```

   `MAP_TOKEN` is sent to the browser, so use a public token (`pk.…`), never a secret one.

3. Start the server:

   ```bash
   node app.js
   ```

4. Open [http://localhost:8080/listings](http://localhost:8080/listings).

### Seed sample data (optional)

> ⚠️ This **deletes all existing listings** before inserting the samples.

Sign up in the app first, then replace the `owner` ID in `init/index.js` with your user's `_id` from the database. Then run:

```bash
cd init
node index.js
```

## 🗺️ Routes

| Method | Route | Description | Access |
|---|---|---|---|
| GET | `/listings` | All listings | Public |
| GET | `/listings/add` | New listing form | Logged in |
| POST | `/listings` | Create a listing | Logged in |
| GET | `/listings/:id` | Listing details | Public
