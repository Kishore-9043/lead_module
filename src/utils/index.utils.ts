import fs from "fs";
import path from "path";
import fileUpload from "express-fileupload";
import ExcelJS from "exceljs";
import { ACCOUNT_SHEET_MANDATORY_COLUMNS } from "../constants";

export async function saveUploadedFile(uploadedFile: fileUpload.UploadedFile): Promise<{ uniqueName: string; fullPath: string }> {

  const originalName = uploadedFile.name;

  let fileExt = path.extname(originalName).toLowerCase();

  const allowedExtensions = [".xlsx", ".csv"];

  if (!fileExt) {

    if (originalName.toLowerCase().endsWith("xlsx")) fileExt = ".xlsx";

    else if (originalName.toLowerCase().endsWith("csv")) fileExt = ".csv";

  }

  if (!fileExt || !allowedExtensions.includes(fileExt)) {
    throw new Error("Invalid file type.");
  }

  const baseName = path.basename(originalName, fileExt);

  const uniqueName = `${Date.now()}-${baseName}${fileExt}`;

  const uploadDir = path.join(__dirname, "../uploads");

  if (!fs.existsSync(uploadDir)) {

    fs.mkdirSync(uploadDir, { recursive: true });

    console.log("Upload directory created:", uploadDir);

  }

  const fullPath = path.join(uploadDir, uniqueName);

  await uploadedFile.mv(fullPath);

  console.log("File saved at:", fullPath);

  return { uniqueName, fullPath };

}

function normalizeHeader(header: string | null | undefined): string {
  if (!header) return "";
  return String(header).trim().toLowerCase();
}

export function validateHeaders(headers: (string | null | undefined)[]): void {
  const normalizedHeaders = headers.map((h) => normalizeHeader(h));

  console.log("LEAD_SHEET_MANDATORY_COLUMNS:", ACCOUNT_SHEET_MANDATORY_COLUMNS);

  const missingColumns = ACCOUNT_SHEET_MANDATORY_COLUMNS.filter(
    (col) => !normalizedHeaders.includes(normalizeHeader(col))
  );

  if (missingColumns.length > 0) {
    throw new Error(`Missing mandatory columns: ${missingColumns.join(", ")}`);
  }
}

