export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/h5p");
  eleventyConfig.ignores.add("src/h5p/**");

  const sortByOrder = (a, b) => (a.data.order ?? 999) - (b.data.order ?? 999);

  eleventyConfig.addCollection("klassen", (api) =>
    api.getFilteredByTag("klasse").sort(sortByOrder)
  );

  eleventyConfig.addCollection("faecher", (api) =>
    api.getFilteredByTag("fach").sort(sortByOrder)
  );

  eleventyConfig.addCollection("themen", (api) =>
    api.getFilteredByTag("thema").sort(sortByOrder)
  );

  eleventyConfig.addCollection("einheiten", (api) =>
    api.getFilteredByTag("einheit").sort(sortByOrder)
  );

  eleventyConfig.addFilter("byKlasse", (items, klasse) =>
    (items || []).filter((item) => item.data.klasse === klasse)
  );

  eleventyConfig.addFilter("byFach", (items, klasse, fach) =>
    (items || []).filter(
      (item) => item.data.klasse === klasse && item.data.fach === fach
    )
  );

  eleventyConfig.addFilter("byThema", (items, klasse, fach, thema) =>
    (items || []).filter(
      (item) =>
        item.data.klasse === klasse &&
        item.data.fach === fach &&
        item.data.thema === thema
    )
  );

  eleventyConfig.addFilter("byKind", (items, kind) =>
    (items || []).filter((item) => (item.data.kind || "kurs") === kind)
  );

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value ?? []));

  eleventyConfig.addFilter("kindLabel", (kind) => {
    switch (kind) {
      case "wiederholung":
        return "Übungen (alle Kurse)";
      case "klassenarbeit":
        return "Klassenarbeit";
      default:
        return "Kurs";
    }
  });

  return {
    dir: {
      input: "src",
      output: "_site",
      includes: "_includes",
    },
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
