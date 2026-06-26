from fastapi import APIRouter
from app.services.pdf_service import extract_text_from_pdf

router = APIRouter()


@router.get("/extract-text")
def extract_text(filename: str):

    pdf_path = f"uploads/{filename}"

    text = extract_text_from_pdf(pdf_path)

    return {
        "filename": filename,
        "text": text[:5000]
    }