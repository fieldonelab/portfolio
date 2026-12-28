// 필드원랩 포트폴리오 — Eleventy 설정.
// PATH_PREFIX: 주소 앞머리. 맞춤 주소(portfolio.fieldonelab.com)면 "/", 저장소 주소(…github.io/portfolio/)면 "/portfolio/".
export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/assets": "assets" });
  eleventyConfig.addPassthroughCopy({ "src/CNAME": "CNAME", "src/robots.txt": "robots.txt" });
  return {
    dir: { input: "src", output: "_site", includes: "_includes", data: "_data" },
    pathPrefix: process.env.PATH_PREFIX || "/",
    markdownTemplateEngine: "njk",
    htmlTemplateEngine: "njk",
  };
}
