"use client";

import { db } from '@/utils/db';
import { UserAnswer } from '@/utils/schema';
import { eq } from 'drizzle-orm';
import React, { useEffect, useState } from 'react';
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible";
import { ChevronsDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { useRouter, useParams } from 'next/navigation';

function Feedback() {
  const [feedbackList, setFeedbackList] = useState([]);
  const [averageRating, setAverageRating] = useState(null);
  const router = useRouter();
  const params = useParams();
  const interviewId = params?.interviewId;

  useEffect(() => {
    if (interviewId) {
      GetFeedback();
    }
  }, [interviewId]);

  const GetFeedback = async () => {
    try {
      const result = await db
        .select()
        .from(UserAnswer)
        .where(eq(UserAnswer.mockIdRef, interviewId))
        .orderBy(UserAnswer.id);

      setFeedbackList(result);

      const validRatings = result.map(item => item.rating || 0);
      const total = validRatings.reduce((sum, r) => sum + r, 0);
      const avg = validRatings.length ? (total / validRatings.length) : 0;

      setAverageRating(avg); // ✅ store as number
    } catch (err) {
      console.error("Failed to fetch feedback:", err);
    }
  };

  return (
    <div className='p-10'>

     {feedbackList?.length==0?
      <h2 className='font-bold text-xl text-green-500'>No Interview Feedback Record Found</h2>
      :
      <>
      <h2 className='text-2xl font-bold text-green-500'>Congratulation!</h2>
      <h2 className='font-bold text-2xl'>Here is your interview Feedback</h2>

      <h2 className='text-sm text-gray-500'>
        Find below interview questions with correct answer, your answer and feedback for improvement.
      </h2>

      {feedbackList.map((item, index) => (
        <Collapsible key={index} className='mt-7'>
          <CollapsibleTrigger className='p-2 bg-secondary rounded-lg my-2 text-left flex justify-between gap-7'>
            {item.question}
            <ChevronsDown className='h-5 w-5' />
          </CollapsibleTrigger>

          <CollapsibleContent>
            <div className='flex flex-col gap-2'>
              <h2 className='text-red-600 font-semibold'>
                <strong>Rating:</strong> {item.rating || 0}/10
              </h2>
              <h2 className='p-2 border rounded-lg bg-red-100 text-sm text-red-900'>
                <strong>Your Answer: </strong>{item.userAns}
              </h2>
              <h2 className='p-2 border rounded-lg bg-green-100 text-sm text-green-900'>
                <strong>Correct Answer: </strong>{item.correctAns}
              </h2>
              <h2 className='p-2 border rounded-lg bg-blue-100 text-sm text-blue-900'>
                <strong>Feedback: </strong>{shortenFeedback(item.feedback)}
              </h2>
            </div>
          </CollapsibleContent>
        </Collapsible>
      ))}
    </> 
    }

      <Button className="mt-10" onClick={() => router.replace('/dashboard')}>
        Go Home
      </Button>
    </div>
  );
}

// ✅ Better shortener: keeps 2–3 full key sentences
function shortenFeedback(feedback) {
  if (!feedback) return "";
  const sentences = feedback.split(/(?<=[.!?])\s+/).filter(s => s.trim().length > 0);
  return sentences.slice(0, 3).join(" ").trim();
}

export default Feedback;



