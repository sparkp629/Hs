import json
import os
from pathlib import Path

from dotenv import load_dotenv
from openai import OpenAI

load_dotenv()

ROOT = Path(__file__).resolve().parent
CONTEXT_FILE = ROOT / "PROJECT_CONTEXT.md"
CHAT_FILE = ROOT / ".qwen_chat.json"

client = OpenAI(
    base_url="https://openrouter.ai/api/v1",
    api_key=os.environ["OPENROUTER_API_KEY"],
)

# Ancien contexte du projet
project_context = ""
if CONTEXT_FILE.exists():
    project_context = CONTEXT_FILE.read_text(
        encoding="utf-8",
        errors="ignore",
    )

# Conversation enregistrée avec Qwen
history = []
if CHAT_FILE.exists():
    try:
        history = json.loads(CHAT_FILE.read_text(encoding="utf-8"))
    except Exception:
        history = []

def save_history():
    CHAT_FILE.write_text(
        json.dumps(history, ensure_ascii=False, indent=2),
        encoding="utf-8",
    )

print("Discussion avec Qwen.")
print("Commandes : /quit pour quitter, /clear pour effacer la conversation.")

while True:
    question = input("\nVous > ").strip()

    if not question:
        continue

    if question == "/quit":
        break

    if question == "/clear":
        history.clear()
        save_history()
        print("Historique Qwen effacé.")
        continue

    history.append({
        "role": "user",
        "content": question,
    })

    messages = [
        {
            "role": "system",
            "content": (
                "Tu travailles sur ce projet informatique. "
                "Réponds en français et poursuis le travail à partir du contexte fourni."
            ),
        }
    ]

    if project_context:
        messages.append({
            "role": "system",
            "content": "Historique et contexte du projet :\n\n" + project_context,
        })

    # Envoie les 30 derniers messages de la discussion actuelle
    messages.extend(history[-30:])

    try:
        stream = client.chat.completions.create(
            model="qwen/qwen3.7-max",
            messages=messages,
            max_tokens=1000,
            stream=True,
        )

        print("\nQwen > ", end="", flush=True)
        answer = ""

        for chunk in stream:
            text = chunk.choices[0].delta.content or ""
            answer += text
            print(text, end="", flush=True)

        print()

        history.append({
            "role": "assistant",
            "content": answer,
        })
        save_history()

    except Exception as error:
        history.pop()
        print(f"\nErreur : {error}")

