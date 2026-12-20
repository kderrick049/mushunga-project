// Share images must be full https addresses; photos kept in the project's own library are
// site-relative, so those pages leave the tag out and hosting supplies a preview image.
export function createPageHead(title: string, description: string, image = "") {
  const shareImage = /^https:\/\//.test(image)
    ? [
        { property: "og:image", content: image },
        { name: "twitter:image", content: image },
      ]
    : [];
  return {
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      ...shareImage,
    ],
  };
}
