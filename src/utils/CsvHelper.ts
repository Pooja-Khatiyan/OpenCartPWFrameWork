import fs from 'fs';
import { parse } from 'csv-parse/sync';

export class CsvHelper {
//Record are existing collection in js
    static readCsv(filePath: string): Record<string, string>[] {
        return parse(fs.readFileSync(filePath, "utf-8"),
            {
                columns: true,
                skip_empty_lines: true,
                trim: true
            }) as Record<string, string>[];
    }
}