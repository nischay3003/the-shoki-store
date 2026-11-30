# How to update your website

You never need to touch code. There are two tools, one for each job.

| I want to… | Use |
|---|---|
| Mark something available / limited / out of stock | **Google Sheet** |
| Change a price | **Google Sheet** |
| Show or remove the "NEW" tag | **Google Sheet** |
| Hide an item for a while | **Google Sheet** |
| Add a new product or hamper (with photo) | **Admin page** |
| Change a name, photo, description or what's inside a hamper | **Admin page** |
| Change opening hours, phone number, About text, Instagram posts | **Admin page** |
| Show "Closed right now" on a holiday or break | **Admin page** → Shop details → switch on "Shop is closed right now" (switch it off when you reopen) |

Changes go live about **2 to 3 minutes** after you save. The website rebuilds itself.

---

## 1. The Google Sheet (quick changes, works on your phone)

Open the sheet "Shoki Store: availability" in the Google Sheets app. One row per item.

| Column | What to type |
|---|---|
| **slug** | The item's code name. Already filled in. Don't change it. |
| **availability** | `available`, `limited`, `ask` or `out of stock` |
| **price** | A number like `230`. Leave empty to keep the price as it is. Type `-` to remove the price ("Price on WhatsApp"). |
| **new** | `yes` to show the NEW tag, `no` to remove it |
| **hide** | `yes` to hide the item from the website. Delete the word to show it again. |

Rules of thumb:
- **Empty means "no change".** Only fill in what you want to change.
- The **name** column is just for you. The website ignores it.
- A new product added in the admin page needs a new row here only if you want to change it from the sheet later. Copy its slug from the admin page.
- If you type something the website doesn't understand (for example "sometimes"), that cell is ignored. Nothing breaks.

## 2. The Admin page (adding and editing)

1. Go to **yourwebsite.com/admin**
2. Click **Login with GitHub** and sign in with the account you were invited with.
3. You will see three sections on the left:
   - **Hampers**
   - **Products**
   - **Shop details & pages** (opening hours, phone, About text, Instagram posts)

### Add a product
1. **Products → + Product**
2. Fill in:
   - **Name** and **Category** (required)
   - **Photo**: click *Choose an image* and upload. A phone photo is fine. Please keep it **under 3 MB**.
   - **Photo description**: a few words, e.g. "Red pack of Lay's Magic Masala".
   - **Price**: leave empty to show "Price on WhatsApp".
   - **Availability**
3. Click **Publish → Publish now**.

The product appears on the Store page, in its category, and in search.

### Edit or remove a product
Open it from the list, change what you need, then **Publish → Publish now**. To remove it completely, open it and click **Delete entry**.

### Add a hamper
**Hampers → + Hamper**. Same idea. Use **What's inside** to list the contents, one item per line. Tick **Show on homepage** to feature it.

### Honest labels
- **Sample entry** (products): tick this for example/made-up items. They stay hidden from Google until you untick it.
- **Price is temporary** (hampers and products): tick this if the price is only a stand-in.

## Good to know
- Only people you invite can use the admin page.
- Never copy photos from Blinkit, Amazon or other shops. Use your own photos or the brand's official ones.
- If something looks wrong after publishing, open the item again and fix it. Everything you change is saved with history, so nothing is lost.
- Stuck? Message the person who set this up.
