from fastapi import FastAPI, Request
from fastapi.staticfiles import StaticFiles
from fastapi.templating import Jinja2Templates

from app.api.upload import router as upload_router
from app.api.document import router as document_router
from app.api.chunk import router as chunk_router
from app.api.ingest import router as ingest_router
from app.api.search import router as search_router

app = FastAPI(
    title="AI Research Assistant",
    version="1.0.0"
)

app.mount("/static", StaticFiles(directory="app/static"), name="static")

templates = Jinja2Templates(directory="app/templates")

app.include_router(upload_router)
app.include_router(document_router)
app.include_router(chunk_router)
app.include_router(ingest_router)
app.include_router(search_router)


@app.get("/")
def home(request: Request):
    return templates.TemplateResponse(
        request=request,
        name="index.html"
    )

@app.get("/search-page")
def search_page(request: Request):

    return templates.TemplateResponse(
        request=request,
        name="search.html"
    )