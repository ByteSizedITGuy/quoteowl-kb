---
title: Confirming selections and the Accept button
parent: What your client sees
nav_order: 13
group: accepting
description: Know the steps a client takes to accept, why the Accept button can be unavailable, and the reason the page shows.
---

# Confirming selections and the Accept button

A client accepts a quote under **Next Steps**, near the foot of the page. On a quote with choices there is one extra step first: the client confirms what they chose. This article explains the steps, and why the Accept button can be unavailable.

## The steps a client takes

1. The client reads the quote and makes any choices: optional items, quantities, options, optional sections, a term.
2. On a quote with choices, the client clicks **Confirm Configuration**.
3. The client ticks the agreement box.
4. The client clicks **Accept This Proposal**.
5. The client fills in the acceptance dialog and confirms. See [The acceptance dialog]({{ "/docs/client-experience/acceptance-dialog/" | relative_url }}).

## The Next Steps area

**Next Steps** shows:

- a summary of the totals;
- a count of items and the state of the configuration;
- the **Confirm Configuration** button, on a quote with choices;
- a panel with the sentence "Ready to move forward? Accept this proposal to kick off your project.", the agreement checkbox and the **Accept This Proposal** button.

On a computer the side panel has its own agreement checkbox and **Accept Proposal** button. On a phone the bottom bar has an **Accept Proposal** button. All three buttons do the same thing, and the two checkboxes stay in step with each other.

## Confirming selections

A quote has choices when it contains any of these:

- an optional item;
- an item with an adjustable quantity;
- a choose-one set;
- an optional section.

Such a quote shows the **Confirm Configuration** button, and the line beside the item count reads "Configuration pending". A quote with no choices has no button and reads "Standard configuration".

![Next Steps with Configuration pending, Confirm Configuration, the agreement box and a grey Accept button numbered 1 to 5]({{ "/assets/images/screenshots/client-experience/confirming-and-accepting/01-configuration-pending.png" | relative_url }}){: width="2720" height="1720" loading="lazy" }
*While 1 shows, the client clicks 2 and ticks 3. Until then 4 says why the Accept button, 5, stays grey.*
{: .qo-shot }

When the client clicks **Confirm Configuration**:

1. The button reads "Saving…" for a moment.
2. The button changes to **Configuration Saved ✓** and the status line reads "Custom configuration confirmed".
3. The totals are restated from the saved configuration. These are the figures the acceptance will record.

{: .important }
The client must confirm even if they changed nothing. Confirming is how the client's choices, including the ones you pre-selected, are recorded before acceptance.

### Changing something after confirming

If the client changes any choice after confirming, including the term, the confirmation is withdrawn. The button returns to **Confirm Configuration**, the status returns to "Configuration pending", and the client confirms again before accepting. This guarantees the accepted quote matches what was on screen.

### If confirming fails

- "Unable to save your configuration. Please check your connection and try again." The client's connection dropped, or the page could not reach your website. They can click the button again.
- A message that a newer version of the proposal has been sent. The page reloads after a few seconds and opens the newer version.

### A choice changed while saving
{% include beta.html since="1.22.56" %}

From version 1.22.56 the page can also say "Your selection changed while it was being saved. Please confirm it again." The client changed a choice in the instant the save was in progress. They click the button again.

## The agreement checkbox

The checkbox sentence depends on your terms and conditions setting:

| Your setting | The sentence |
|---|---|
| No terms | "I have reviewed and agree to accept this proposal." |
| Terms at a web address | "I have reviewed the Terms & Conditions and agree to accept this proposal." The words link to your address and open in a new tab. |
| Terms shown on the page | The same sentence. The words open the **Terms & Conditions** fold-out lower on the page and scroll to it. |

In the side panel the link is shortened to "T&C".

## Why the Accept button can be unavailable

The Accept buttons work only when both of these are true:

1. the configuration is confirmed, on a quote with choices; and
2. the agreement box is ticked.

![Next Steps with Configuration Saved, the ticked agreement box and both Accept buttons ready, numbered 1 to 4]({{ "/assets/images/screenshots/client-experience/confirming-and-accepting/02-ready-to-accept.png" | relative_url }}){: width="2720" height="1726" loading="lazy" }
*Once 1 shows and 2 is ticked, both Accept buttons are ready: 3 under Next Steps and 4 in the side panel.*
{: .qo-shot }

### The reason shown beside the button
{% include beta.html since="1.22.56" %}

When a client cannot accept yet, the page tells them why:

| What is missing | The reason shown |
|---|---|
| Configuration not confirmed | "Please confirm your configuration above before accepting." In the side panel: "Please confirm your configuration under Next Steps before accepting." |
| Agreement box not ticked | "Please tick the box above to confirm you have reviewed this proposal. Then you can accept it." |

The reason is shown beside the button all the time, with no click needed, and a button that is not ready is a neutral grey with a padlock. Once both conditions are met the reason disappears and the button takes your brand colour. After the client has scrolled through the whole quote, the ready button also pulses gently to draw the eye.

On the stable release a button that is not ready is greyed out and cannot be clicked. If a client on such a site says the Accept button does nothing, ask them to click **Confirm Configuration** and tick the agreement box.

## Other reasons a client cannot accept

| Situation | What the client sees |
|---|---|
| The quote is already accepted | The accepted page, with no Accept button |
| The quote has expired, been archived or been replaced by a newer version | A notice instead of the quote. See [How a client opens a quote]({{ "/docs/client-experience/opening-a-quote/" | relative_url }}). |
| A newer version was sent while the client had the page open | A message when they try to confirm or accept, then the page reloads onto the newer version |
| You are looking at your own preview | A banner, "Admin Preview Mode — acceptance controls are disabled", and controls that cannot be used |
| Someone opened the review link | A banner, "Review copy — acceptance is disabled" |

## Vendor-billed items

When the quote includes items a vendor bills directly, the acceptance panel adds: "Items marked as billed by a vendor are contracted directly between you and the vendor and are not part of this acceptance."

## Related

- [The acceptance dialog]({{ "/docs/client-experience/acceptance-dialog/" | relative_url }})
- [Right after acceptance]({{ "/docs/client-experience/after-acceptance/" | relative_url }})
- [Optional items and quantity changes]({{ "/docs/client-experience/optional-items-and-quantities/" | relative_url }})
- [Choose-one options, option cards and the comparison table]({{ "/docs/client-experience/choose-one-options/" | relative_url }})
- [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }})
- [The client cannot click Accept]({{ "/docs/troubleshooting/client-cannot-accept/" | relative_url }})
