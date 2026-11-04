# Collecting testimonials: step by step

## 1. Create the client's link
1. Open https://snasquare.com/#/request (type the `https://`).
2. Fill in the client's name, role and company.
3. Optional: write a short draft in their voice, e.g.
   "SNA Square delivered our workforce tracking in three weeks and the team stayed responsive."
4. Tap **Copy link**.

## 2. Send it to the client
Paste the link in WhatsApp with a line like:
"Hi Ravi, could you take 1 minute to review this and tap send? Edit it however you like."

## 3. What the client does
Opens the link, edits or rewrites the text, picks stars, taps **Send on WhatsApp** (or email),
then presses send in the message that opens.

## 4. You receive a message
It arrives on WhatsApp (+91 74839 84767) or at sna2care@gmail.com and looks like this:

    Testimonial for SNA Square
    {
      "name": "Ravi Kumar",
      "role": "Director",
      "company": "BIM Infotech",
      "rating": 5,
      "quote": "SNA Square delivered ..."
    }

## 5. Review and publish
1. Read it. Fix typos if needed. Ignore it if you do not want to publish it.
2. Open `src/data/testimonials.json`. It starts as `[]`.
3. Paste the `{ ... }` block between the brackets. For more than one, separate blocks with a comma:

       [
         { "name": "Ravi Kumar", "role": "Director", "company": "BIM Infotech", "rating": 5, "quote": "..." },
         { "name": "Asha Rao", "role": "", "company": "Vikas Pioneers", "rating": 5, "quote": "..." }
       ]

4. Deploy: `git add src/data/testimonials.json`, `git commit -m "add testimonial"`,
   `git push origin main`, then `npm run deploy`.
5. After a minute or two the "What our clients say" section appears on snasquare.com.
