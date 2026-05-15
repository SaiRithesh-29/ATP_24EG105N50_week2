function validateTitle(title){
  if(title.length<3){
    return "false title"
  }
  else{
    return "true title"
  }
}
function validatePriority(priority){
  if(priority!='low' || priority!='medium' || priority!='high'){
    return "priority must be valid"
  }
  else{
    return "true"
  }
}
function validateDueDate(date){
  userdate=new Date(date)
  today=new Date()
  if(userdate<=today){
    return "invalid date"
  }
}

export {validateTitle,validatePriority,validateDueDate}