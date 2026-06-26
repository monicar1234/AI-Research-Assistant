from fastapi import APIRouter

from app.services.embedding_service import create_embeddings
from app.services.chroma_service import search_chunks

router = APIRouter()


@router.get("/search")
def search(query: str):

    query_embedding = create_embeddings(
        [query]
    )[0]

    results = search_chunks(
        query_embedding
    )

    return results