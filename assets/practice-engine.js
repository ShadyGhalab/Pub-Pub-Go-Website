/* Pure session rules; shared by the browser UI and local verification. */
(() => {
  "use strict";
  function createSession(course, mode) {
    if (!course || !Array.isArray(course.questions) || !course.questions.length || !course.questions.every(q=>Array.isArray(q.options)&&q.options.length>=2&&Number.isInteger(q.correct)&&q.correct>=0&&q.correct<q.options.length)) throw new TypeError("Invalid course");
    if (mode!=="guided"&&mode!=="recall") throw new TypeError("Invalid mode");
    const questions=course.questions;
    let index=0,score=0,answered=false,done=false,hintShown=false,hints=0;
    const review=[];
    function state() {return {index,total:questions.length,score,answered,done,hintShown,hints,mode,question:done?null:questions[index],review:review.map(r=>({...r}))};}
    function answer(choice) {
      if(done||answered||!Number.isInteger(choice)||choice<0||choice>=questions[index].options.length)return false;
      const item=questions[index],correct=choice===item.correct;
      if(correct)score++;
      review.push({question:item.question,choice:item.options[choice],correctAnswer:item.options[item.correct],correct,why:item.why});
      answered=true;return true;
    }
    function hint(){if(done||answered||hintShown||mode!=="guided")return false;hintShown=true;hints++;return true;}
    function next(){if(done||!answered)return false;if(index+1===questions.length){done=true;return true;}index++;answered=false;hintShown=false;return true;}
    return Object.freeze({state,answer,hint,next});
  }
  globalThis.PupPracticeEngine=Object.freeze({createSession});
})();
