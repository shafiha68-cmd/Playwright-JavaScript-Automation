const ExcelJS = require('exceljs');
const path = require('path');
const fs = require('fs');

async function createExcel() {

    const workbook = new ExcelJS.Workbook();

    const worksheet = workbook.addWorksheet('Sheet1');

    worksheet.addRow([
        'First Name',
        'Last Name',
        'Email',
        'Telephone',
        'Company'
    ]);

    worksheet.addRow([
        'Sibi',
        'Kumar',
        'sibi@gmail.com',
        '9876543210',
        'Sibi Technologies'
    ]);

    worksheet.addRow([
        'Automation',
        'Tester',
        'tester@example.com',
        '9876501234',
        'QA Testing'
    ]);

    worksheet.addRow([
        'Playwright',
        'Engineer',
        'engineer@example.com',
        '9876512345',
        'Test Automation'
    ]);

    worksheet.getRow(1).font = {
        bold: true
    };

    worksheet.columns.forEach(column => {
        column.width = 28;
    });

    const filePath = path.resolve(
        __dirname,
        '../../test-data/PartAssignment5/Obsqura Testing.xlsx'
    );

    if (fs.existsSync(filePath)) {
        console.log('Excel workbook already exists');
        return;
    }

    await workbook.xlsx.writeFile(filePath);

    console.log('Excel workbook created successfully');
    console.log('File location:', filePath);
}

createExcel().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
