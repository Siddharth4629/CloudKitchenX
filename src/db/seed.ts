import bcrypt from 'bcryptjs';
import { SupportedLocale } from '../i18n/types';
import {
  InventoryItemModel,
  MenuCategoryModel,
  MenuItemModel,
  OutletModel,
  UserModel,
  UserRole,
} from '../models';
import { connectDatabase, disconnectDatabase } from './connection';

interface SeedOutlet {
  code: string;
  name: string;
  city: string;
  state: string;
  address: string;
  phone: string;
  defaultLocale: SupportedLocale;
}

const TWELVE_OUTLETS: SeedOutlet[] = [
  {
    code: 'CKX-AMD-01',
    name: 'Kathiyawadi Spice Kitchen',
    city: 'Ahmedabad',
    state: 'Gujarat',
    address: 'Plot 14, CG Road, Navrangpura, Ahmedabad 380009',
    phone: '+91-79-4001-0101',
    defaultLocale: 'gu',
  },
  {
    code: 'CKX-AMD-02',
    name: 'Saffron Tandoor House',
    city: 'Ahmedabad',
    state: 'Gujarat',
    address: 'Unit 5, Prahlad Nagar, SG Highway, Ahmedabad 380015',
    phone: '+91-79-4001-0102',
    defaultLocale: 'gu',
  },
  {
    code: 'CKX-SRT-03',
    name: 'Surti Zayka Cloud Kitchen',
    city: 'Surat',
    state: 'Gujarat',
    address: 'Shop 9, VIP Road, Vesu, Surat 395007',
    phone: '+91-261-4001-0103',
    defaultLocale: 'gu',
  },
  {
    code: 'CKX-VAD-04',
    name: 'Royal Thali Express',
    city: 'Vadodara',
    state: 'Gujarat',
    address: '21 RC Dutt Road, Alkapuri, Vadodara 390007',
    phone: '+91-265-4001-0104',
    defaultLocale: 'gu',
  },
  {
    code: 'CKX-MUM-05',
    name: 'Bombay Curry Co.',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'Unit 12, Link Road, Andheri West, Mumbai 400053',
    phone: '+91-22-4001-0105',
    defaultLocale: 'en',
  },
  {
    code: 'CKX-MUM-06',
    name: 'Coastal Flame Bistro',
    city: 'Mumbai',
    state: 'Maharashtra',
    address: 'G-4, Hiranandani Gardens, Powai, Mumbai 400076',
    phone: '+91-22-4001-0106',
    defaultLocale: 'en',
  },
  {
    code: 'CKX-PUN-07',
    name: 'Deccan Bowl Kitchen',
    city: 'Pune',
    state: 'Maharashtra',
    address: '108 Baner High Street, Pune 411045',
    phone: '+91-20-4001-0107',
    defaultLocale: 'en',
  },
  {
    code: 'CKX-DEL-08',
    name: 'Dilli Darbar Kitchens',
    city: 'New Delhi',
    state: 'Delhi',
    address: 'B-18, Hauz Khas Enclave, New Delhi 110016',
    phone: '+91-11-4001-0108',
    defaultLocale: 'hi',
  },
  {
    code: 'CKX-GUR-09',
    name: 'Urban Kebabs & Bowls',
    city: 'Gurugram',
    state: 'Haryana',
    address: 'Unit 3, DLF Phase 2, Gurugram 122002',
    phone: '+91-124-4001-0109',
    defaultLocale: 'hi',
  },
  {
    code: 'CKX-JAI-10',
    name: 'Rajwada Spice Trail',
    city: 'Jaipur',
    state: 'Rajasthan',
    address: 'Plot 72, Gaurav Tower Marg, Malviya Nagar, Jaipur 302017',
    phone: '+91-141-4001-0110',
    defaultLocale: 'hi',
  },
  {
    code: 'CKX-BLR-11',
    name: 'Filter Kaapi & Dosa Lab',
    city: 'Bengaluru',
    state: 'Karnataka',
    address: '45 100 Feet Road, Indiranagar, Bengaluru 560038',
    phone: '+91-80-4001-0111',
    defaultLocale: 'en',
  },
  {
    code: 'CKX-HYD-12',
    name: 'Nizam Biryani House',
    city: 'Hyderabad',
    state: 'Telangana',
    address: 'Plot 8, Madhapur, Hitech City, Hyderabad 500081',
    phone: '+91-40-4001-0112',
    defaultLocale: 'en',
  },
];

