⚙️ NutriLens Backend

NutriLens Backend is the server-side application for the NutriLens AI meal analysis platform.

It receives meal images from the frontend, uploads them to Cloudinary, sends the image to Google Gemini AI for analysis, and returns estimated nutrition information to the user.


✨ Features
Accepts meal image uploads
Supports JPG, JPEG, PNG, and WEBP images
Maximum image size of 5 MB
Uploads images to Cloudinary
Uses Google Gemini AI for meal analysis
Returns estimated calories
Returns protein, carbohydrates, and fat values
Generates a health score
Provides AI coach tips
Suggests healthier food alternatives
Provides suitable fitness goals under Best For
Handles file validation and server errors
REST API integration with the frontend

🛠️ Tech Stack
Node.js
Express.js
Multer
Cloudinary
Google Gemini AI
Axios
CORS
Dotenv
Streamifier

⚙️ Installation
1. Clone the repository
git clone https://github.com/your-username/nutrilens-backend.git
2. Navigate to the backend folder
cd nutrilens-backend
3. Install dependencies
npm install
4. Create the environment file

Create a .env file in the root directory.

PORT=5000

GEMINI_API_KEY=your_gemini_api_key

CLOUDINARY_CLOUD_NAME=your_cloudinary_cloud_name
CLOUDINARY_API_KEY=your_cloudinary_api_key
CLOUDINARY_API_SECRET=your_cloudinary_api_secret

Do not upload the .env file to GitHub.

Add it to .gitignore:

.env
node_modules
5. Start the backend server
npm run dev

The backend server will run at:

http://localhost:5000

🔄 Application Flow
The frontend sends the selected meal image to the backend.
Multer validates the image type and file size.
The image is uploaded to Cloudinary.
The image is converted into Base64 format.
The image is sent to Google Gemini AI.
Gemini analyzes the meal.
The backend returns nutrition data and the Cloudinary image URL.
The frontend displays the result to the user.

⚠️ Disclaimer

NutriLens provides AI-generated nutrition estimates.

The results may not always be completely accurate and should not be considered professional medical or dietary advice.

👩‍💻 Author

Ayesha

MERN Stack Developer
