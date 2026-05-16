const menuItems = [
  {
    _id: '1',
    name: 'Caprese Salad',
    category: 'Appetizers',
    description: 'Fresh mozzarella, tomato, basil, and balsamic reduction.',
    price: 12,
    image: '/images/menu-caprese.png'
  },
  {
    _id: '2',
    name: 'Bruschetta',
    category: 'Appetizers',
    description: 'Toasted sourdough topped with tomato, garlic, basil, and olive oil.',
    price: 10,
    image: '/images/menu-bruschetta.png'
  },
  {
    _id: '3',
    name: 'Seafood Pasta',
    category: 'Mains',
    description: 'Fresh scallops, shrimp, and calamari in a light white wine sauce.',
    price: 28,
    image: '/images/menu-seafood-pasta.png'
  },
  {
    _id: '4',
    name: 'Beef Tenderloin',
    category: 'Mains',
    description: 'Prime cut with herb crust, served with truffle mashed potatoes.',
    price: 42,
    image: '/images/menu-beef.png'
  },
  {
    _id: '5',
    name: 'Mushroom Risotto',
    category: 'Mains',
    description: 'Creamy arborio rice with wild mushrooms, parmesan, and herbs.',
    price: 26,
    image: '/images/menu-mushroom-risotto.png'
  },
  {
    _id: '6',
    name: 'Chicken Parmesan',
    category: 'Mains',
    description: 'Breaded chicken cutlet with marinara, mozzarella, and linguine.',
    price: 30,
    image: '/images/menu-chicken-parm.png'
  },
  {
    _id: '7',
    name: 'Truffle Pasta',
    category: 'Mains',
    description: 'Hand-tossed pasta with truffle cream, parmesan, and cracked pepper.',
    price: 34,
    image: '/images/menu-truffle-pasta.png'
  },
  {
    _id: '8',
    name: 'Tiramisu',
    category: 'Desserts',
    description: 'Classic Italian dessert with mascarpone, espresso, and cocoa powder.',
    price: 9,
    image: '/images/menu-tiramisu.png'
  },
  {
    _id: '9',
    name: 'Chocolate Mousse',
    category: 'Desserts',
    description: 'Light whipped dark chocolate mousse finished with cocoa dust.',
    price: 11,
    image: '/images/menu-chocolate-mousse.png'
  },
  {
    _id: '10',
    name: 'Panna Cotta',
    category: 'Desserts',
    description: 'Silky vanilla panna cotta with fresh berries and berry coulis.',
    price: 8,
    image: '/images/menu-panna-cotta.png'
  },
  {
    _id: '11',
    name: 'Lemon Tart',
    category: 'Desserts',
    description: 'Bright lemon curd tart with buttery crust and powdered sugar.',
    price: 10,
    image: '/images/menu-lemon-tart.png'
  }
];

function getMenuPage(req, res) {
  const categories = [...new Set(menuItems.map(item => item.category))];
  res.render('pages/menu', {
    pageTitle: 'Menu',
    menuItems,
    categories
  });
}

module.exports = {
  getMenuPage
};
