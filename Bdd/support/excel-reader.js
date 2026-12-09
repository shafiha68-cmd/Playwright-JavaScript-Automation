const XLSX = require('xlsx');
const path = require('node:path');

const filePath = path.join(
    __dirname,
    '../test-data/TestData.xlsx'
);

function readExcelData(sheetName) {

    const workbook = XLSX.readFile(filePath);

    const worksheet = workbook.Sheets[sheetName];

    if (!worksheet) {
        throw new Error(
            `Worksheet not found: ${sheetName}`
        );
    }

    const data = XLSX.utils.sheet_to_json(worksheet);

    console.log(`Reading Excel sheet: ${sheetName}`);

    return data;
}

module.exports = { readExcelData };