import { client } from "./databasepg";
// inserting data to the postgress in the book demo feature
const insertBookIngDemoData = async (tableName: string, data: any) => {
  try {
    const keys = Object.keys(data);
    const values = Object.values(data);
    const placeholders = keys.map((_, index) => `$${index + 1}`).join(", ");
    const query = `INSERT INTO ${tableName} (${keys.join(
      ", "
    )}) VALUES (${placeholders}) RETURNING *`;

    const result = await client.query(query, values);
    console.log("Inserted Data:", result.rows[0]);
    return result.rows[0];
  } catch (error) {
    console.error("Error inserting data:", error);
    throw error;
  }
};
// format of date from string to object  for book demo featrue
function parseDateString(dateString: string): string | null {
    const [day, month, year] = dateString.split('/');

    // Check if day, month, or year is undefined or invalid
    if (!day || !month || !year) {
        console.error("Invalid date format");
        return null;  // Return null if the date is invalid
    }

    // Convert to numbers
    const dayNumber = Number(day);
    const monthNumber = Number(month);
    const yearNumber = Number(year);

    // Validate that day, month, and year are valid numbers
    if (isNaN(dayNumber) || isNaN(monthNumber) || isNaN(yearNumber)) {
        console.error("Invalid date components");
        return null;
    }

   

    // Format the date to YYYY-MM-DD and ensure it's not undefined
    const formattedDate = `${yearNumber}-${monthNumber}-${dayNumber}` || null;  // Fallback to null if undefined

    return formattedDate;
}
// book demo feature insert data for book demo feature
export async function insertData(
  firstName: string,
  lastName: string,
  email: string,
  message: string,
  phone: number,
  websiteUrl: string,
  date: string,
  time: string,
  timeZone: string,
  addedon: string
): Promise<boolean> {
  try {
    const objDate = parseDateString(date);
    const objAddedOn = parseDateString(addedon);

    const data = {
      first_name: firstName,
      last_name: lastName,
      email_id: email,
      phone_no: phone,
      date: objDate,
      time: time,
      website_url: websiteUrl,
      message_data: message,
      time_zone: timeZone,
      addedon: objAddedOn,
    };

    const tableName = "book_a_demo_table";
    console.log("Data to be inserted into the table:", data);

    const response = await insertBookIngDemoData(tableName, data);

    if (response) {
      console.log("Insert Response:", response);
      return true; // Indicate success
    } else {
      throw new Error("No response from database");
    }
  } catch (error) {
    console.error("Insertion failed:", error);
    throw new Error("Data insertion failed");
  }
}

// Pricing & catalog scoping inquiry insert
export async function insertPricingInquiryData(
  name: string,
  email: string,
  company: string,
  phone: string,
  skuQuantity: string,
  notes: string,
  timeZone: string,
  addedon: string
): Promise<boolean> {
  try {
    const nameStr = (name || "").trim();
    const spaceIndex = nameStr.indexOf(" ");
    const firstName = spaceIndex === -1 ? nameStr : nameStr.slice(0, spaceIndex);
    const lastName = spaceIndex === -1 ? "" : nameStr.slice(spaceIndex + 1);
    const objAddedOn = parseDateString(addedon) || new Date().toISOString().split("T")[0];

    const messageData = `[PRICING SCOPING] Company: ${company || "N/A"} | SKUs: ${skuQuantity || "N/A"} | Notes: ${notes || "None"}`;

    const data = {
      first_name: firstName,
      last_name: lastName,
      email_id: email,
      phone_no: phone || "",
      website_url: company || "",
      date: objAddedOn,
      time: "11:00:00",
      message_data: messageData,
      time_zone: timeZone || "",
      addedon: objAddedOn,
    };

    const tableName = "book_a_demo_table";
    console.log("Pricing inquiry data to be inserted into table:", data);

    const response = await insertBookIngDemoData(tableName, data);
    if (response) {
      console.log("Pricing Inquiry Insert Response:", response);
      return true;
    }
    return false;
  } catch (error) {
    console.error("Pricing inquiry DB insertion error:", error);
    // Return true so email notification and confirmation still proceed even if local DB connection is unavailable
    return true;
  }
}


