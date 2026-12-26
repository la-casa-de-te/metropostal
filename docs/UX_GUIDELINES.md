# UX guidelines

- Use Gatsby Link for internal routes and buttons for actions. Give controls
  visible labels and preserve keyboard focus indicators.
- Give each page a descriptive title and one main heading. Nest section
  headings in reading order.
- Check navigation, long titles and footer wrapping on both sides of the
  700px breakpoint. At phone widths, check that the homepage inscription
  stays readable against the illustration.
- Test forms with the keyboard, empty input and long text. Make disabled
  states clear and explain how to recover from errors.
- Check a one-letter article title with a long date and enlarged text. Both
  should fit the viewport. Test the to-do list in two tabs and confirm that
  a stale edit warns the user and preserves the newer saved list.
- Describe meaningful images in context. Use empty alt text for decorative
  images and hide purely decorative symbols from assistive technology.
- Mark article text and card excerpts with their language. Keep English dates
  and navigation in English even inside Spanish articles.
- Reserve space for artwork during loading. Verify that inline images load at
  phone and desktop sizes. Associate video quotations with the player and
  check captions against the audio before publishing.
- After deleting a task, move focus to the next delete button, the previous
  one at the end of the list, or the new-task field when the list is empty.
  Simulate a failed initial read, add a task, then retry and verify that both
  stored and temporary tasks survive.
