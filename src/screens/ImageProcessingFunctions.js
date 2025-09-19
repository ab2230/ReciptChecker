import TextRecognition from 'react-native-text-recognition';

 export const processImageForCBE = async (uri, setLoading, setTransactionId, setAmount, setDate) => {
    setLoading(true);
    try {
      const result = await TextRecognition.recognize(uri);
      const extractedText = result.join(" "); // Convert array to string
      
      // Extract details using regex
      const extractedTransactionId = extractedText.match(/transaction\s*ID:\s*([A-Za-z0-9]+)/i)?.[1] || "N/A";
      const extractedAmount = extractedText.match(/ETB\s*([\d,.]+)/)?.[1] || "N/A";
      const extractedDate = extractedText.match(/on\s+(\d{2}-[A-Za-z]{3}-\d{4})/)?.[1] || "N/A";

      setTransactionId(extractedTransactionId);
      setAmount(extractedAmount);
      setDate(extractedDate);
      if (extractedTransactionId !== "N/A" && extractedAmount !== "N/A") {
        return;
        // verifyReceipt(extractedTransactionId, extractedAmount);
      } else {
        setVerificationStatus("Could not extract transaction details.");
      }
    } catch (error) {
      console.error("OCR Error:", error);
      setVerificationStatus("Error processing receipt.");
    } finally {
      setLoading(false);
    }
  };

  export const processImageForTelBirr = async (uri, setLoading, setTransactionId, setAmount, setDate) => {
    setLoading(true);
    try {
        const result = await TextRecognition.recognize(uri);
        const extractedText = result.join(" "); // Convert array to string

        console.log('this is the transaction text', extractedText);

        // Extract transaction number (removing spaces)
        const transactionMatch = extractedText.match(/Al!\s*Share\s*([\w\d]+\s[\w\d]+)/i);
        const extractedTransactionId = transactionMatch ? transactionMatch[1].replace(/\s+/g, '') : "N/A";

        // Extract amount (handles both negative and positive values)
        const amountMatch = extractedText.match(/([-]?\d+[\.,]?\d*)\s*\(ETB\)/);
        const extractedAmount = amountMatch ? amountMatch[1] : "N/A";

        // Extract date (formatted as YYYY/MM/DD)
        const dateMatch = extractedText.match(/(\d{4}\/\d{2}\/\d{2})/);
        const extractedDate = dateMatch ? dateMatch[1] : "N/A";

        setTransactionId(extractedTransactionId);
        setAmount(extractedAmount);
        setDate(extractedDate);

        if (extractedTransactionId !== "N/A" && extractedAmount !== "N/A") {
            return;
            // verifyReceipt(extractedTransactionId, extractedAmount);
        } else {
            setVerificationStatus("Could not extract transaction details.");
        }
    } catch (error) {
        console.error("OCR Error:", error);
        setVerificationStatus("Error processing receipt.");
    } finally {
        setLoading(false);
    }
};
