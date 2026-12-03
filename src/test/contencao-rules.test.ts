import { readFileSync } from "node:fs";
import { createContext, runInContext } from "node:vm";
import { describe, expect, it } from "vitest";

const html = readFileSync("public/jogo/frankenstein.html", "utf8");
const match = /<script id="contencao-rules">([\s\S]*?)<\/script>/u.exec(html);
const ctx = createContext({});
runInContext(match?.[1] ?? "", ctx);
const run = (expr: string): string => String(runInContext(`String(${expr})`, ctx));
const R = "FrankensteinContencao";

describe("progressão do Capítulo 1", () => {
  it("tranca o Doutor só com ele dentro da cela e o jogador fora, junto à porta sul", () => {
    expect(run(`${R}.podeTrancarDoutor({x:14,z:20},{x:11.9,z:25})`)).toBe("true");
    expect(run(`${R}.podeTrancarDoutor({x:11.9,z:27},{x:11.9,z:25})`)).toBe("false");
    expect(run(`${R}.podeTrancarDoutor({x:14,z:20},{x:14,z:21})`)).toBe("false");
  });
  it("Isaac só é contido parado sobre a placa", () => {
    expect(run(`${R}.tentativaIsaac({x:13.8,z:52.5,st:'observe',on:true})`)).toBe("preso");
    expect(run(`${R}.tentativaIsaac({x:13.8,z:52.5,st:'patrol',on:true})`)).toBe("rapido");
    expect(run(`${R}.tentativaIsaac({x:13.8,z:52.5,st:'chase',on:true})`)).toBe("rapido");
    expect(run(`${R}.tentativaIsaac({x:11.9,z:46.5,st:'observe',on:true})`)).toBe("fora");
  });
  it("Gabinete e Capítulo 2 só depois de conter os dois", () => {
    expect(run(`${R}.gabineteLiberado({doutor:true,isaac:false})`)).toBe("false");
    expect(run(`${R}.gabineteLiberado({doutor:true,isaac:true})`)).toBe("true");
    expect(run(`${R}.cap2Pronto({doutor:true,isaac:true,chaves:['gab']})`)).toBe("false");
    expect(run(`${R}.cap2Pronto({doutor:true,isaac:true,chaves:['saida']})`)).toBe("true");
  });
});