/**
 * Implementation plan
 * Stage 1: Indexting
 * 1. Load the document - pdf, text - completed
 * 2. Chunk the document - completed
 * 3. Generate vector embeddings - completed

 *
 * Stage 2: Using the chatbot
 * 1. Setup LLM 
 * 2. Add retrieval step
 * 3. Pass input + relevant information to LLM
 * 4. Congratulations
 */

import { indexTheDocument } from './prepare.js';

let filePath = './uploads/cg-internal-docs.pdf';
// indexTheDocument(filePath);



import fs from "fs";
import path from "path";
import pdf from "pdf-parse";

// Folder path containing your PDFs
const folderPath = "./uploads"; // change this to your folder


async function readAllPDFs(folderPath) {
  try {
    const files = fs.readdirSync(folderPath);

    // Filter only PDF files
    const pdfFiles = files.filter(file => file.endsWith(".pdf"));

    // for (const file of ) {
      const filePath = path.join(folderPath, pdfFiles[0]);
      console.log("Indexing file:", filePath);
      indexTheDocument(filePath);
    //   const dataBuffer = fs.readFileSync(filePath);

    //   const data = await pdf(dataBuffer);

    //   console.log("📘 File:", file);
    //   console.log("📝 Text:", data.text.substring(0, 500)); // show first 500 chars
      console.log("---------------------------------------------------");
    // }
  } catch (err) {
    console.error("❌ Error reading PDFs:", err);
  }
}

readAllPDFs(folderPath);


