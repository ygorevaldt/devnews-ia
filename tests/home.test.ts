import { describe, expect, inject, it } from "vitest";

describe("Páginas da aplicação", () => {
  const baseUrl = inject("baseUrl");

  it('GET / retorna 200 e mostra "Em Construção"', async () => {
    const response = await fetch(`${baseUrl}/`);
    const html = await response.text();

    expect(response.status).toBe(200);
    expect(html).toMatch(/em construção/i);
  });

  it("GET /rota-que-nao-existe retorna 404", async () => {
    const response = await fetch(`${baseUrl}/rota-que-nao-existe`);

    expect(response.status).toBe(404);
  });
});
