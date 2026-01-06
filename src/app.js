import express from "express";
import contacts from "./contacts.js";

const app = express();

// Get all contacts

app.get("/contacts", (req, res) => {
  res.send({ status: "OK", contacts: contacts });
});

// Get contact by ID
app.get("/contacts/:id", (req, res) => {
  const contact = contacts.find((c) => c.id === parseInt(req.params.id));
  contact
    ? res.json(contact)
    : res.status(404).json({ message: "Contact not found" });
});

// Add new contact
app.post("/contacts", (req, res) => {
  const newContact = { id: contacts.length + 1, ...req.body };
  contacts.push(newContact);
  res.status(201).json(newContact);
});

// Update contact

app.put("/contacts/:id", (req, res) => {
  const contact = contacts.find((c) => c.id === parseInt(req.params.id));
  if (contact) {
    Object.assign(contact, req.body);
    res.json(contact);
  } else {
    res.status(404).json({ message: "Contact not found" });
  }
});

// Delete contact

app.delete("/contacts/:id", (req, res) => {
  const index = contacts.findIndex((c) => c.id === parseInt(req.params.id));
  if (index !== -1) {
    contacts.splice(index, 1);
    res.json({ message: "Contact deleted" });
  } else {
    res.status(404).json({ message: "Contact not found" });
  }
});

app.get("/api/health", (req, res) => {
  res.status(200).json({ status: "OK", message: "API is healthy" });
});

export default app;
