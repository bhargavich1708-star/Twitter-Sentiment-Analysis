from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional
import pandas as pd
import io
from analyzer import analyze_tweet_logic
from topic_generator import generate_topic_tweets

app = FastAPI(title="Twitter Sentiment Analysis API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# In-memory storage (List of dicts)
ANALYZED_DATA = []

class TweetInput(BaseModel):
    text: str

class TopicInput(BaseModel):
    topic: str
    limit: int = 50

class AnalysisResult(BaseModel):
    original_text: str
    cleaned_text: str
    sentiment: str
    confidence: float
    emotion: str
    highlights: List[dict]
    created_at: Optional[str] = None # Added for trend analysis

# OCR
try:
    import easyocr
    # Initialize Reader once (this is heavy)
    reader = easyocr.Reader(['en'])
except ImportError:
    reader = None
    print("EasyOCR not installed. Image analysis will fail.")
except Exception as e:
    reader = None
    print(f"EasyOCR initialization failed: {e}")

@app.get("/history", response_model=List[AnalysisResult])
def get_history():
    """
    Get all previously analyzed tweets.
    """
    # Return in reverse order (newest first)
    return ANALYZED_DATA[::-1]

@app.post("/analyze", response_model=List[AnalysisResult])
def analyze_tweets(input_data: TweetInput):
    """
    Analyze a single tweet or text input.
    (Synchronous def to run in threadpool)
    """
    result = analyze_tweet_logic(input_data.text)
    ANALYZED_DATA.append(result)
    return [result]

@app.post("/analyze-topic", response_model=List[AnalysisResult])
def analyze_topic(input_data: TopicInput):
    """
    Simulate fetching tweets for a topic and analyzing them.
    Returns analyzed results with timestamps.
    """
    # 1. Generate synthetic tweets
    raw_tweets = generate_topic_tweets(input_data.topic, input_data.limit)
    
    results = []
    for t in raw_tweets:
        # Analyze each simulated tweet
        analysis = analyze_tweet_logic(t['text'])
        # Inject the timestamp from the generator
        analysis['created_at'] = t['created_at']
        
        results.append(analysis)
        ANALYZED_DATA.append(analysis)
        
    return results

@app.post("/upload-image", response_model=List[AnalysisResult])
def upload_image(file: UploadFile = File(...)):
    """
    Upload an image (screenshot) to extract text and analyze.
    (Synchronous def to run in threadpool - crucial for OCR)
    """
    if reader is None:
        raise HTTPException(status_code=500, detail="OCR engine not available on server.")
        
    try:
        # Read file contents (this blocks, but we are in a thread now)
        contents = file.file.read()
        
        # EasyOCR processing
        result = reader.readtext(contents, detail=0)
        extracted_text = " ".join(result)
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"OCR processing failed: {str(e)}")
        
    if not extracted_text.strip():
        raise HTTPException(status_code=400, detail="No text detected in image.")
        
    analysis = analyze_tweet_logic(extracted_text)
    ANALYZED_DATA.append(analysis)
    return [analysis]

@app.post("/upload-csv", response_model=List[AnalysisResult])
async def upload_csv(file: UploadFile = File(...)):
    """
    Upload CSV file with a 'text' or 'tweet' column.
    """
    if not file.filename.endswith('.csv'):
        raise HTTPException(status_code=400, detail="Invalid file type. Please upload a CSV.")
    
    contents = await file.read()
    try:
        df = pd.read_csv(io.StringIO(contents.decode('utf-8')))
    except Exception as e:
        raise HTTPException(status_code=400, detail=f"Error reading CSV: {str(e)}")
    
    # Identify column
    possible_cols = ['text', 'tweet', 'content', 'body']
    target_col = None
    for col in df.columns:
        if col.lower() in possible_cols:
            target_col = col
            break
            
    if not target_col:
        # Fallback: use first column
        target_col = df.columns[0]
        
    results = []
    # Limit to first 100 to avoid freezing if huge file
    tweets = df[target_col].astype(str).head(100).tolist()
    
    for text in tweets:
        if text.strip():
            res = analyze_tweet_logic(text)
            results.append(res)
            ANALYZED_DATA.append(res)
            
    return results

@app.get("/summary")
async def get_summary():
    """
    Get aggregated statistics.
    """
    total = len(ANALYZED_DATA)
    if total == 0:
        return {
            "total_tweets": 0,
            "sentiment_counts": {},
            "sentiment_percentages": {},
            "trends": []
        }
    
    df = pd.DataFrame(ANALYZED_DATA)
    sentiment_counts = df['sentiment'].value_counts().to_dict()
    
    # Calculate percentages
    sentiment_percentages = {k: (v / total) * 100 for k, v in sentiment_counts.items()}
    
    # Emotional trends (simple distribution)
    emotion_counts = df['emotion'].value_counts().to_dict()
    
    return {
        "total_tweets": total,
        "sentiment_counts": sentiment_counts,
        "sentiment_percentages": sentiment_percentages,
        "trends": emotion_counts
    }

@app.delete("/clear")
async def clear_data():
    global ANALYZED_DATA
    ANALYZED_DATA = []
    return {"message": "Data cleared"}
