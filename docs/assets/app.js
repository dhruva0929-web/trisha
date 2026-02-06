// ====== CHANGE ONLY THIS DATE SECRET ======
// Format: DD-MM-YYYY  (example: 14-02-2026)
const DATE_SECRET = "17-12-2022";

// Key used to remember unlock
const UNLOCK_KEY = "val_week_unlocked_v1";

function normalize(v){
  return (v || "")
    .toString()
    .trim()
    .replace(/\s+/g,"");
}

function isUnlocked(){
  return sessionStorage.getItem(UNLOCK_KEY) === "yes";
}

function requireUnlocked(){
  // Call this on every day page
  if(!isUnlocked()){
    window.location.href = "index.html";
  }
}

function isValidDateFormat(value){
  // DD-MM-YYYY
  const regex = /^\d{2}-\d{2}-\d{4}$/;
  if(!regex.test(value)) return false;

  const [dd, mm, yyyy] = value.split("-").map(Number);
  const d = new Date(yyyy, mm - 1, dd);

  return (
    d.getFullYear() === yyyy &&
    d.getMonth() === mm - 1 &&
    d.getDate() === dd
  );
}

function unlockWithDate(inputValue){
  const entered = normalize(inputValue);
  const expected = normalize(DATE_SECRET);

  if(!isValidDateFormat(entered)){
    return { ok:false, error:"FORMAT" };
  }

  if(entered === expected){
    sessionStorage.setItem(UNLOCK_KEY, "yes");
    return { ok:true };
  }

  return { ok:false, error:"WRONG" };
}

function lockAgain(){
  sessionStorage.removeItem(UNLOCK_KEY);
}
