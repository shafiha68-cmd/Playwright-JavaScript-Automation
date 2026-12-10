const ExcelJS = require('exceljs');
const path = require('path');

async function readExcel() {

    const workbook = new ExcelJS.Workbook();

    const filePath = path.resolve(
        __dirname,
        '../../test-data/PartAssignment5/Obsqura Testing.xlsx'
    );

    await workbook.xlsx.readFile(filePath);

    const worksheet = workbook.getWorksheet('Sheet1');

    if (!worksheet) {
        throw new Error('Sheet1 was not found');
    }

    console.log('====================================');
    console.log('PART ASSIGNMENT 5 - TASK 4');
    console.log('EXCEL DATA READING USING EXCELJS');
    console.log('====================================');

    console.log('Workbook: Obsqura Testing.xlsx');
    console.log('Worksheet:', worksheet.name);

    worksheet.eachRow(
        { includeEmpty: true },
        (row, rowNumber) => {

            console.log('\nRow Number:', rowNumber);

            row.eachCell(
                { includeEmpty: true },
                (cell, columnNumber) => {

                    console.log(
                        'Column ' + columnNumber + ':',
                        cell.value
                    );

                }
            );
        }
    );

    console.log('\n====================================');
    console.log('Total Rows:', worksheet.rowCount);
    console.log('Total Columns:', worksheet.columnCount);
    console.log('Excel data read successfully');
    console.log('====================================');
}

readExcel().catch(error => {
    console.error(error);
    process.exitCode = 1;
});
