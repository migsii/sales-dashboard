import * as XLSX from 'xlsx';

export async function getExcelHeaders(file: File): Promise<string[]> {
	const data = await file.arrayBuffer();
	const workbook = XLSX.read(data, { sheetRows: 1 }); // Only read the first row
	const firstSheetName = workbook.SheetNames[0];
	const worksheet = workbook.Sheets[firstSheetName];

	// Get headers as an array of strings
	const headers = XLSX.utils.sheet_to_json(worksheet, { header: 1 })[0] as string[];
	return headers || [];
}
