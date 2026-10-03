/**
 * GameChanger POS — Project Inquiry Service
 * 
 * Clean abstraction layer for handling multi-step project discovery submissions.
 * This service currently uses a structured in-memory / localStorage storage adapter
 * for local development and demonstration, with explicit integration hooks
 * ready for Supabase, Firebase, or a custom REST API.
 */

// Local storage key for development testing
const LOCAL_STORAGE_KEY = 'gc_inquiries_dev_store';

/**
 * Validates a project inquiry submission payload before transmission.
 * @param {Object} data 
 * @returns {{ isValid: boolean, errors: Object }}
 */
export const validateInquiryPayload = (data) => {
  const errors = {};

  if (!data.name || data.name.trim().length < 2) {
    errors.name = 'Full name is required.';
  }

  if (!data.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email.trim())) {
    errors.email = 'A valid email address is required.';
  }

  if (!data.services || !Array.isArray(data.services) || data.services.length === 0) {
    errors.services = 'Please select at least one solution or service.';
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  };
};

/**
 * Submits a new project inquiry.
 * Connects to your backend when configured, or stores locally during development.
 * 
 * @param {Object} inquiryData 
 * @returns {Promise<{ success: boolean, inquiryId: string, timestamp: string, message: string }>}
 */
export const submitProjectInquiry = async (inquiryData) => {
  // Validate payload
  const validation = validateInquiryPayload(inquiryData);
  if (!validation.isValid) {
    const error = new Error('Validation failed');
    error.errors = validation.errors;
    throw error;
  }

  // Artificial network latency simulation (600ms) to ensure UI reflects genuine async handling
  await new Promise((resolve) => setTimeout(resolve, 600));

  // Generate a distinct inquiry reference ID
  const inquiryId = `GC-${new Date().getFullYear()}-${Math.floor(100000 + Math.random() * 900000)}`;
  const timestamp = new Date().toISOString();

  const record = {
    id: inquiryId,
    timestamp,
    ...inquiryData,
    status: 'pending_review',
    source: 'web_discovery_wizard'
  };

  /* 
   * =========================================================================
   * BACKEND INTEGRATION HOOK
   * Replace the local development storage below with your preferred provider:
   * 
   * Example (Supabase):
   *   const { data, error } = await supabase.from('inquiries').insert([record]);
   *   if (error) throw error;
   * 
   * Example (Custom API):
   *   const res = await fetch('/api/inquiries', {
   *     method: 'POST',
   *     headers: { 'Content-Type': 'application/json' },
   *     body: JSON.stringify(record)
   *   });
   *   if (!res.ok) throw new Error('API submission failed');
   * =========================================================================
   */

  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
    existing.unshift(record);
    localStorage.setItem(LOCAL_STORAGE_KEY, JSON.stringify(existing.slice(0, 50)));
  } catch (err) {
    // Graceful fallback if localStorage is disabled in environment
    console.info('[Development] Inquiry stored in memory session:', record);
  }

  return {
    success: true,
    inquiryId,
    timestamp,
    message: 'Your project inquiry has been received. Our team will review your specifications.'
  };
};

/**
 * Retrieves all inquiries stored locally (useful for debugging/development review).
 */
export const getLocalInquiries = () => {
  try {
    return JSON.parse(localStorage.getItem(LOCAL_STORAGE_KEY) || '[]');
  } catch (err) {
    return [];
  }
};
