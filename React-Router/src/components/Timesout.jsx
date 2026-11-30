import { useCallback,useEffect } from "react";
import { redirect, useSubmit } from "react-router";
// import { useF } from "fake-lib";

export async function quizAction({request}) {
    const formData = await request.formData()
    const timedOut = formData.get("quizTimedOut") === "true";

    if(timedOut){
        alert("Quiz Timed Out")
    }
    redirect("/")
}

export default function QuizTimeout() {
    const submit = useSubmit();
useEffect(() => {
  const timer = setTimeout(()=>{
        submit(
            {quizTimedOut:true},
            {action:"/quiz-end" ,method:"POST"}
        )
    },5000)

  return () => 
    clearTimeout(timer)
  
}, [])
return (
    <div className="p-5">
      <h2>Quiz in progress...</h2>
      <p>Auto-submitting in 5 seconds.</p>
    </div>
)
}


