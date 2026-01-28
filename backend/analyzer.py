import nltk
from nltk.sentiment.vader import SentimentIntensityAnalyzer
import re

# Ensure VADER lexicon is downloaded
try:
    nltk.data.find('sentiment/vader_lexicon.zip')
except LookupError:
    nltk.download('vader_lexicon')

sia = SentimentIntensityAnalyzer()

# Simple dictionary for emotion detection (Extendable)
EMOTION_LEXICON = {
    'joy': ['happy', 'joy', 'excited', 'love', 'awesome', 'great', 'excellent', 'passionate', 'glad', 'thrilled', 'amazing', 'fun', 'wonderful'],
    'anger': ['bad', 'hate', 'angry', 'mad', 'furious', 'annoying', 'stupid', 'horrible', 'worst', 'terrible', 'disgusting'],
    'fear': ['scared', 'afraid', 'fear', 'terrified', 'anxious', 'nervous', 'panic', 'alarmed', 'danger'],
    'sadness': ['sad', 'depressed', 'unhappy', 'cry', 'grief', 'tear', 'sorrow', 'regret', 'gloomy', 'disappointed']
}

def clean_text(text: str) -> str:
    # Convert to lowercase
    text = text.lower()
    # Remove URLs
    text = re.sub(r'http\S+|www\S+|https\S+', '', text, flags=re.MULTILINE)
    # Remove user @ references and '#' from hashtags
    text = re.sub(r'\@\w+|\#', '', text)
    # Reduce repeated characters (3 or more) to 2 (e.g., "haaaappy" -> "haappy")
    # This preserves words like "good", "cool" while normalizing excessive elongation
    text = re.sub(r'(.)\1{2,}', r'\1\1', text)
    return text

def detect_emotion(text: str):
    words = text.split()
    emotion_counts = {k: 0 for k in EMOTION_LEXICON.keys()}
    
    for word in words:
        found = False
        # 1. Exact match
        for emotion, keywords in EMOTION_LEXICON.items():
            if word in keywords:
                emotion_counts[emotion] += 1
                found = True
        if found: continue

        # 2. Try reducing repeated characters one by one
        # e.g. "happyy" has repeats 'pp' and 'yy'.
        # Try "hapy" (reduce pp) -> No.
        # Try "happy" (reduce yy) -> Yes! match found.
        # We find all groups of 2+ repeats.
        
        repeats = list(re.finditer(r'(.)\1+', word))
        
        # We can try reducing each group to 1 char
        # Check identifying effective duplicates
        for match in repeats:
            # Create candidate: word with THIS specific repeat group reduced to single char
            # span() gives (start, end)
            start, end = match.span()
            char = word[start]
            # Form candidate: prefix + char + suffix
            candidate = word[:start] + char + word[end:]
            
            for emotion, keywords in EMOTION_LEXICON.items():
                if candidate in keywords:
                    emotion_counts[emotion] += 1
                    found = True
            if found: break
        
        if found: continue
        
        # 3. Try reducing ALL repeats at once (e.g. "whhaaat" -> "clean"->"whhaat" -> "what")
        # useful for "soooo" -> "soo" -> "so" (if "so" is in lexicon)
        # or "happpyyy" -> "hapy" (might not be useful but strictly for simple words like "cool"->"col"(no))
        # This is a fallback.
        candidate_all = re.sub(r'(.)\1+', r'\1', word)
        if candidate_all != word:
             for emotion, keywords in EMOTION_LEXICON.items():
                if candidate_all in keywords:
                    emotion_counts[emotion] += 1



    
    # Return the emotion with max count if > 0
    max_emotion = max(emotion_counts, key=emotion_counts.get)
    if emotion_counts[max_emotion] > 0:
        return max_emotion
    return "neutral"

def get_sentiment_highlights(text: str, scores: dict):
    # This is a heuristic: VADER uses a lexicon. 
    # We will check if words in the text exist in VADER's lexicon to "highlight" them.
    # We treat helpful words as those that have a non-zero valence in VADER.
    words = text.split()
    highlights = []
    
    lexicon = sia.lexicon
    for word in words:
        stripped = word.strip(".,!?;:()\"'")
        if stripped in lexicon:
            valence = lexicon[stripped]
            if valence != 0:
                highlights.append({
                    "word": word,
                    "sentiment": "positive" if valence > 0 else "negative",
                    "score": valence
                })
    return highlights

def normalize_token_with_lexicon(token: str, lexicon: dict) -> str:
    """
    Try to find a valid word in the lexicon by reducing repeated characters.
    e.g. "happyy" (not in lexicon) -> "happy" (in lexicon)
    """
    if token in lexicon:
        return token
    
    # Try simple heuristic similar to detect_emotion logic
    # 1. Reduce all repeats to 1 char (aggressive)
    reduced_1 = re.sub(r'(.)\1+', r'\1', token)
    if reduced_1 in lexicon:
        return reduced_1
        
    # 2. Iterate and reduce each specific repeat group to 1
    repeats = list(re.finditer(r'(.)\1+', token))
    for match in repeats:
        start, end = match.span()
        char = token[start]
        candidate = token[:start] + char + token[end:]
        if candidate in lexicon:
            return candidate
            
    return token

def analyze_tweet_logic(text: str) -> dict:
    cleaned = clean_text(text)
    
    # Advanced: Smart-fix words using VADER lexicon
    # This ensures "happyyyyy" -> "happy" so VADER sees it.
    tokens = cleaned.split()
    normalized_tokens = [normalize_token_with_lexicon(t, sia.lexicon) for t in tokens]
    normalized_text = " ".join(normalized_tokens)
    
    # Use normalized text for scoring
    scores = sia.polarity_scores(normalized_text)
    compound = scores['compound']
    
    if compound >= 0.05:
        sentiment = "Positive"
    elif compound <= -0.05:
        sentiment = "Negative"
    else:
        sentiment = "Neutral"
        
    # Use normalized text for emotion detection too (so "happy" hits the emotion lexicon)
    emotion = detect_emotion(normalized_text)
    highlights = get_sentiment_highlights(normalized_text, scores)
    
    return {
        "original_text": text,
        "cleaned_text": normalized_text,
        "sentiment": sentiment,
        "confidence": compound,
        "emotion": emotion,
        "highlights": highlights
    }
