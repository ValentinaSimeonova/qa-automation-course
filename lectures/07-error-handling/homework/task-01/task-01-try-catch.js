function safeParse(jsonString) {
  try {
    let parsed = JSON.parse(jsonString);
    return { ok: true, data: parsed };
  } catch (error) {
    return { ok: false, error: error.message };
  }
}
console.log(safeParse('{"ok":1}'));
console.log(safeParse("invalid json"));

function safeGetEmail(user) {
  try {
    if (!user || !user.email) throw new Error("Missing email");
    return user.email;
  } catch (error) {
    console.log("Safe get email error:", error.message);
    return " <no-email>";
  }
}
console.log(safeGetEmail({ email: "a@b.com" }));
console.log(safeGetEmail(null));

function safePush(resultsArray, value) {
  try {
    resultsArray.push(value);
    return true;
  } catch (error) {
    console.log("safePush error:", error.message);
    return false;
  }
}
let arr = [1, 2];
console.log(safePush(arr, 3));
console.log(safePush(undefined, 3));

function safeSuccessRate(passed, total) {
  try {
    if (total === 0) return "0.00%";
    return ((passed / total) * 100).toFixed(2) + "%";
  } catch (error) {
    console.log("safeSuccess Rate error:", error.message);
    return "N/A";
  }
}
console.log(safeSuccessRate(3, 5));
console.log(safeSuccessRate(0, 0));
