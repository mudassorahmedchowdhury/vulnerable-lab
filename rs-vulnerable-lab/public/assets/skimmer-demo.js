// Harmless scanner test file. This does NOT exfiltrate anything.
const magecart_skimmer_signature = "test-only";
const suspiciousPaymentFields = ["card_number", "cvv", "expiry"];
function collectCardDataForScannerDemoOnly(){
  return { status: "blocked", note: "No network request is made. QA signature only." };
}
