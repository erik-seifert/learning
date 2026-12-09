export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("src/assets");
  eleventyConfig.addPassthroughCopy("src/h5p");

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

  eleventyConfig.addFilter("byKlasse", (items, klasse) =>
    (items || []).filter((item) => item.data.klasse === klasse)
  );

  eleventyConfig.addFilter("byFach", (items, klasse, fach) =>
    (items || []).filter(
      (item) => item.data.klasse === klasse && item.data.fach === fach
    )
  );

  eleventyConfig.addFilter("json", (value) => JSON.stringify(value ?? []));

  eleventyConfig.addFilter("kindLabel", (kind) => {
    switch (kind) {
      case "wiederholung":
        return "Wiederholungstest";
      case "klassenarbeit":
        return "Lern-Klassenarbeit";
      default:
        return "Lektion";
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
