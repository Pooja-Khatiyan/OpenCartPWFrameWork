import XLSX from 'xlsx';

export class ExcelHelper {
    //sheetName is optional if we don't pass it take the 1st sheet
    static readExcel(filePath: string, sheetName?: string): Record<string, string>[] {
        const workBook = XLSX.readFile(filePath);
        //read from the sheet whose name is provided or from the 1st sheet of 0th index
        const sheet = workBook.Sheets[sheetName || workBook.SheetNames[0]];
        return XLSX.utils.sheet_to_json<Record<string, string>>(sheet);
    }
}