import type { Express } from "express";
import { createServer, type Server } from "http";
import { storage } from "./storage";
import { contactFormSchema } from "../shared/schema";
import { z } from "zod";

export async function registerRoutes(
  httpServer: Server,
  app: Express
): Promise<Server> {
  
  app.post("/api/contact", async (req, res) => {
    try {
      const validatedData = contactFormSchema.parse(req.body);
      
      const message = await storage.createContactMessage({
        name: validatedData.name,
        email: validatedData.email,
        message: validatedData.message,
      });

      console.log("Contact form submission:", {
        name: message.name,
        email: message.email,
        message: message.message,
        timestamp: message.createdAt,
      });

      res.status(200).json({ 
        ok: true, 
        message: "Message sent successfully" 
      });
    } catch (error) {
      if (error instanceof z.ZodError) {
        return res.status(422).json({ 
          error: "Validation failed", 
          details: error.errors 
        });
      }
      
      console.error("Contact form error:", error);
      res.status(500).json({ 
        error: "Failed to send message" 
      });
    }
  });

  app.get("/api/contact", async (req, res) => {
    try {
      const messages = await storage.getContactMessages();
      res.status(200).json(messages);
    } catch (error) {
      console.error("Error fetching messages:", error);
      res.status(500).json({ error: "Failed to fetch messages" });
    }
  });

  return httpServer;
}
