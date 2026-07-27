import streamifier from 'streamifier'
import cloudinary from '../config/cloudinary.js'
import ai from '../config/ai.js'

export const analyzeMeal = async (req, res) => {
     try{
        if(!req.file){
            return res.status(400).json({
                message: "No image uploaded"
            });
        }

        const uploadToCloudinary = () => 
            new Promise((resolve, reject) => {
                const stream = cloudinary.uploader.upload_stream(
                    {
                     folder: "fitmirror"
                    },
                    (error, result) => {
                        if (error) 
                            reject(error);
                        else 
                            resolve(result)
                    }
                );
                streamifier.createReadStream(req.file.buffer).pipe(stream);
            });

            const result = await uploadToCloudinary();

            const imageBase64 = req.file.buffer.toString('base64')
            
            const response = await ai.models.generateContent({
              model: 'gemini-3.5-flash',
             
                    contents: [
                        {

                            role: "user",

                            parts: [
                                {

                            text: `Analyze the uploaded meal image.

                            Identify the visible food items and estimate the
                            nutrition for the complete visible serving.

                            The nutrition values are estimates only because the
                            exact ingredients, weight and cooking method are unknown.

                           Give practical and concise health advice.

                           `,
                        },
                        {
                            inlineData: {
                                mimeType: req.file.mimetype,
                                data: imageBase64
                            }
                        }
                    ]
                }
              ],

              config: {
                responseMimeType: 'application/json',

                responseSchema: {
                    type: "object",

                    properties: {
                        mealName: {
                            type: "string"
                        },

                        estimatedCalories: {
                            type: "number",
                        },

                        protein: {
                            type: "number",
                        },

                        carbs: {
                            type: "number",
                        },

                        fat: {
                            type: "number",
                        },

                        fiber: {
                            type: "number",
                        },

                        healthScore: {
                            type: "number",
                        },

                        coachAdvice: {
                            type: "string",
                        },

                        healthySwap: {
                            type: "string",
                        },

                        bestFor: {
                        type: "array",
                        items: {
                        type: "string"
                        }
                    }
                    }
                },

                required: [
                "mealName",
                "estimatedCalories",
                "protein",
                "carbs",
                "fat",
                "fiber",
                "healthScore",
                "coachAdvice",
                "healthySwap",
                "bestFor",
                ]
              },

              temperature: 0.2,
              maxOutputTokens: 600,                
    });
    
    const nutritionData = JSON.parse(response.text);

    return res.status(200).json({
        message: "Meal analyzed successfully",

        imageUrl: result.secure_url,

        nutrition: nutritionData,

        disclaimer: "Nutrition values are AI-generated estimates.",
    })
    }

    catch (error){
        console.error("Analyze error:", error);

        if(error.message?.includes("Only JPG, PNG and WEBP")){
            return res.status(400).json({
                message: error.message,
            });
        }

        return res.status(500).json({
            message: "Server busy, please try again later.",

            error: 
            process.env.NODE_ENV === 'development'
            ? error.message
            :undefined,
        });
    }
}