export async function parseSheetToJSON(filePath: string): Promise<any[]> {

  const workbook = new ExcelJS.Workbook();

  const ext = filePath.split(".").pop()?.toLowerCase();

  if (ext === "csv") {
    await workbook.csv.readFile(filePath);
  } else if (ext === "xlsx") {
    await workbook.xlsx.readFile(filePath);
  } else {
    throw new Error("Unsupported file type");
  }

  const worksheet = workbook.worksheets[0];

  const data: any[] = [];

  // const headersRaw = worksheet.getRow(1).values;

  // const headers = Array.isArray(headersRaw)
  //   ? headersRaw.map((h) => {
  //     if (!h) return null;
  //     if (typeof h === "object" && "text" in h) return h.text;
  //     return h;
  //   })
  //   : [];

  const headersRaw = worksheet.getRow(1).values;

  const headers: string[] = Array.isArray(headersRaw) ? headersRaw.slice(1).map((h) => {
    if (!h) return "";
    if (typeof h === "object" && "text" in h) return String(h.text);
    if (typeof h === "object" && "richText" in h) {
      return h.richText.map((t: any) => t.text).join("");
    }
    return String(h);
  }) : [];


  worksheet.eachRow((row, rowNumber) => {

    if (rowNumber === 1) return;

    const rowData: any = {};

    row.eachCell((cell, colNumber) => {
      const header: any = headers[colNumber - 1];
      if (!header) return;

      if (cell.value && typeof cell.value === "object") {
        if ("text" in cell.value) {
          rowData[header] = cell.value.text;
        } else if ("richText" in cell.value) {
          rowData[header] = cell.value.richText.map((t: any) => t.text).join("");
        } else {
          rowData[header] = cell.value;
        }
      } else {
        rowData[header] = cell.value;
      }
    });

    validateHeaders(headers)

    // const modelObject = {
    //   lead_name: rowData["Lead Name"] || null,
    //   lead_type: rowData["Lead Type"] || null,
    //   lead_type_categories: rowData["Category"] || null,
    //   website: rowData["Website"] || null,
    //   phone: rowData["Phone"] || null,
    //   address: rowData["Address"] || null,
    //   city: rowData["City"] || null,
    //   country: rowData["Country"] || null,
    //   primary_contact_name: rowData["Primary Contact Name"] || null,
    //   primary_contact_title: rowData["Primary Contact Title"] || null,
    //   primary_contact_email: rowData["Primary Contact Email"] || null,
    //   primary_contact_phone: rowData["Primary Contact Phone"] || null,
    //   gpo_idn_tag: rowData["GPO/IDN Tag"] || null,
    //   notes: rowData["Notes"] || null,
    //   lead_source: rowData["Lead Source"] || null,
    //   territory: rowData["Territory"] || null,
    //   potential_value: rowData["Potential Value"] ? parseFloat(rowData["Potential Value"]) : null,
    //   designation: rowData["Designation"] || null,
    //   alternate_phone: rowData["Alternate Phone"] || null,
    //   industry: rowData["Industry"] || null,
    //   product_interest: rowData["Product Interest"] || null,
    //   region: rowData["Region"] || null,
    //   zipcode: rowData["Zipcode"] || null,
    //   lead_stage: rowData["Lead Stage"] || null,
    //   next_follow_up: rowData["Next Follow-up"] ? new Date(rowData["Next Follow-up"]) : null,

    // };

    const modelObject = {
      record_id: rowData["Record Id"] || null,
      account_owner_id: rowData["Account Owner.id"] || null,
      account_name: rowData["Account Name"] || null,
      account_type: rowData["Account Type"] || null,
      parent_account_id: rowData["Parent Account.id"] || null,
      website: rowData["Website"] || null,
      phone: rowData["Phone"] || null,
      email: rowData["Email"] || null,
      billing_street: rowData["Billing Street"] || null,
      billing_city: rowData["Billing City"] || null,
      billing_state: rowData["Billing State"] || null,
      billing_code: rowData["Billing Code"] || null,
      billing_country: rowData["Billing Country"] || null,
      shipping_street: rowData["Shipping Street"] || null,
      shipping_city: rowData["Shipping City"] || null,
      shipping_state: rowData["Shipping State"] || null,
      shipping_code: rowData["Shipping Code"] || null,
      shipping_country: rowData["Shipping Country"] || null,
      ship_to_address: rowData["Ship To Address"] || null,
      ship_to_city: rowData["Ship to City"] || null,
      ship_to_postal_code: rowData["Ship to Postal Code"] || null,
      shipped_to_state: rowData["Shipped to State"] || null,
      billed_to_state: rowData["Billed to State"] || null,
      territories: rowData["Territories"] || null,
      idn_parent: rowData["IDN/Parent"] || null,
      group_purchasing_organization: rowData["Group Purchasing Organization"] || null,
      price_list: rowData["Price List"] || null,
      net_payment_terms: rowData["Net Payment Terms"] || null,
      potential_value: rowData["Potential Value"] ? parseFloat(rowData["Potential Value"]) : null,
      primary_contact_name: rowData["Contact Person"] || null,
      designation: rowData["Designation"] || null,
      alternate_phone: rowData["Alternate Phone"] || null,
      dea_lic_num: rowData["DEA Lic Num"] || null,
      dea_expiration: rowData["DEA Expiration"] ? new Date(rowData["DEA Expiration"]) : null,
      pharmacy_lic_num: rowData["Pharmacy Lic Num"] || null,
      pharmacy_expiration: rowData["Pharmacy Expiration"] ? new Date(rowData["Pharmacy Expiration"]) : null,
      medical_license_number: rowData["Medical License Number"] || null,
      medical_license_expiration_date: rowData["Medical License Expiration Date"] ? new Date(rowData["Medical License Expiration Date"]) : null,
      npi_lic_num: rowData["NPI Lic Num"] || null,
      npi_expiration: rowData["NPI Expiration"] ? new Date(rowData["NPI Expiration"]) : null,
      primary_specialty: rowData["Primary Specialty"] || null,
      industry: rowData["Industry"] || null,
      product_interest: rowData["Product Interest"] || null,
      onboarding_date: rowData["Onboarding Date"] ? new Date(rowData["Onboarding Date"]) : null,
      lead_source: rowData["Lead Source"] || null,
      notes: rowData["Notes"] || null,
    };

    console.log("modelObject" , modelObject)

    data.push(modelObject);

  });

  return data;

}




