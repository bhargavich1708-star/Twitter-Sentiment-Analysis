import random
from datetime import datetime, timedelta

TEMPLATES = {
    'Positive': [
        "I absolutely love the {topic}! It's a game changer.",
        "Just got my hands on the new {topic} and I'm impressed.",
        "{topic} is the best thing to happen this year! #amazing",
        "Can't believe how good {topic} is. Highly recommend!",
        "The team behind {topic} did a fantastic job.",
        "Finally, {topic} is here and it does not disappoint.",
        "Everyone needs to check out {topic} ASAP.",
        "Investing in {topic} was the best decision ever.",
        "{topic} exceeds all expectations. 10/10.",
        "So happy with the results from {topic}!"
    ],
    'Negative': [
        "Disappointed with {topic}. Expected better.",
        "{topic} is a total waste of money. Avoid it.",
        "Why is everyone hyping {topic}? It's terrible.",
        "Had a horrible experience with {topic} today.",
        "{topic} keeps crashing and failing. Fix it!",
        "I regret buying {topic}. What a mess.",
        "The support for {topic} is non-existent.",
        "Honestly, {topic} is just a scam.",
        "Don't bother with {topic}, it's broken.",
        "I hate the new {topic} update. Ruined everything."
    ],
    'Neutral': [
        "Just saw the news about {topic}.",
        "Has anyone tried {topic} yet?",
        "Wondering if {topic} will be available in my region.",
        "The {topic} launch event starts in 1 hour.",
        "Reading the documentation for {topic}.",
        "{topic} seems interesting but I'll wait for reviews.",
        "Compare {topic} with the previous version.",
        "Here are the specs for {topic}.",
        "Thinking about getting {topic}.",
        "Updates regarding {topic} coming soon."
    ]
}

def generate_topic_tweets(topic: str, count: int = 50):
    """
    Generates synthetic tweets about a topic with varied sentiment.
    Simulates a 'live' fetch without needing Twitter API.
    """
    tweets = []
    
    # Random distribution strategy
    # 50% Pos, 30% Neg, 20% Neu (or random)
    distribution = ['Positive'] * 5 + ['Negative'] * 3 + ['Neutral'] * 2
    
    for _ in range(count):
        sentiment = random.choice(distribution)
        template = random.choice(TEMPLATES[sentiment])
        text = template.format(topic=topic)
        
        # Add random hashtags or variations
        if random.random() > 0.7:
            text += f" #{topic.replace(' ', '')}"
            
        # Simulate timestamp (Linear history over last 7 days)
        days_ago = random.randint(0, 6)
        hours_ago = random.randint(0, 23)
        timestamp = datetime.now() - timedelta(days=days_ago, hours=hours_ago)
        
        tweets.append({
            "text": text,
            "created_at": timestamp.isoformat()
        })
        
    # Sort by recent
    tweets.sort(key=lambda x: x['created_at'], reverse=True)
    return tweets
