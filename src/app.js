import { validateJSON, formatJSON, minifyJSON } from "./json-buddy.js";

const $ = (id) => document.getElementById(id);
const input = $("json-input");
const output = $("json-output");
const message = $("message");
const state = $("result-state");
const copyButton = $("copy");
const downloadButton = $("download");

function setMessage(text, kind = "") {
  message.textContent = text;
  message.className = `message ${kind}`.trim();
}
function setState(text, kind = "neutral") {
  state.textContent = text;
  state.className = `state ${kind}`;
}
function setOutput(value) {
  output.value = value;
  $("output-count").textContent = `${value.length.toLocaleString()} characters`;
  copyButton.disabled = !value;
  downloadButton.disabled = !value;
}
function indentation() {
  return $("indent").value === "tab" ? "\t" : Number($("indent").value);
}
function reportError(error) {
  setOutput("");
  setState("INVALID JSON", "bad");
  setMessage(`Invalid JSON: ${error.message}`, "error");
}
function parseInput() {
  if (!input.value.trim()) throw new Error("Please paste some JSON first.");
  return JSON.parse(input.value);
}

input.addEventListener("input", () => {
  $("input-count").textContent = `${input.value.length.toLocaleString()} characters`;
  if (!input.value.trim()) {
    setOutput("");
    setState("WAITING FOR INPUT");
    setMessage("Paste JSON above, then choose an action.");
  }
});

$("format").addEventListener("click", () => {
  try {
    const result = formatJSON(input.value, indentation());
    setOutput(result);
    setState("VALID JSON", "good");
    setMessage("Your JSON is formatted and ready to copy.", "success");
  } catch (error) { reportError(error); }
});
$("minify").addEventListener("click", () => {
  try {
    setOutput(minifyJSON(input.value));
    setState("VALID JSON", "good");
    setMessage("JSON minified successfully.", "success");
  } catch (error) { reportError(error); }
});
$("validate").addEventListener("click", () => {
  if (!input.value.trim()) {
    setOutput(""); setState("WAITING FOR INPUT");
    setMessage("Please paste some JSON first.", "error"); return;
  }
  const result = validateJSON(input.value);
  if (result.valid) {
    setState("VALID JSON", "good");
    setMessage("Looks good — your JSON is valid.", "success");
  } else {
    setState("INVALID JSON", "bad");
    setMessage(`Invalid JSON: ${result.error}`, "error");
  }
});
$("clear").addEventListener("click", () => {
  input.value = ""; setOutput(""); $("input-count").textContent = "0 characters";
  setState("WAITING FOR INPUT"); setMessage("Workspace cleared.");
  input.focus();
});
$("load-sample").addEventListener("click", () => {
  input.value = JSON.stringify({project:"JSON Buddy",openSource:true,features:["format","validate","minify"],privacy:{storesDataLocally:true,requiresAccount:false}}, null, 2);
  input.dispatchEvent(new Event("input"));
});
copyButton.addEventListener("click", async () => {
  try {
    await navigator.clipboard.writeText(output.value);
    setMessage("Output copied to clipboard.", "success");
  } catch {
    output.focus(); output.select();
    setMessage("Clipboard access was blocked. Select the output and copy it manually.", "error");
  }
});
downloadButton.addEventListener("click", () => {
  const blob = new Blob([output.value], {type:"application/json"});
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement("a");
  anchor.href = url; anchor.download = "formatted.json"; anchor.click();
  URL.revokeObjectURL(url);
  setMessage("JSON file download started.", "success");
});
input.addEventListener("keydown", (event) => {
  if ((event.ctrlKey || event.metaKey) && event.key === "Enter") $("format").click();
});
