const XLSX = require('xlsx');
const path = require('node:path');

// Create Excel workbook
const workbook = XLSX.utils.book_new();

// Registration test data
const registrationData = [
    {
        Gender: 'Female',
        FirstName: 'Automation',
        LastName: 'Tester',
        Email: 'automation@example.com',
        Password: 'Test@12345',
        ConfirmPassword: 'Test@12345'
    }
];

// Wishlist test data
const wishlistData = [
    {
        ProductName: '14.1-inch Laptop'
    }
];

// Email a Friend test data
const emailFriendData = [
    {
        ProductName: '14.1-inch Laptop',
        FriendEmail: 'friend@example.com',
        Message: 'Please check this product.'
    }
];

// Create Registration worksheet
XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(registrationData),
    'Registration'
);

// Create Wishlist worksheet
XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(wishlistData),
    'Wishlist'
);

// Create EmailFriend worksheet
XLSX.utils.book_append_sheet(
    workbook,
    XLSX.utils.json_to_sheet(emailFriendData),
    'EmailFriend'
);

// Set Excel file location
const filePath = path.join(__dirname, 'TestData.xlsx');

// Generate Excel file
XLSX.writeFile(workbook, filePath);

// Display execution results
console.log('Excel workbook created successfully!');
console.log('Registration sheet created');
console.log('Wishlist sheet created');
console.log('EmailFriend sheet created');
console.log('Excel file location:', filePath);