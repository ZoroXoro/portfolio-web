// One resume per role, shipped in public/resumes/: ?role=genai for AI roles, otherwise software development.
export function GET(req: Request) {
  const genai = new URL(req.url).searchParams.get("role") === "genai";
  const file = genai ? "Harsh_Kamble_GenAI_Engineer.pdf" : "Harsh_Kamble_Software_Developer.pdf";
  return Response.redirect(new URL(`/resumes/${file}`, req.url), 307);
}
