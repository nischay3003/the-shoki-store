// Content manager configuration (Decap CMS). See docs/SETUP-CMS.md.
//
// ONE-TIME SETUP: set GITHUB_REPO below to "your-github-username/your-repo-name".

var GITHUB_REPO = "REPLACE-WITH-GITHUB-USER/REPLACE-WITH-REPO-NAME";
var GITHUB_BRANCH = "main";
var IS_LOCAL = ["localhost", "127.0.0.1"].indexOf(window.location.hostname) !== -1;

// Keep these lists in step with src/data/categories.ts and src/data/collections.ts.
var CATEGORIES = [
  { label: "Chocolates", value: "chocolates" },
  { label: "Namkeen & chips", value: "snacks" },
  { label: "Imported snacks", value: "imported-snacks" },
  { label: "Cookies & biscuits", value: "cookies-biscuits" },
  { label: "Beverages", value: "beverages" },
  { label: "Nuts", value: "nuts" },
  { label: "Seasonal", value: "seasonal" },
];
var MOODS_AND_OCCASIONS = [
  { label: "Mood: Movie Night", value: "movie-night" },
  { label: "Mood: Chai Pe Charcha", value: "chai-pe-charcha" },
  { label: "Mood: Picnic Fiesta", value: "picnic-fiesta" },
  { label: "Mood: Coffee & Chocolate", value: "coffee-and-chocolate" },
  { label: "Mood: Sweet & Spicy", value: "sweet-and-spicy" },
  { label: "Occasion: Birthday", value: "birthday" },
  { label: "Occasion: Anniversary", value: "anniversary" },
];
var AVAILABILITY = [
  { label: "Available", value: "in-stock" },
  { label: "Limited stock", value: "limited" },
  { label: "Ask for availability", value: "ask" },
  { label: "Currently unavailable", value: "out-of-stock" },
];

var commonItemFields = [
  { label: "Name", name: "name", widget: "string" },
  {
    label: "Photo",
    name: "image",
    widget: "image",
    required: false,
    hint: "A real photo of the item. Keep it under 3 MB (a phone photo is fine).",
  },
  {
    label: "Photo description",
    name: "imageAlt",
    widget: "string",
    required: false,
    hint: "A short description for people who cannot see the photo, e.g. 'Lilac basket with snacks'.",
  },
  {
    label: "Price (₹)",
    name: "price",
    widget: "number",
    value_type: "int",
    min: 0,
    required: false,
    hint: "Leave empty to show 'Price on WhatsApp'.",
  },
  {
    label: "Price is temporary",
    name: "priceIsPlaceholder",
    widget: "boolean",
    default: false,
    required: false,
    hint: "Tick if the price is only a stand-in. It must be unticked before launch.",
  },
  { label: "Availability", name: "availability", widget: "select", options: AVAILABILITY, default: "ask" },
  {
    label: "Moods & occasions",
    name: "collections",
    widget: "select",
    multiple: true,
    options: MOODS_AND_OCCASIONS,
    required: false,
    default: [],
  },
  { label: "Description", name: "description", widget: "text", required: false },
  {
    label: "Sort position",
    name: "order",
    widget: "number",
    value_type: "int",
    required: false,
    hint: "Optional. Smaller numbers appear first.",
  },
];

