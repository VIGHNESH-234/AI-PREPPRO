"use client";

import Image from "next/image";
import Webcam from "react-webcam";
import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import useSpeechToText from "react-hook-speech-to-text";
import { Mic, StopCircle } from "lucide-react";
import { toast } from "sonner";
import { chatSession } from "@/utils/GeminiAIModal";
import { db } from "@/utils/db";
import { UserAnswer } from "@/utils/schema";
import { useUser } from "@clerk/nextjs";
import moment from "moment";

function RecordAnswerSection({ MockInterviewQuestion, activeQuestionIndex, interviewData }) {
  const [userAnswer, setUserAnswer] = useState("");
  const [loading, setLoading] = useState(false);
  const { user } = useUser();

  const {
    error,
    interimResult,
    isRecording,
    results,
    startSpeechToText,
    stopSpeechToText,
    setResults,
  } = useSpeechToText({
    continuous: true,
    useLegacyResults: false,
  });

  useEffect(() => {
    if (results?.length) {
      results.forEach((result) => {
        setUserAnswer((prev) => prev + result.transcript);
      });
    }
  }, [results]);

  // ✅ Fixed: Handles ratings like "2/5", "7", "8/10", etc., and normalizes to 1–10
  function tryParseJSON(text) {
    try {
      const cleaned = text
        .replace(/```json/g, "")
        .replace(/```/g, "")
        .trim();
      const parsed = JSON.parse(cleaned);

      if (parsed && parsed.feedback && parsed.rating) {
        const raw = parsed.rating;
        let rating = 0;

        if (typeof raw === "string" && raw.includes("/")) {
          const [num, den] = raw.split("/").map(Number);
          if (!isNaN(num) && !isNaN(den) && den !== 0) {
            rating = Math.round((num / den) * 10);
          }
        } else {
          rating = Math.round(parseFloat(raw));
        }

        parsed.rating = Math.min(Math.max(rating, 1), 10);
        return parsed;
      }
    } catch (e) {
      console.error("Invalid JSON from AI:", e);
    }
    return null;
  }

  const StartStopRecording = async () => {
    if (isRecording) {
      stopSpeechToText();

      if (userAnswer.length < 10) {
        toast("⚠️ Please speak more clearly. Try again.");
        return;
      }

      setLoading(true);

      const feedbackPrompt = `Question: ${MockInterviewQuestion[activeQuestionIndex]?.question}, User Answer: ${userAnswer}. Please give a short, one-line constructive feedback and a rating out of 10 in this JSON format: { "rating": 7, "feedback": "..." }`;

      try {
        const result = await chatSession.sendMessage({ message: feedbackPrompt });
        const parsed = tryParseJSON(result.text);

        if (!parsed) {
          toast("⚠️ AI did not return valid feedback. Please try again.");
          return;
        }

        console.log("🗣️ User Answer:", userAnswer);
        console.log("✅ AI Feedback:", parsed);

        const dbResponse = await db.insert(UserAnswer).values({
          mockIdRef: interviewData?.mockId,
          question: MockInterviewQuestion[activeQuestionIndex]?.question,
          correctAns: MockInterviewQuestion[activeQuestionIndex]?.answer,
          userAns: userAnswer,
          feedback: parsed.feedback,
          rating: parsed.rating,
          userEmail: user?.primaryEmailAddress?.emailAddress || "anonymous",
          createdAt: moment().format("YYYY-MM-DD"),
        });

        if (dbResponse) toast("✅ Answer & feedback saved!");

        setUserAnswer("");
        setResults([]);
      } catch (err) {
        console.error("❌ Error parsing AI feedback:", err);
        toast("❌ Failed to process answer.");
      } finally {
        setResults([]);
        setLoading(false);
      }
    } else {
      startSpeechToText();
    }
  };

  return (
    <div className="flex items-center justify-center flex-col">
      <div className="flex flex-col justify-center items-center rounded-lg p-5 mt-20 bg-black relative">
        <Image
          src="/proxy-image.png"
          width={200}
          height={200}
          alt="Preview"
          className="absolute"
        />
        <Webcam
          style={{
            height: 300,
            width: "100%",
            zIndex: 10,
          }}
        />
      </div>

      <Button
        disabled={loading}
        variant="outline"
        className="mt-10"
        onClick={StartStopRecording}
      >
        {isRecording ? (
          <span className="text-red-600 flex gap-2 items-center">
            <StopCircle /> Stop Recording…
          </span>
        ) : (
          <h2 className="text-primary flex gap-2 items-center">
            <Mic /> Record Answer
          </h2>
        )}
      </Button>
    </div>
  );
}

export default RecordAnswerSection;

