from fastapi import APIRouter

from app.services.pdf_service import extract_text_from_pdf
from app.services.chunk_service import chunk_text

router = APIRouter()


@router.get("/chunks")
def get_chunks(filename: str):

    pdf_path = f"uploads/{filename}"

    text = extract_text_from_pdf(pdf_path)

    chunks = chunk_text(text)

    return {
        "total_chunks": len(chunks),
        "chunks": chunks[:5]
    }