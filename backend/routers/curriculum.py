from fastapi import APIRouter, HTTPException
from .. import data

router = APIRouter(prefix="/curriculum", tags=["curriculum"])


@router.get("/")
def get_curriculum():
    return data.CURRICULUM


@router.get("/industries")
def get_industries():
    return data.INDUSTRIES


@router.get("/project-template/{phase_id}/{industry_id}")
def get_project_template(phase_id: str, industry_id: str):
    # Find phase
    phase = None
    for year in data.CURRICULUM:
        for p in year["phases"]:
            if p["id"] == phase_id:
                phase = p
                break
        if phase:
            break

    if not phase:
        raise HTTPException(status_code=404, detail="Phase not found")

    template = phase.get("projectTemplate")
    if not template:
        raise HTTPException(status_code=404, detail="Template not found")

    adaptation = template["industryAdaptation"].get(industry_id)
    if not adaptation:
        adaptation = template["industryAdaptation"].get("default")

    return {
        "title": template["title"],
        "desc": template["desc"],
        "adaptation": adaptation,
    }
