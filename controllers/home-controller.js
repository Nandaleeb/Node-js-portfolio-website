const featuredDishes = [
  {
    title: 'Signature Risotto',
    description: 'Creamy arborio rice with wild mushrooms and truffle oil.',
    image: '/images/dish-risotto.png'
  },
  {
    title: 'Grilled Salmon',
    description: 'Fresh Atlantic salmon with lemon herb butter and seasonal vegetables.',
    image: '/images/dish-salmon.png'
  },
  {
    title: 'Chocolate Delight',
    description: 'Decadent dark chocolate cake with raspberry compote and vanilla cream.',
    image: '/images/dish-chocolate.png'
  }
];

const quickLinks = [
  {
    label: 'View Menu',
    href: '/menu'
  },
  {
    label: 'Make Reservation',
    href: '/reservations'
  }
];

function getHomePage(req, res) {
  res.render('pages/home', {
    pageTitle: 'Home',
    featuredDishes,
    quickLinks
  });
}

module.exports = {
  getHomePage
};
