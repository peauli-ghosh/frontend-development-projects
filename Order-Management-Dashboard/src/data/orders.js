const customers = [
  ['Olivia Rhye', 'olivia@acme.co'],
  ['Phoenix Baker', 'phoenix@acme.co'],
  ['Lana Steiner', 'lana@acme.co'],
  ['Demi Wilkinson', 'demi@acme.co'],
  ['Candice Wu', 'candice@acme.co'],
  ['Natali Craig', 'natali@acme.co'],
  ['Drew Cano', 'drew@acme.co'],
  ['Orlando Diggs', 'orlando@acme.co'],
  ['Andi Lane', 'andi@acme.co'],
  ['Kate Morrison', 'kate@acme.co'],
  ['Jude Harris', 'jude@acme.co'],
  ['Riley Cooper', 'riley@acme.co']
];

const products = [
  ['Studio Headphones', 'Electronics'],
  ['Everyday Backpack', 'Accessories'],
  ['Ceramic Table Lamp', 'Home'],
  ['Linen Shirt', 'Apparel'],
  ['Wireless Keyboard', 'Electronics'],
  ['Canvas Tote', 'Accessories'],
  ['Cotton Throw', 'Home'],
  ['Running Jacket', 'Apparel'],
  ['Desk Speaker', 'Electronics'],
  ['Leather Wallet', 'Accessories']
];

const statuses = ['Completed', 'Processing', 'Pending', 'Cancelled'];
const amounts = [129, 248, 86, 175, 319, 64, 142, 229, 98, 285, 154, 72, 410, 118, 196, 89, 267, 136, 342, 105, 219, 74, 188, 295, 156, 93, 375, 124, 238, 167];

export const orders = Array.from({ length: 30 }, (_, index) => {
  const daysAgo = (index * 3 + (index % 4) * 2) % 89;
  const date = new Date();
  date.setDate(date.getDate() - daysAgo);
  const customer = customers[index % customers.length];
  const product = products[(index * 3 + 2) % products.length];
  const status = statuses[(index * 7 + Math.floor(index / 3)) % statuses.length];
  const amount = amounts[index];
  return {
    id: `ORD-${String(1048 + index).padStart(5, '0')}`,
    customer: customer[0],
    email: customer[1],
    product: product[0],
    category: product[1],
    date: date.toISOString().slice(0, 10),
    amount,
    status,
    initials: customer[0].split(' ').map(part => part[0]).join('').slice(0, 2).toUpperCase()
  };
}).sort((a, b) => b.date.localeCompare(a.date));
