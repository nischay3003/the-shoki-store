// Live preview in the content manager: shows a hamper or product the way its website card looks.
// `CMS`, `h` and `createClass` are provided by Decap.
(function () {
  // Keep in step with availabilityLabel in src/data/types.ts.
  var AVAILABILITY = {
    "in-stock": "Available",
    limited: "Limited stock",
    ask: "Ask for availability",
    "out-of-stock": "Currently unavailable",
  };

  function card(kind) {
    return createClass({
      render: function () {
        var entry = this.props.entry;
        var get = function (name) {
          return entry.getIn(["data", name]);
        };
        var image = get("image");
        var price = get("price");
        var hasPrice = typeof price === "number";
        var contents = get("contents");
        var lines = contents && contents.toJS ? contents.toJS() : [];
        // A list item may be plain text or an object with one value, depending on how it was typed.
        lines = lines
          .map(function (line) {
            return typeof line === "string" ? line : Object.values(line || {})[0];
          })
          .filter(Boolean);

        return h(
          "div",
          {},
          h("p", { className: "note" }, "How it looks on the website"),
          h(
            "div",
            { className: "card" },
            h(
              "div",
              { className: kind === "product" ? "photo square" : "photo" },
              image
                ? h("img", { src: this.props.getAsset(image).toString(), alt: get("imageAlt") || "" })
                : "No photo yet",
              get("isNew") ? h("span", { className: "new" }, "NEW") : null,
            ),
            get("brand") ? h("p", { className: "brand", style: { marginTop: 14 } }, get("brand")) : null,
            h("h1", {}, get("name") || "Name"),
            h(
              "p",
              {},
              h("b", {}, hasPrice ? "₹" + price.toLocaleString("en-IN") : "Price on WhatsApp"),
              " · " + (AVAILABILITY[get("availability")] || ""),
            ),
            get("description") ? h("p", {}, get("description")) : null,
            lines.length
              ? h(
                  "ul",
                  {},
                  lines.map(function (line, i) {
                    return h("li", { key: i }, line);
                  }),
                )
              : null,
            get("priceIsPlaceholder")
              ? h("p", { className: "warning" }, "This price is marked temporary. Add the real price before launch.")
              : null,
            get("placeholder")
              ? h("p", { className: "warning" }, "Sample entry: hidden from Google until you untick it.")
              : null,
          ),
        );
      },
    });
  }

  CMS.registerPreviewStyle(
    "https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@600;700&family=Montserrat:wght@400;600;700&display=swap",
  );
  CMS.registerPreviewStyle("/admin/preview.css");
  CMS.registerPreviewTemplate("hampers", card("hamper"));
  CMS.registerPreviewTemplate("products", card("product"));
})();
