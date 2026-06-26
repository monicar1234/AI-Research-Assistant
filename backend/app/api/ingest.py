from fastapi import APIRouter

from app.services.pdf_service import extract_text_from_pdf
from app.services.chunk_service import chunk_text
from app.services.embedding_service import create_embeddings
from app.services.chroma_service import store_chunks

router = APIRouter()


@router.post("/ingest")
def ingest_document(filename: str):

    pdf_path = f"uploads/{filename}"

    text = extract_text_from_pdf(pdf_path)

    chunks = chunk_text(text)

    embeddings = create_embeddings(chunks)

    store_chunks(
        chunks,
        embeddings
    )

    return {
        "message": "Document ingested successfully",
        "total_chunks": len(chunks)
    }