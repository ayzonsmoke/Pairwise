const { chromium } = require("playwright-core"),
  assert = require("node:assert/strict");
(async () => {
  const browser = await chromium.launch({ channel: "chrome", headless: true });
  try {
    const p = await browser.newPage({
      viewport: { width: 1360, height: 900 },
      colorScheme: "light",
      hasTouch: true,
    });
    const errors = [];
    p.on("pageerror", (e) => errors.push(e.message));
    p.setDefaultTimeout(3000);
    await p.goto(
      require("url").pathToFileURL(
        __dirname + "/" + (process.argv[2] || "index.html"),
      ).href,
    );
    const click = (s) => p.locator(s).first().click();
    await click("#theme");
    await click("#tableButton");
    await click("#plus");
    assert.equal(await p.innerText("#fit"), "150%");
    await click("#fit");
    assert(await p.evaluate(() => $("#sheet").naturalWidth > 1000));
    await p.screenshot({ path: ".test-pairtable.png" });
    await p.keyboard.press("Escape");
    assert(await p.isHidden("#tablePanel"));
    await p.reload();
    assert.equal(await p.getAttribute("html", "data-theme"), "dark");
    await p.screenshot({ path: ".test-pairdark.png" });
    const result = await p.evaluate(() => {
      let count = 0;
      for (const x of core) {
        builder(x);
        if ($("#drawing svg") || $("small") || slots.length || centre)
          throw Error("starter");
        for (const shape of projections(x))
          for (const sign of [-1, 1])
            for (let angle = 0; angle < 360; angle += 5) {
              const test = shape
                .map(({ a, t }) => ({
                  a: wrap(Math.round((angle + sign * a) / 5) * 5),
                  t,
                }))
                .reverse();
              const err = drawingError(x, x.a, test);
              if (err) throw Error(x.f + err);
              count++;
            }
        const a = reference(x);
        for (const invalid of [
          a.slice(1),
          a.map((v) => ({ ...v, a: 0 })),
          a.map((v) => ({ ...v, t: "l" })),
        ])
          if (!drawingError(x, x.a, invalid))
            throw Error(x.f + " false positive");
        setCentre(x.a);
        change(a);
        $("#bp").value = x.bp;
        $("#lp").value = x.lp;
        $("#shape").value = x.shape;
        $("#angle").value = x.angle;
        check();
        if (!won) throw Error(x.f);
      }
      builder(bank.find((x) => x.f === "NH₃"));
      streak = 0;
      score();
      return count;
    });
    console.log(result, "rotations and reflections");
    await click(".start button:last-child");
    await click("#check");
    assert.match(await p.innerText(".review"), /centre/);
    await click("#retry");
    await click('[title="Clear drawing"]');
    await click(".start button");
    async function point(angle, r = 130) {
      const box = await p.locator("#drawing svg").boundingBox();
      return [
        box.x +
          box.width / 2 +
          (Math.cos((angle * Math.PI) / 180) * r * box.width) / 430,
        box.y +
          box.height / 2 +
          (Math.sin((angle * Math.PI) / 180) * r * box.width) / 430,
      ];
    }
    async function place(t, a) {
      await click("[data-tool=" + t + "]");
      await p.mouse.click(...(await point(a)));
    }
    await place("s", 0);
    await place("b", 0);
    await click("#undo");
    await place("l", 270);
    await place("e", 270);
    await click("#undo");
    await place("s", 90);
    await click("#check");
    assert.match(await p.innerText(".review"), /Add a/);
    await p.screenshot({ path: ".test-pairreview.png" });
    await click("#retry");
    assert.equal(await p.evaluate(() => slots.length), 3);
    await place("w", 90);
    await place("d", 160);
    await p.mouse.move(...(await point(0)));
    await p.mouse.down();
    await p.mouse.move(...(await point(20)), { steps: 5 });
    await p.mouse.up();
    assert.deepEqual(
      await p.evaluate(() => slots.map((p) => p.a)),
      [20, 270, 90, 160],
    );
    for (const id of ["bp", "bp", "bp", "lp"])
      await click("#" + id + " + button");
    await p.selectOption("#shape", "Trigonal pyramidal");
    await p.selectOption("#angle", "107°");
    await click("text=Quiz");
    await click("nav button");
    assert.equal(await p.inputValue("#angle"), "107°");
    await p.screenshot({ path: ".test-pairbuilt.png" });
    await click("#check");
    await p.waitForSelector(".good");
    await click(".guide-link");
    for (const width of [1360, 800, 375, 320]) {
      await p.setViewportSize({width, height: 850});
      for (let theme=0; theme<2; theme++) {
        await p.locator(".guide-intro img").evaluate(img=>img.decode());
        assert(await p.evaluate(()=>document.body.scrollWidth<=innerWidth));
        assert(await p.locator(".guide-intro img").evaluate(img=>img.naturalWidth>0 && Math.abs(img.clientWidth - 3*img.clientHeight)<3));
        if (width===1360 || width===375)
          await p.screenshot({path: ".test-banner-"+width+"-"+theme+".png",clip:{x:0,y:0,width,height:450}});
        await click("#theme");
      }
    }
    await p.setViewportSize({width:1360,height:900});
    await click("nav button");
    assert.equal(await p.locator(".guide-link").count(),1);
    await click("#check");
    const hints = await p.evaluate(() =>
      bank.filter((item) => item.n === 6).map((item) => [item.bp, sixRegionHint(item.lp)]),
    );
    assert.deepEqual([...new Set(hints.map(([bonds]) => bonds))].sort(), [2, 3, 4, 5, 6]);
    for (const [bonds, text] of hints)
      assert.match(text, { 2: /four lone pairs/, 3: /a third perpendicular/, 4: /two lone pairs opposite/, 5: /opposite the apical bond/, 6: /six directions for bonds/ }[bonds]);
    await click(".hint");
    await click("summary");
    await click(".close");
    await click(".foot button");
    await click(".close");
    await click(".outline");
    await click(".species");
    await click(".choices button");
    await click("#theme");
    await p.setViewportSize({ width: 375, height: 780 });
    await p.screenshot({ path: ".test-pairmobile.png" });
    await click("#tableButton");
    await click("#plus");
    await click("#dismiss");
    await click("#check");
    assert(await p.isVisible(".comparison"));
    await click("#retry");
    const height = await p.locator(".board").boundingBox();
    await p.locator(".start button").first().tap();
    assert(
      Math.abs(
        height.height - (await p.locator(".board").boundingBox()).height,
      ) < 1,
    );
    await p.touchscreen.tap(...(await point(0)));
    await p.focus("#drawing");
    await p.keyboard.press("ArrowRight");
    await p.keyboard.press("Enter");
    assert.equal(await p.evaluate(() => slots.length), 2);
    await click("text=Shape guide");
    assert.equal(await p.locator("article").count(), 15);
    await click("#explore button");
    await click("#explore .count:last-child button:last-child");
    assert.match(await p.innerText("#explore"), /104.5/);
    await click("article button");
    assert(await p.locator(".start").count());
    await click("text=Quiz");
    for (let i = 0; i < 12; i++) {
      await click(".answers button");
      await click("#feedback button");
    }
    assert.equal(await p.evaluate(() => document.body.scrollWidth), 375);
    await click("#theme");
    await click("text=Shape guide");
    await p.locator("article button").first().click();
    await p.locator(".start button").first().tap();
    await p.evaluate(() => window.scrollTo(0, 0));
    await p.touchscreen.tap(...(await point(0)));
    await p.touchscreen.tap(...(await point(180)));
    assert.equal(await p.evaluate(() => drawingError(m, centre, slots)), "");
    await click("#check");
    assert.match(await p.innerText(".review"), /drawing is correct/);
    await click("#retry");
    assert.deepEqual(errors, []);
    console.log("Passed");
  } finally {
    await browser.close();
  }
})();
