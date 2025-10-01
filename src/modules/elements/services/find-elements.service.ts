import puppeteer from "puppeteer";
import { PrismaClient } from "../../../../generated/prisma";

export class FindElementsService {
  private _prisma: PrismaClient;

  constructor() {
    this._prisma = new PrismaClient();
  }

  async findAndSave(user_id: number) {
    const browser = await puppeteer.launch({ headless: false });
    const page = await browser.newPage();

    // Vai até a página alvo
    await page.goto("https://www.pokexgames.com//", {
      waitUntil: "networkidle2",
    });

    // Executa script dentro da página para extrair dados
    const elements = await page.evaluate(() => {
      return Array.from(
        document.querySelectorAll(
          ".f-lang-custom.text-custom-shadow.text-light.btn-clan-text"
        )
      ).map((element) => element.textContent?.trim() || "");
    });

    await browser.close();

    const createdElements = await this._prisma.elements.createMany({
      data: elements.map((name) => ({
        name,
        userId: user_id,
      })),
      skipDuplicates: true,
    });


    return createdElements;
  }
}
