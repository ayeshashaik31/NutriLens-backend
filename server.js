import express from 'express'
import cors from 'cors'
import dotenv from 'dotenv'
import analyzeRoutes from './routes/analyzeRoutes.js'

dotenv.config()
const PORT = process.env.PORT

const app = express();

app.use(cors());
app.use(express.json())

app.get('/', (req, res) => {
    res.send('Fitmirror backend is running')
})

app.use("/api", analyzeRoutes)


app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

