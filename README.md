# The Dawat Place - Restaurant Website

A restaurant website built with Node.js, Express, EJS, MongoDB Atlas, and the MVC pattern.

## Features

- **Home page** with introduction, featured dishes, and links to other pages (25pts)
- **Menu page** showcasing all dishes by category with prices and descriptions (25pts)
- **Reservations page** with a form connected to MongoDB Atlas that collects and stores data (25pts)
- **WYSIWYG editor** (TinyMCE) for special requests on the reservation form (10pts)
- **MVC structure** with consistent lowercase-hyphenated naming conventions (15pts)
- **Local images folder** in `public/images/` for all assets

## Project Structure

```
├── controllers/
│   ├── home-controller.js    # Home page logic
│   ├── menu-controller.js    # Menu page logic
│   └── reservation-controller.js  # Reservations logic
├── models/
│   └── Reservation.js        # Mongoose schema
├── routes/
│   ├── home-routes.js
│   ├── menu-routes.js
│   └── reservation-routes.js
├── views/
│   ├── pages/
│   │   ├── home.ejs
│   │   ├── menu.ejs
│   │   ├── reservations.ejs
│   │   └── not-found.ejs
│   └── partials/
│       ├── head.ejs
│       ├── nav.ejs
│       └── footer.ejs
├── public/
│   ├── css/
│   │   └── styles.css
│   └── images/              # Add your images here
├── index.js                  # Main app entry point (Express app + server)
└── package.json
```

## Setup

1. Install dependencies:

   ```bash
   npm install
   ```

2. Create a `.env` file from `.env.example` and add your MongoDB Atlas connection string:

   ```
   MONGO_URI=mongodb+srv://<username>:<password>@<cluster>.mongodb.net/<database>?retryWrites=true&w=majority
   ```

3. Add your images to the `public/images/` folder with these filenames:
   - `hero-restaurant.jpg`
   - `dish-risotto.jpg`
   - `dish-salmon.jpg`
   - `dish-chocolate.jpg`
   - `menu-caprese.jpg`
   - `menu-seafood-pasta.jpg`
   - `menu-beef.jpg`
   - `menu-tiramisu.jpg`
   - `menu-panna-cotta.jpg`

4. Start the app:

   ```bash
   npm run dev
   ```

The app will run on `http://localhost:3000`.

## MongoDB Atlas

The reservations form saves each booking to MongoDB Atlas with the following fields:
- **name** - Customer name
- **email** - Customer email
- **phone** - Customer phone
- **date** - Reservation date
- **time** - Reservation time
- **guests** - Number of guests (1-7+)
- **message** - Special requests (supports HTML from the WYSIWYG editor)
- **timestamps** - Created and updated timestamps

## Technologies Used

- **Node.js** - JavaScript runtime
- **Express** - Web framework
- **EJS** - Templating engine
- **MongoDB Atlas** - Cloud database
- **Mongoose** - MongoDB ODM
- **TinyMCE** - WYSIWYG editor
