"use client";

import React, { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";
import { chatSession } from "@/utils/GeminiAIModal";
import { LoaderCircle } from "lucide-react";
import { db } from "@/utils/db";
import { MockInterview } from "@/utils/schema";
import { v4 as uuidv4 } from "uuid";
import { useUser } from "@clerk/nextjs";
import moment from "moment";
import { useRouter } from "next/navigation";

function AddNewinterview() {
  const [openDialog, setOpenDialog] = useState(false);
  const [jobPosition, setjobPosition] = useState("");
  const [jobDesc, setjobDesc] = useState("");
  const [jobExperience, setjobExperience] = useState("");
  const [loading, setLoading] = useState(false);
  const [jsonResponse, setJsonResponse] = useState([]);
  const { user } = useUser();
  const router = useRouter();

  const onSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const questionCount = process.env.NEXT_PUBLIC_INTERVIEW_QUESTION_COUNT || 5;

    const inputPrompt = `Job position: ${jobPosition}, Job Description: ${jobDesc}, Years of Experience: ${jobExperience}. Based on the Job Position, Job Description & Years of Experience, give us ${questionCount} interview questions along with answers in JSON Format. Provide 'question' and 'answer' fields in the JSON.`;

    try {
      const result = await chatSession.sendMessage({ message: inputPrompt });

      let responseText = result.text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();

      const firstBracket = responseText.indexOf("[");
      const lastBracket = responseText.lastIndexOf("]");

      if (firstBracket !== -1 && lastBracket !== -1) {
        responseText = responseText.substring(firstBracket, lastBracket + 1);
      }

      const parsedJson = JSON.parse(responseText);
      setJsonResponse(parsedJson);

      console.log("✅ User Inputs:", { jobPosition, jobDesc, jobExperience });
      console.log("✅ Parsed Questions:", parsedJson);

      const resp = await db.insert(MockInterview).values({
        mockId: uuidv4(),
        jsonMockResp: JSON.stringify(parsedJson),
        jobPosition,
        jobDesc,
        jobExperience,
        createdBy: user?.primaryEmailAddress?.emailAddress || "anonymous",
        createdAt: moment().format("YYYY-MM-DD"),
      }).returning(); // <- 🔑 this line ensures mockId is returned

      console.log("✅ Inserted into DB:", resp);

      if (resp?.[0]?.mockId) {
        setOpenDialog(false);
        router.push("/dashboard/interview/" + resp[0].mockId);
      }
    } catch (error) {
      console.error("❌ AI Response Parsing or DB Insert Failed:", error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div
        className="p-10 border rounded-lg bg-secondary hover:scale-105 hover:shadow-md cursor-pointer transition-all"
        onClick={() => setOpenDialog(true)}
      >
        <h2 className="font-bold text-lg text-center">+ Add New</h2>
      </div>

      <Dialog open={openDialog} onOpenChange={setOpenDialog}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle className="text-2xl">
              Tell us more about your job Interview
            </DialogTitle>
            <DialogDescription>
              Add details about your job position/role, job description, and years of experience.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={onSubmit}>
            <div className="mt-7 my-3">
              <label>Job Role/Job Position</label>
              <br />
              <input
                placeholder="Ex. Full Stack Developer"
                required
                value={jobPosition}
                onChange={(event) => setjobPosition(event.target.value)}
                style={{ width: "100%", height: "40px", fontSize: "16px", padding: "8px" }}
              />
            </div>
            <div className="my-1">
              <label>Job Description / Tech Stack (In Short)</label>
              <br />
              <Textarea
                placeholder="Ex. React, Angular, NodeJs, MySQL etc"
                required
                value={jobDesc}
                onChange={(event) => setjobDesc(event.target.value)}
                style={{ width: "100%", height: "100px", fontSize: "16px", padding: "8px" }}
              />
            </div>
            <div className="my-3">
              <label>Years of Experience</label>
              <br />
              <input
                placeholder="Ex. 5"
                type="number"
                max="100"
                required
                value={jobExperience}
                onChange={(event) => setjobExperience(event.target.value)}
                style={{ width: "100%", height: "40px", fontSize: "16px", padding: "8px" }}
              />
            </div>

            <div className="flex gap-5 justify-end mt-6">
              <Button type="button" variant="ghost" onClick={() => setOpenDialog(false)}>
                Cancel
              </Button>
              <Button type="submit" disabled={loading}>
                {loading ? (
                  <>
                    <LoaderCircle className="animate-spin" /> Generating from AI
                  </>
                ) : (
                  "Start Interview"
                )}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}

export default AddNewinterview;

