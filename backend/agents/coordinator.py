"""
Coordinator Agent: Orchestrates the FindMate AI multi-agent matching pipeline.
Chains:
    Target Lost Item -> SearchAgent (Retrieval) -> MatchAgent (Comparison)
    -> RankingAgent (Decision & Ranking) -> Structured MatchResponse.
"""

from datetime import datetime
from typing import Optional
from services import report_service
from agents.search_agent import SearchAgent
from agents.match_agent import MatchingAgent
from agents.ranking_agent import RankingAgent
from models.schemas import MatchResponse, ReportResponse


class CoordinatorAgent:
    """
    Master orchestrator managing subagent workflow execution.
    """

    @classmethod
    def run_matching_pipeline(cls, lost_report_id: int) -> Optional[MatchResponse]:
        """
        Executes the end-to-end matching workflow for a specific lost item report.
        """
        # 1. Retrieve the target lost report
        lost_report = report_service.get_report_by_id(lost_report_id)
        if not lost_report:
            return None

        lost_dict = lost_report.model_dump()

        # 2. Search Agent retrieves candidate found reports
        candidates = SearchAgent.retrieve_candidates(lost_item_name=lost_report.item_name)

        # 3. Matching Agent evaluates each candidate
        evaluated = []
        for cand in candidates:
            breakdown, reasons = MatchingAgent.compare(lost_dict, cand)
            evaluated.append({
                "candidate": cand,
                "breakdown": breakdown,
                "reasons": reasons
            })

        # 4. Ranking Agent sorts and filters matches
        ranked_matches = RankingAgent.rank_and_filter(evaluated)

        # 5. Format explainable summary
        total_found = len(ranked_matches)
        summary = (
            f"Analyzed {len(candidates)} candidate report(s). "
            f"Identified {total_found} potential match(es) above confidence threshold."
        )

        return MatchResponse(
            lost_report=lost_report,
            total_candidates_searched=len(candidates),
            matches=ranked_matches,
            generated_at=datetime.utcnow().strftime("%Y-%m-%d %H:%M:%S UTC"),
            summary=summary
        )
