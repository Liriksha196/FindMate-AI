"""
Ranking & Decision Agent.
Computes weighted composite match confidence, categorizes confidence levels,
and filters top candidates.
"""

from typing import List, Dict, Any
from models.schemas import MatchResult, ReportResponse


class RankingAgent:
    """
    Ranks candidates by composite confidence score and filters low-confidence noise.
    Weights:
        - Item Name: 40%
        - Location: 25%
        - Color: 20%
        - Description: 15%
    """

    WEIGHTS = {
        "name": 0.40,
        "location": 0.25,
        "color": 0.20,
        "description": 0.15,
    }

    MIN_THRESHOLD = 30  # Minimum percentage score to include

    @classmethod
    def rank_and_filter(
        cls,
        evaluated_candidates: List[Dict[str, Any]]
    ) -> List[MatchResult]:
        """
        Evaluates composite score for each candidate and returns sorted MatchResults.
        """
        results: List[MatchResult] = []

        for item in evaluated_candidates:
            candidate_dict = item["candidate"]
            breakdown = item["breakdown"]
            reasons = item["reasons"]

            # Calculate weighted composite score
            composite = 0.0
            for key, weight in cls.WEIGHTS.items():
                composite += breakdown.get(key, 0.0) * weight

            score = int(round(composite * 100))

            # Determine confidence tier
            if score >= 75:
                confidence = "High"
            elif score >= 50:
                confidence = "Moderate"
            else:
                confidence = "Low"

            if score >= cls.MIN_THRESHOLD:
                results.append(
                    MatchResult(
                        candidate_report=ReportResponse(**candidate_dict),
                        match_score=score,
                        confidence_level=confidence,
                        reasons=reasons,
                        breakdown=breakdown
                    )
                )

        # Sort descending by match score
        results.sort(key=lambda x: x.match_score, reverse=True)
        return results
