from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI(title="Zap Flows AI Assist", version="0.1.0")

class ConversationSummaryRequest(BaseModel):
    messages: list[str]

class ExtractionRequest(BaseModel):
    text: str

@app.get('/health')
def health():
    return {"ok": True, "service": "ai-assist", "mode": "assistive-only"}

@app.post('/summaries/conversation')
def summarize_conversation(payload: ConversationSummaryRequest):
    joined = ' '.join(payload.messages).strip()
    return {
        "summary": joined[:240] + ('...' if len(joined) > 240 else ''),
        "next_actions": ["Revisar conversa", "Criar tarefa se houver pendência"],
        "warning": "Stub econômico para MVP; trocar por provedor LLM configurado."
    }

@app.post('/extract')
def extract_structured(payload: ExtractionRequest):
    return {"contacts": [], "tasks": [], "dates": [], "raw_preview": payload.text[:500]}

if __name__ == '__main__':
    import uvicorn
    uvicorn.run(app, host='0.0.0.0', port=8001)
