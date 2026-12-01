import { describe, expect, it } from "vitest";
import { demoPlayers, parseCsv, presets, roleScore } from "./engine";

describe("football engine", () => {
  it("provides tactical presets", () => {
    expect(presets.length).toBeGreaterThanOrEqual(10);
  });
  it("scores a player higher in a natural position than an out-of-position role", () => {
    const player = demoPlayers.find(p => p.position.includes("ST"))!;
    expect(roleScore(player, "ST")).toBeGreaterThan(roleScore(player, "CB"));
  });
  it("imports a valid player CSV row", () => {
    const rows = parseCsv("name,age,position,club,overall,potential,value,wage,pace,shooting,passing,dribbling,defending,physical\nTest Player,19,ST,Demo FC,70,85,1000000,10000,80,75,60,70,30,65");
    expect(rows).toHaveLength(1);
    expect(rows[0].name).toBe("Test Player");
    expect(rows[0].position).toEqual(["ST"]);
  });
});