async function seed(): Promise<void> {
  await connectDatabase();

  const defaultPasswordHash = await bcrypt.hash('CloudKitchen@123', 10);

  for (const outletSeed of TWELVE_OUTLETS) {
    const outlet = await OutletModel.findOneAndUpdate(
      { code: outletSeed.code },
      {
        $set: {
          name: outletSeed.name,
          city: outletSeed.city,
          state: outletSeed.state,
          address: outletSeed.address,
          phone: outletSeed.phone,
          defaultLocale: outletSeed.defaultLocale,
          timezone: 'Asia/Kolkata',
          isActive: true,
        },
        $setOnInsert: {
          code: outletSeed.code,
        },
      },
      { upsert: true, new: true }
    );

    const slugCode = outlet.code.toLowerCase();

    const staffSeeds: Array<{ email: string; name: string; role: UserRole }> = [
      {
        email: `admin@${slugCode}.cloudkitchenx.local`,
        name: `${outlet.city} Outlet Admin`,
        role: 'OUTLET_ADMIN',
      },
      {
        email: `manager@${slugCode}.cloudkitchenx.local`,
        name: `${outlet.city} Kitchen Manager`,
        role: 'KITCHEN_MANAGER',
      },
      {
        email: `chef@${slugCode}.cloudkitchenx.local`,
        name: `${outlet.city} Kitchen Staff`,
        role: 'KITCHEN_STAFF',
      },
      {
        email: `cashier@${slugCode}.cloudkitchenx.local`,
        name: `${outlet.city} Cashier`,
        role: 'CASHIER',
      },
    ];

    for (const staff of staffSeeds) {
      await UserModel.findOneAndUpdate(
        { outletId: outlet._id, email: staff.email },
        {
          $set: {
            name: staff.name,
            role: staff.role,
            preferredLocale: outlet.defaultLocale,
            isActive: true,
          },
          $setOnInsert: {
            outletId: outlet._id,
            email: staff.email,
            passwordHash: defaultPasswordHash,
          },
        },
        { upsert: true, new: true }
      );
    }

    const mealsCategory = await MenuCategoryModel.findOneAndUpdate(
      { outletId: outlet._id, slug: 'signature-bowls' },
      {
        $setOnInsert: {
          outletId: outlet._id,
          slug: 'signature-bowls',
          sortOrder: 1,
          isActive: true,
          nameI18n: {
            en: 'Signature Bowls',
            hi: 'सिग्नेचर बाउल्स',
            gu: 'સિગ્નેચર બાઉલ્સ',
          },
          descriptionI18n: {
            en: 'Freshly prepared cloud-kitchen meal bowls.',
            hi: 'ताज़ा तैयार क्लाउड-किचन मील बाउल्स।',
            gu: 'તાજા બનાવેલા ક્લાઉડ-કિચન મીલ બાઉલ્સ.',
          },
        },
      },
      { upsert: true, new: true }
    );

    const beveragesCategory = await MenuCategoryModel.findOneAndUpdate(
      { outletId: outlet._id, slug: 'beverages' },
      {
        $setOnInsert: {
          outletId: outlet._id,
          slug: 'beverages',
          sortOrder: 2,
          isActive: true,
          nameI18n: {
            en: 'Beverages',
            hi: 'पेय पदार्थ',
            gu: 'પીણાં',
          },
          descriptionI18n: {
            en: 'Refreshing house-crafted drinks.',
            hi: 'ताज़गी भरे विशेष पेय।',
            gu: 'તાજગીભર્યા ખાસ પીણાં.',
          },
        },
      },
      { upsert: true, new: true }
    );

    await MenuItemModel.findOneAndUpdate(
      { outletId: outlet._id, sku: 'BOWL-PNR-01' },
      {
        $set: {
          imageUrl: '/ui/images/dish-bowl.svg',
        },
        $setOnInsert: {
          outletId: outlet._id,
          categoryId: mealsCategory._id,
          sku: 'BOWL-PNR-01',
          pricePaise: 24900,
          dietaryType: 'VEG',
          prepTimeMins: 15,
          isAvailable: true,
          nameI18n: {
            en: 'Smoky Paneer Tikka Bowl',
            hi: 'स्मोकी पनीर टिक्का बाउल',
            gu: 'સ્મોકી પનીર ટિક્કા બાઉલ',
          },
          descriptionI18n: {
            en: 'Char-grilled cottage cheese served over spiced jeera rice with mint chutney.',
            hi: 'तंदूरी पनीर टिक्का, जीरा राइस और पुदीना चटनी के साथ।',
            gu: 'તંદૂરી પનીર ટિક્કા, જીરા રાઇસ અને ફુદીનાની ચટણી સાથે.',
          },
        },
      },
      { upsert: true, new: true }
    );

    await MenuItemModel.findOneAndUpdate(
      { outletId: outlet._id, sku: 'BEV-CHAS-01' },
      {
        $set: {
          imageUrl: '/ui/images/dish-drink.svg',
        },
        $setOnInsert: {
          outletId: outlet._id,
          categoryId: beveragesCategory._id,
          sku: 'BEV-CHAS-01',
          pricePaise: 6900,
          dietaryType: 'JAIN',
          prepTimeMins: 5,
          isAvailable: true,
          nameI18n: {
            en: 'Spiced Masala Chaas',
            hi: 'मसाला छाछ',
            gu: 'મસાલા છાશ',
          },
          descriptionI18n: {
            en: 'Chilled buttermilk tempered with roasted cumin and black salt.',
            hi: 'भुने जीरे और काले नमक के साथ ठंडी छाछ।',
            gu: 'શેકેલા જીરા અને સંચળ સાથે ઠંડી છાશ.',
          },
        },
      },
      { upsert: true, new: true }
    );

    await InventoryItemModel.findOneAndUpdate(
      { outletId: outlet._id, sku: 'INV-PANEER-01' },
      {
        $setOnInsert: {
          outletId: outlet._id,
          sku: 'INV-PANEER-01',
          unit: 'KG',
          stockQty: 25,
          reorderLevel: 5,
          nameI18n: {
            en: 'Fresh Malai Paneer',
            hi: 'ताज़ा मलाई पनीर',
            gu: 'તાજું મલાઈ પનીર',
          },
        },
      },
      { upsert: true, new: true }
    );
  }

  const [outletsCount, usersCount, categoriesCount, itemsCount, inventoryCount] =
    await Promise.all([
      OutletModel.countDocuments(),
      UserModel.countDocuments(),
      MenuCategoryModel.countDocuments(),
      MenuItemModel.countDocuments(),
      InventoryItemModel.countDocuments(),
    ]);

  console.log(
    `Seed complete: ${outletsCount} outlets, ${usersCount} staff users, ${categoriesCount} categories, ${itemsCount} menu items, ${inventoryCount} inventory items.`
  );
}

seed()
  .catch((error) => {
    console.error('Seed failed:', error);
    process.exitCode = 1;
  })
  .finally(async () => {
    await disconnectDatabase();
  });
