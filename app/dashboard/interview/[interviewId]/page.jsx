"use client"

import { use } from "react";
import { Button } from '@/components/ui/button'
import { db } from '@/utils/db'
import { MockInterview } from '@/utils/schema'
import { eq } from 'drizzle-orm'
import { Lightbulb, WebcamIcon } from 'lucide-react'
import React, { useEffect, useState } from 'react'
import Webcam from 'react-webcam'
import Link from 'next/link'

function Interview({ params }) {
  const resolvedParams = use(params); // ✅ unwrap Promise-like `params`
  const [interviewData, setInterviewData] = useState();
  const [webCamEnabled, setWebCamEnabled] = useState(false);

  useEffect(() => {
    console.log(resolvedParams.interviewId);
    GetInterviewDetails();
  }, []);

  const GetInterviewDetails = async () => {
    const result = await db.select().from(MockInterview)
      .where(eq(MockInterview.mockId, resolvedParams.interviewId))

    setInterviewData(result[0]);
  }

  return (
    <div className='my-10 '>
      <h2 className='font-bold text-2xl mb-10'>Let's Get Started</h2>

      <div className='grid grid-cols-1 md:grid-cols-2 gap-16'>
        {/* LEFT SIDE - INTERVIEW DETAILS */}
        {interviewData && (
          <div className='flex flex-col my-5 gap-5'>
            <div className='flex flex-col p-5 rounded-lg border gap-5'>
              <h2 className='text-lg'>
                <strong>Job Role/Job Position :</strong> {interviewData.jobPosition}
              </h2>
              <h2 className='text-lg'>
                <strong>Job Description/Tech Stack :</strong> {interviewData.jobDesc}
              </h2>
              <h2 className='text-lg'>
                <strong>Years of Experience :</strong> {interviewData.jobExperience}
              </h2>
            </div>
            <div className='p-5 border round-lg border-yellow-300 bg-yellow-100'>
              <h2 className='flex gap-2 items-center text-yellow-500'>
                <Lightbulb /><strong>Information</strong>
              </h2>
              <h2 className='mt-3 text-black'>{process.env.NEXT_PUBLIC_INFORMATION}</h2>
            </div>
          </div>
        )}

        {/* RIGHT SIDE - WEBCAM */}
        <div className='flex flex-col items-center justify-center my-5'>
          {webCamEnabled ? (
            <Webcam
              onUserMedia={() => setWebCamEnabled(true)}
              onUserMediaError={() => setWebCamEnabled(false)}
              mirrored={true}
              style={{
                height: 300,
                width: 300
              }}
            />
          ) : (
            <>
              <WebcamIcon className='h-72 my-7 w-full p-20 bg-secondary rounded-lg border' />
              <Button variant="ghost" onClick={() => setWebCamEnabled(true)}>
                Enable Web Cam and Microphone
              </Button>
            </>
          )}
        </div>
      </div>

      {/* Start Interview Button */}
      <div className='flex justify-end items-end mt-10'>
        <Link href={`/dashboard/interview/${resolvedParams.interviewId}/start`}>
          <Button>Start Interview</Button>
        </Link>
      </div>
    </div>
  )
}

export default Interview
