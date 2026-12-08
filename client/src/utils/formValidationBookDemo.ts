// validateForm.ts
interface FormValues {
  name: string;
  email: string;
  phone: string;
  date: string | Date; // Allow both string and Date
  time: string;
  timeZone: string;
}

export function validateForm(data: FormValues) {
  const errors: string[] = [];

  if (!data.name.trim()) {
    errors.push('Name is required.');
  }
  if (!data.email.trim()) {
    errors.push('Email is required.');
  }
  
  const phoneStr = String(data.phone || '').trim();
  if (!phoneStr) {
    errors.push('Phone Number is required.');
  } else if (!/^\+?[0-9\s\-()]{7,18}$/.test(phoneStr)) {
    errors.push('Please enter a valid Phone Number.');
  }

  if (!data.date || data.date.toString().trim() === '') {
    errors.push('Date is required.');
  }

  if (!data.time) {
    errors.push('Time is required.');
  }
  if (!data.timeZone.trim()) {
    errors.push('Time Zone is required.');
  }

  return errors;
}
