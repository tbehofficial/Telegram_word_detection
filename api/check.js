import fs from "fs";
import path from "path";

export default function handler(req, res) {
  try {
    const text = (req.query.text || "").toLowerCase();

    if (!text) {
      return res.status(400).json({
        success: false,
        message: "Text parameter missing"
      });
    }

    const filePath = path.join(
      process.cwd(),
      "data",
      "hacking.json"
    );

    const rawData = fs.readFileSync(filePath, "utf-8");
    const data = JSON.parse(rawData);

    const found = data.keywords.filter(word =>
      text.includes(word)
    );

    return res.status(200).json({
      success: true,
      violations: found.length,
      matched_words: found
    });

  } catch (err) {
    return res.status(500).json({
      success: false,
      error: err.message
    });
  }
}