window.SHOKI_CMS_CONFIG = {
  load_config_file: false,
  // On your own computer (localhost) the editor talks to `npx decap-server` and needs no login.
  // On the real website it always uses GitHub.
  backend: IS_LOCAL
    ? { name: "proxy", proxy_url: "http://localhost:8081/api/v1", branch: GITHUB_BRANCH }
    : {
        name: "github",
        repo: GITHUB_REPO,
        branch: GITHUB_BRANCH,
        base_url: window.location.origin,
        auth_endpoint: "api/auth",
      },
  publish_mode: "simple",
  media_folder: "public/images/uploads",
  public_folder: "/images/uploads",
  locale: "en",
  logo: { src: "/images/brand/wordmark.png", show_in_header: true },
  collections: [
    {
      name: "hampers",
      label: "Hampers",
      label_singular: "Hamper",
      folder: "src/content/hampers",
      create: true,
      extension: "json",
      format: "json",
      identifier_field: "name",
      slug: "{{slug}}",
      summary: "{{name}}  ·  ₹{{price}}",
      sortable_fields: ["name", "price"],
      fields: commonItemFields.concat([
        { label: "Show on homepage", name: "featured", widget: "boolean", default: false, required: false },
        {
          label: "What's inside",
          name: "contents",
          widget: "list",
          required: false,
          hint: "One item per line, e.g. 'Lay's Magic Masala'.",
        },
      ]),
    },
    {
      name: "products",
      label: "Products",
      label_singular: "Product",
      folder: "src/content/products",
      create: true,
      extension: "json",
      format: "json",
      identifier_field: "name",
      slug: "{{slug}}",
      summary: "{{name}}",
      sortable_fields: ["name", "price"],
      view_filters: CATEGORIES.map(function (c) {
        return { label: c.label, field: "category", pattern: "^" + c.value + "$" };
      }),
      view_groups: [{ label: "Category", field: "category" }],
      fields: [
        commonItemFields[0],
        { label: "Category", name: "category", widget: "select", options: CATEGORIES },
        { label: "Brand", name: "brand", widget: "string", required: false },
        { label: "Country of origin", name: "country", widget: "string", required: false, hint: "Only if you are sure." },
      ]
        .concat(commonItemFields.slice(1))
        .concat([
          { label: "Show as NEW", name: "isNew", widget: "boolean", default: false, required: false },
          {
            label: "Sample entry",
            name: "placeholder",
            widget: "boolean",
            default: false,
            required: false,
            hint: "Tick for made-up/example products. They are hidden from Google until unticked.",
          },
        ]),
    },
    {
      name: "settings",
      label: "Shop details & pages",
      files: [
        {
          name: "site",
          label: "Shop details",
          file: "src/content/site.json",
          format: "json",
          fields: [
            { label: "Phone number for calls", name: "phone", widget: "string", pattern: ["^\\d{10}$", "Enter 10 digits, e.g. 9817326281"], hint: "10 digits, without +91" },
            { label: "WhatsApp number", name: "whatsappNumber", widget: "string", hint: "Digits only with country code, e.g. 919817326281" },
            { label: "Instagram handle (no @)", name: "instagramHandle", widget: "string" },
            { label: "Address", name: "address", widget: "text" },
            { label: "Opening hours", name: "hours", widget: "string" },
            { label: "Opens at (24-hour, e.g. 08:00)", name: "openTime", widget: "string", pattern: ["^([01]\\d|2[0-3]):[0-5]\\d$", "Use 24-hour time like 08:00"], hint: "Used for the Open now badge" },
            { label: "Closes at (24-hour, e.g. 23:00)", name: "closeTime", widget: "string", pattern: ["^([01]\\d|2[0-3]):[0-5]\\d$", "Use 24-hour time like 23:00"], hint: "Used for the Open now badge" },
            { label: "Shop is closed right now (holiday or break)", name: "closedNow", widget: "boolean", required: false, default: false, hint: "Switch on to show Closed. Switch off when you reopen." },
            { label: "Google Maps link", name: "mapsUrl", widget: "string" },
            { label: "Map search (business name and area)", name: "mapSearch", widget: "string" },
            {
              label: "Shop location",
              name: "coordinates",
              widget: "object",
              fields: [
                { label: "Latitude", name: "lat", widget: "number", value_type: "float" },
                { label: "Longitude", name: "lng", widget: "number", value_type: "float" },
              ],
            },
            {
              label: "Festival right now",
              name: "activeFestival",
              widget: "string",
              required: false,
              hint: "e.g. Diwali. Shows on the Discover page. Leave empty for none.",
            },
          ],
        },
        {
          name: "about",
          label: "About page",
          file: "src/content/about.json",
          format: "json",
          fields: [
            { label: "Headline", name: "headline", widget: "string" },
            { label: "Introduction", name: "intro", widget: "text" },
            { label: "Story paragraphs", name: "story", widget: "list", field: { label: "Paragraph", name: "paragraph", widget: "text" } },
            {
              label: "Three highlights",
              name: "pillars",
              widget: "list",
              fields: [
                { label: "Title", name: "title", widget: "string" },
                { label: "Text", name: "text", widget: "text" },
              ],
            },
          ],
        },
        {
          name: "instagram",
          label: "Instagram posts (homepage)",
          file: "src/content/instagram.json",
          format: "json",
          fields: [
            {
              label: "Posts",
              name: "posts",
              widget: "list",
              max: 6,
              fields: [
                { label: "Link to the post", name: "href", widget: "string", required: false },
                { label: "Picture", name: "image", widget: "image", required: false },
                { label: "Description", name: "alt", widget: "string" },
              ],
            },
          ],
        },
      ],
    },
  ],
};
