const express = require("express");
const lookupController = require("../controller/lookupController");

const lookup = express.Router();

lookup.post("/create/user", lookupController.createUser);
lookup.post("/create/department", lookupController.createDepartment);
lookup.post("/create/project", lookupController.createProject);
lookup.post("/create/task", lookupController.createTask);

// Lookup aggregation
lookup.get("/lookup1", lookupController.lookup1);
lookup.get("/lookup2", lookupController.lookup2);
lookup.get("/lookup3", lookupController.lookup3);
lookup.get("/lookup4", lookupController.lookup4);
lookup.get("/lookup5", lookupController.lookup5);
lookup.get("/lookup6", lookupController.lookup6);
lookup.get("/lookup7", lookupController.lookup7);
lookup.get("/lookup8", lookupController.lookup8);
lookup.get("/lookup9", lookupController.lookup9);
lookup.get("/lookup10", lookupController.lookup10);
lookup.get("/lookup11", lookupController.lookup11);
lookup.get("/lookup12", lookupController.lookup12);
lookup.get("/lookup13", lookupController.lookup13);
lookup.get("/lookup14", lookupController.lookup14);
lookup.get("/lookup15", lookupController.lookup15);
lookup.get("/lookup16", lookupController.lookup16);
lookup.get("/lookup17", lookupController.lookup17);
lookup.get("/lookup18", lookupController.lookup18);
lookup.get("/lookup19", lookupController.lookup19);
lookup.get("/lookup20", lookupController.lookup20);

module.exports = lookup;
