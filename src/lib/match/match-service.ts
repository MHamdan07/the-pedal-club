import { Match, MatchPlayerSlot, MatchTemplate } from "@/types";
import { siteConfig } from "@/lib/site-config";

export const DEFAULT_MATCH_TEMPLATE: MatchTemplate = {
  id: "tpl_default_whatsapp",
  name: "Standard WhatsApp Match Invitation",
  isDefault: true,
  availableVariables: [
    "{club_name}",
    "{match_title}",
    "{date}",
    "{start_time}",
    "{end_time}",
    "{court}",
    "{level}",
    "{match_type}",
    "{players}",
    "{player_count}",
    "{max_players}",
    "{join_url}",
  ],
  templateContent: `🎾 {match_title}

📅 {date} · {start_time}–{end_time}
📍 {court} · {club_name}
👥 Format: {match_type}
🏆 Level: {level}
💳 Payment: Pay at Venue

PLAYERS
{players}

👇 JOIN THIS MATCH:
{join_url}`,
  updatedAt: new Date().toISOString(),
};

/**
 * Generates a random, URL-safe 6-character public code for match links
 */
export function generatePublicMatchCode(): string {
  const chars = "abcdefghjkmnpqrstuvwxyz23456789ABCDEFGHJKLMNPQRSTUVWXYZ";
  let code = "";
  for (let i = 0; i < 6; i++) {
    code += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return code;
}

/**
 * Formats player list slots for sharing cards and WhatsApp messages
 * Output example:
 * 1. ✅ Burak Kaya (1176)
 * 2. ⚪ Available
 * 3. ✅ Feyza Haşhaş (1190)
 * 4. ⚪ Available
 */
export function formatPlayerSlotsForShare(slots: MatchPlayerSlot[], maxPlayers = 4): string {
  const lines: string[] = [];
  for (let i = 1; i <= maxPlayers; i++) {
    const slot = slots.find((s) => s.slotNumber === i);
    if (slot && slot.playerName && slot.status === "CONFIRMED") {
      const ratingTag = slot.playerRating ? ` (${slot.playerRating})` : "";
      lines.push(`${i}. ✅ ${slot.playerName}${ratingTag}`);
    } else {
      lines.push(`${i}. ⚪ Available`);
    }
  }
  return lines.join("\n");
}

/**
 * Generates shareable match invitation text based on a template
 */
export function generateMatchShareText(
  match: Match,
  template: MatchTemplate = DEFAULT_MATCH_TEMPLATE,
  baseUrl: string = typeof window !== "undefined" ? window.location.origin : "https://thepadelrange.com"
): string {
  const joinUrl = `${baseUrl}/matches/${match.publicCode}`;
  const confirmedPlayers = match.players.filter((p) => p.status === "CONFIRMED" && p.playerName);
  const formattedPlayers = formatPlayerSlotsForShare(match.players, match.maxPlayers);

  let text = template.templateContent || template.templateText || template.content || "";
  text = text.replace(/{club_name}/g, siteConfig.name);
  text = text.replace(/{match_title}/g, match.title || `MATCH AT ${siteConfig.name.toUpperCase()}`);
  text = text.replace(/{date}/g, match.date);
  text = text.replace(/{start_time}/g, match.startTime);
  text = text.replace(/{end_time}/g, match.endTime);
  text = text.replace(/{court}/g, match.courtName);
  text = text.replace(/{level}/g, match.levelName);
  text = text.replace(/{match_type}/g, match.matchType);
  text = text.replace(/{players}/g, formattedPlayers);
  text = text.replace(/{player_count}/g, String(confirmedPlayers.length));
  text = text.replace(/{max_players}/g, String(match.maxPlayers));
  text = text.replace(/{join_url}/g, joinUrl);

  return text;
}

/**
 * Generates direct WhatsApp share link
 */
export function getWhatsAppShareUrl(match: Match, template: MatchTemplate = DEFAULT_MATCH_TEMPLATE): string {
  const shareText = generateMatchShareText(match, template);
  return `https://api.whatsapp.com/send?text=${encodeURIComponent(shareText)}`;
}

/**
 * Checks for informational court conflicts.
 * Note: Phase 1 does NOT lock courts or reject creation; it provides a helpful advisory warning.
 */
export function checkCourtConflict(
  existingMatches: Match[],
  courtId: string,
  date: string,
  startTime: string,
  endTime: string,
  excludeMatchId?: string
): { hasConflict: boolean; conflictingMatch?: Match; message?: string } {
  const conflicting = existingMatches.find((m) => {
    if (excludeMatchId && m.id === excludeMatchId) return false;
    if (m.courtId !== courtId) return false;
    if (m.date !== date) return false;
    if (m.status === "CANCELLED") return false;

    // Check time overlap
    return (startTime < m.endTime && endTime > m.startTime);
  });

  if (conflicting) {
    return {
      hasConflict: true,
      conflictingMatch: conflicting,
      message: `Note: Another match ("${conflicting.title}") is already listed for ${conflicting.courtName} at ${conflicting.startTime}–${conflicting.endTime}. Match creation is still permitted, but please coordinate with club staff.`,
    };
  }

  return { hasConflict: false };
}
