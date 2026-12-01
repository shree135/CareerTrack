import express from "express"
import { getApplications } from "../controllers/applicationController.js"
import { postApplications } from "../controllers/applicationController.js"
import { updateApplications } from "../controllers/applicationController.js"
import { deleteApplication } from "../controllers/applicationController.js"

const routes=express.Router()

routes.get("/",getApplications)
routes.post("/",postApplications)
routes.put("/:id",updateApplications)
routes.delete("/:id",deleteApplication)

export default routes