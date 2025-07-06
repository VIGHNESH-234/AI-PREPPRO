
import { Lightbulb, Volume, Volume2 } from 'lucide-react'
import React from 'react'

function QuestionSection({ MockInterviewQuestion ,activeQuestionIndex }) {

    const textToSpeach=(text)=>{
        if('speechSynthesis' in window){
            const speech=new SpeechSynthesisUtterance(text)
            window.speechSynthesis.speak(speech)
        }
        else{
            alert('Sorry,Your Browser does not support text to speech')
        }
    }
  return MockInterviewQuestion&& (
   <div className="p-5 border rounded-xl bg-white shadow-sm mt-5">
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {MockInterviewQuestion && MockInterviewQuestion.map((question, index) => (
        <h2
          key={index}
          className={`px-4 py-2 rounded-full text-sm font-semibold border transition cursor-pointer text-center 
          ${activeQuestionIndex === index 
           ? 'bg-blue-600 text-white border-blue-600' 
           : 'bg-gray-100 text-gray-800 hover:bg-gray-200'}`}
          >
          Question #{index + 1}
         </h2>
         ))}
        </div>


         <h2 className='my-5 text-md md:text-lg'>
            {MockInterviewQuestion[activeQuestionIndex]?.question}
        </h2>
        <Volume2 className='cursor-pointer' onClick={()=>textToSpeach(MockInterviewQuestion[activeQuestionIndex]?.question)}/>

        <div className='border rounded-xl p-5 bg-blue-50 shadow-sm mt-20'>
          <h2 className='flex items-center gap-2 text-blue-700 text-base font-semibold mb-2'>
            <Lightbulb />
            <span>Note:</span>
          </h2>
         <p className='text-sm text-blue-900 leading-relaxed'>
          {process.env.NEXT_PUBLIC_QUESTION_NOTE}
         </p>
        </div>

    </div>
  )
}

export default QuestionSection
