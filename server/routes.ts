import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { readFile } from "fs/promises";
import { fileURLToPath } from "url";
import { dirname, join } from "path";

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

export async function registerRoutes(app: Express): Promise<Server> {
  // Medication lookup endpoint - serves CSV data as JSON
  app.get("/api/medications", async (req, res) => {
    try {
      const csvPath = join(__dirname, "medications.csv");
      const csvContent = await readFile(csvPath, "utf-8");
      
      // Parse CSV to JSON
      const lines = csvContent.trim().split("\n");
      const headers = lines[0].split(",");
      
      const medications = lines.slice(1).map((line) => {
        // Handle quoted fields that may contain commas
        const values: string[] = [];
        let currentValue = "";
        let insideQuotes = false;
        
        for (let i = 0; i < line.length; i++) {
          const char = line[i];
          
          if (char === '"') {
            insideQuotes = !insideQuotes;
          } else if (char === "," && !insideQuotes) {
            values.push(currentValue.trim());
            currentValue = "";
          } else {
            currentValue += char;
          }
        }
        values.push(currentValue.trim());
        
        const medication: Record<string, string> = {};
        headers.forEach((header, index) => {
          medication[header.trim()] = values[index] || "";
        });
        
        return medication;
      });
      
      res.json(medications);
    } catch (error) {
      console.error("Error reading medications CSV:", error);
      res.status(500).json({ error: "Failed to load medications" });
    }
  });

  const httpServer = createServer(app);

  return httpServer;
}
