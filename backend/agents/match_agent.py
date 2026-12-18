"""
Matching Agent: Attribute and Contextual Similarity Comparison.
Analyzes similarities across item name, color, location, and description,
generating human-explainable reasons.
"""

import re
from difflib import SequenceMatcher
from typing import Dict, Any, List, Tuple, Optional


class MatchingAgent:
    """
    Specialized agent comparing a lost item with candidate found items.
    Generates explainable factor breakdowns and score components.
    """

    @staticmethod
    def _normalize(text: Optional[str]) -> str:
        if not text:
            return ""
        return re.sub(r"[^a-zA-Z0-9\s]", " ", text.lower()).strip()

    @staticmethod
    def _tokenize(text: Optional[str]) -> set:
        norm = MatchingAgent._normalize(text)
        return set(norm.split()) if norm else set()

    @staticmethod
    def _text_similarity(s1: str, s2: str) -> float:
        norm1 = MatchingAgent._normalize(s1)
        norm2 = MatchingAgent._normalize(s2)
        if not norm1 or not norm2:
            return 0.0
        if norm1 == norm2:
            return 1.0
        if norm1 in norm2 or norm2 in norm1:
            return 0.85
        return SequenceMatcher(None, norm1, norm2).ratio()

    @classmethod
    def compare(
        cls,
        lost: Dict[str, Any],
        candidate: Dict[str, Any]
    ) -> Tuple[Dict[str, float], List[str]]:
        """
        Compares lost report against a found candidate.
        Returns:
            breakdown: dictionary of scores per dimension (0.0 to 1.0)
            reasons: list of explainable bullet points
        """
        breakdown = {}
        reasons = []

        # 1. Item Name Comparison
        name_sim = cls._text_similarity(lost.get("item_name", ""), candidate.get("item_name", ""))
        lost_name_tokens = cls._tokenize(lost.get("item_name", ""))
        cand_name_tokens = cls._tokenize(candidate.get("item_name", ""))
        token_overlap = lost_name_tokens.intersection(cand_name_tokens)

        if token_overlap:
            name_sim = max(name_sim, 0.75)

        breakdown["name"] = round(name_sim, 2)
        if name_sim >= 0.85:
            reasons.append(f"Identical or near-identical item name: '{candidate.get('item_name')}'")
        elif name_sim >= 0.5:
            shared = ", ".join(token_overlap) if token_overlap else candidate.get("item_name", "")
            reasons.append(f"Matching item keywords: {shared}")

        # 2. Color Comparison
        lost_color = cls._normalize(lost.get("color", ""))
        cand_color = cls._normalize(candidate.get("color", ""))

        if not lost_color or not cand_color:
            color_sim = 0.5  # Neutral when color is unknown
            color_reason = "Color not specified on one or both items"
        elif lost_color == cand_color:
            color_sim = 1.0
            reasons.append(f"Identical color: {candidate.get('color')}")
        elif lost_color in cand_color or cand_color in lost_color:
            color_sim = 0.8
            reasons.append(f"Matching color shades: {lost.get('color')} / {candidate.get('color')}")
        else:
            color_sim = 0.0

        breakdown["color"] = round(color_sim, 2)

        # 3. Location Comparison
        lost_loc = cls._normalize(lost.get("location", ""))
        cand_loc = cls._normalize(candidate.get("location", ""))
        loc_tokens_lost = cls._tokenize(lost_loc)
        loc_tokens_cand = cls._tokenize(cand_loc)
        shared_loc = loc_tokens_lost.intersection(loc_tokens_cand)

        if lost_loc and cand_loc and (lost_loc == cand_loc or lost_loc in cand_loc or cand_loc in lost_loc):
            loc_sim = 1.0
            reasons.append(f"Same reported location: '{candidate.get('location')}'")
        elif shared_loc:
            loc_sim = 0.75
            reasons.append(f"Shared location area: {', '.join(shared_loc)}")
        else:
            loc_sim = SequenceMatcher(None, lost_loc, cand_loc).ratio()
            if loc_sim > 0.6:
                reasons.append(f"Similar location phrasing: '{candidate.get('location')}'")

        breakdown["location"] = round(loc_sim, 2)

        # 4. Description & Context Comparison
        lost_desc_tokens = cls._tokenize(lost.get("description", ""))
        cand_desc_tokens = cls._tokenize(candidate.get("description", ""))
        stopwords = {"the", "a", "an", "in", "on", "at", "to", "for", "with", "and", "is", "it", "my", "was"}
        keywords_lost = lost_desc_tokens - stopwords
        keywords_cand = cand_desc_tokens - stopwords
        shared_keywords = keywords_lost.intersection(keywords_cand)

        if keywords_lost and keywords_cand:
            desc_sim = len(shared_keywords) / max(1, len(keywords_lost))
            desc_sim = min(1.0, desc_sim)
        else:
            desc_sim = 0.2

        breakdown["description"] = round(desc_sim, 2)
        if shared_keywords:
            reasons.append(f"Key description terms matched: {', '.join(list(shared_keywords)[:4])}")

        return breakdown, reasons
