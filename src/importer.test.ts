import { describe, expect, it } from "vitest";
import { parseFootballCsv } from "./importer";

const header = "name,age,position,club,overall,potential,value,wage,pace,shooting,passing,dribbling,defending,physical";
const row = ' "Smith, Jamie",19,ST,"Northbridge, FC",70,85,1000000,10000,80,75,60,70,30,65';

describe("football CSV importer", () => {
  it("supports quoted commas and escaped quotes", () => {
    const players = parseFootballCsv(header + "\n" + row);
    expect(players[0].name).toBe("Smith, Jamie");
    expect(players[0].club).toBe("Northbridge, FC");
  });
  it("rejects missing required columns", () => {
    expect(() => parseFootballCsv("name,age\nA,20")).toThrow("Missing CSV columns");
  });
  it("rejects invalid rating ranges with a row number", () => {
    expect(() => parseFootballCsv(header + "\nA,20,ST,Club,110,85,0,0,80,75,60,70,30,65")).toThrow("Row 2: overall");
  });
  it("normalises multiple positions", () => {
    const players = parseFootballCsv(header + "\nA,20,st| lw,Club,70,85,0,0,80,75,60,70,30,65");
    expect(players[0].position).toEqual(["ST", "LW"]);
  });
});
