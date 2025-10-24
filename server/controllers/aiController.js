import Resume from "../models/Resume.js";
import ai from "../config/ai.js";

// export const enhanceProfessionalSummary = async (req, res) => {
//   try {
//     const { userContent } = req.body;
//     if (!userContent) {
//       return res.status(400).json({ message: "All fields are required" });
//     }
//     const response = await ai.chat.Completion.create({
//       model: process.env.OPENAI_MODEL,
//       messages: [
//         {
//           role: "system",
//           content:
//             "You are an expert in resume writing.Your task is to enhance the professional summary of a resume.The summary should be concise and focus on the most relevant achievements, accomplishments, and skills.Make it compelling and ATS-friendly.and only return the text no options or anything else.",
//         },
//         {
//           role: "user",
//           content: userContent,
//         },
//       ],
//     });

//     const enhancedSummary = response.choices[0].message.content;
//     return res.status(200).json({ enhancedSummary });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };


export const enhanceProfessionalSummary = async (req, res) => {
  try {
    const { userContent } = req.body;

    // ✅ Validate input
    if (!userContent || userContent.trim() === "") {
      return res.status(400).json({ message: "Professional summary is required" });
    }

    console.log("Received content for enhancement:", userContent);

    // ✅ Call AI API
    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are an expert in resume writing. Enhance the professional summary. Make it concise, compelling, ATS-friendly, and focused on key achievements. Only return the text, no extra formatting or options.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    console.log("AI raw response:", response);

    // ✅ Safely extract enhanced content
    const enhancedSummary = response?.choices?.[0]?.message?.content;

    if (!enhancedSummary) {
      return res.status(500).json({ message: "AI did not return any enhanced content" });
    }

    return res.status(200).json({ enhancedSummary });

  } catch (error) {
    console.error("Error enhancing professional summary:", error);
    return res.status(500).json({ message: error.message || "Internal Server Error" });
  }
};

export const enhanceJobDescription = async (req, res) => {
  try {
    const { userContent } = req.body;
    if (!userContent) {
      return res.status(400).json({ message: "All fields are required" });
    }
    const response = await ai.chat.Completion.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        {
          role: "system",
          content:
            "You are an expert in resume writing.Your task is to enhance the job description of a resume.Make it compelling and ATS-friendly.and only return the text no options or anything else.",
        },
        {
          role: "user",
          content: userContent,
        },
      ],
    });

    const enhancedSummary = response.choices[0].message.content;
    return res.status(200).json({ enhancedSummary });
  } catch (error) {
    return res.status(500).json({ message: error.message });
  }
};

// export const uploadResume = async (req, res) => {
//   try {
//     const { resumeText, title } = req.body;
//     const userId = req.userId;
//     if (!resumeText) {
//       return res.status(400).json({ message: "All fields are required" });
//     }

//     const systemPrompt =
//       "You are an expert AI Agent to extract data from resume.";
//     const userPrompt = `Extract the following data from the resume: ${resumeText} Provide data in the following JSON format with no additional text before or after:{
//     professional_summary:{
//         type: String,
//         default:""
//     },
//     skills: [{ type: String }],
//     personal_info: {
//     image: { type: String, default: '' },
//     full_name: { type: String, default: '' },
//     profession: { type: String, default: '' },
//     email: { type: String, default: '' },
//     phone: { type: String, default: '' },
//     location: { type: String, default: '' },
//     linkedin: { type: String, default: '' },
//     website: { type: String, default: '' }
//   },
//   experience: [
//   {
//     company: { type: String },
//     position: { type: String },
//     start_date: { type: String },
//     end_date: { type: String },
//     description: { type: String },
//     is_current: { type: Boolean }
//   }
// ],
// project: [
//   {
//     name: { type: String },
//     type: { type: String },
//     description: { type: String }
//   }
// ],
// education: [
//   {
//     institution: { type: String },
//     degree: { type: String },
//     field: { type: String },
//     graduation_date: { type: String },
//     gpa: { type: String }
//   }
// ],

//     }`;

//     const response = await ai.chat.Completion.create({
//       model: process.env.OPENAI_MODEL,
//       messages: [
//         { role: "system", content: systemPrompt },
//         {
//           role: "user",
//           content: userPrompt,
//         },
//       ],
//       response_format: {
//         type: "json_object",
//       },
//     });

//     const extractedData = response.choices[0].message.content;
//     const parsedData = JSON.parse(extractedData);

//     const newResume = await Resume.create({ userId, title, ...parsedData });
//     res.json({
//       message: "Resume uploaded successfully",
//       resume: newResume._id,
//     });
//   } catch (error) {
//     return res.status(500).json({ message: error.message });
//   }
// };

export const uploadResume = async (req, res) => {
  try {
    const { resumeText, title } = req.body;
    const userId = req.userId;

    if (!resumeText) return res.status(400).json({ message: "Resume text is required" });

    const systemPrompt = "You are an AI expert extracting resume data in JSON format.";
    const userPrompt = `Extract JSON data from this resume text: ${resumeText}. 
    Only return valid JSON, nothing else.`;

    const response = await ai.chat.completions.create({
      model: process.env.OPENAI_MODEL,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    // Extract AI content safely
    let aiContent = response?.choices?.[0]?.message?.content || "";
    aiContent = aiContent.trim();

    // Remove any non-JSON text before or after JSON
    const firstBrace = aiContent.indexOf("{");
    const lastBrace = aiContent.lastIndexOf("}");
    if (firstBrace === -1 || lastBrace === -1) {
      return res.status(500).json({ message: "AI did not return valid JSON" });
    }
    aiContent = aiContent.slice(firstBrace, lastBrace + 1);

    let parsedData;
    try {
      parsedData = JSON.parse(aiContent);
    } catch (err) {
      return res.status(500).json({ message: "Failed to parse AI response JSON" });
    }

    const newResume = await Resume.create({ userId, title, ...parsedData });

    return res.json({ message: "Resume uploaded successfully", resumeId: newResume._id });
  } catch (error) {
    console.error("Upload Resume Error:", error);
    return res.status(500).json({ message: error.message || "Internal Server Error" });
  }
};
