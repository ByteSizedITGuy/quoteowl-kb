---
title: Accessibility and device support
parent: What your client sees
nav_order: 20
group: look
description: Know how the client quote page works on phones and with keyboards, screen readers, reduced motion and high contrast.
---

# Accessibility and device support

Your clients open quotes on whatever they have to hand, and some use a keyboard or a screen reader. This article describes how the quote page behaves across devices and assistive technology, as it is built today.

## Devices and browsers

The quote page is an ordinary web page. It needs a current web browser and nothing else: no app, no plug-in, no account.

| Screen | Layout |
|---|---|
| Computer, wide window | Three columns: the progress rail, the quote, and the side panel that stays in view |
| Tablet, phone or narrow window | One column, with the section buttons fixed at the top and a bar with the total and the Accept button fixed at the bottom |

On a phone, item cards and option cards are full width, a term pricing section shows the selected term as a simple list with a **Compare all terms** button, and Zoho Sign signing opens in a new tab.

{: .note }
The **Financials breakdown** window is opened from the side panel, so it is available on a computer and not in the phone layout. Every total it summarizes is still shown on the phone, in the page and in **View Summary**.

The quote page uses the fonts already on the client's device.

![Client quote page at phone width with the section buttons and the bottom bar marked]({{ "/assets/images/screenshots/client-experience/accessibility-and-devices/01-phone-layout.png" | relative_url }}){: width="2720" height="2250" loading="lazy" }
*On a phone the page is one column. 1 jumps between sections, 2 keeps the total and Accept Proposal in view.*
{: .qo-shot }

## Keyboard

Everything a client can do with a mouse can be done with a keyboard:

- **Tab** moves through the controls, and the control in focus shows a visible outline.
- Checkboxes and the optional-section switch work with **Space**. Buttons work with **Space** or **Enter**.
- Term cards and Single-Select item cards can be chosen with **Enter** or **Space**.
- **Escape** closes the acceptance dialog and the other pop-up windows on the page.

![Client quote page with the keyboard focus outline around one option and the Selected label on another, numbered 1 and 2]({{ "/assets/images/screenshots/client-experience/accessibility-and-devices/02-keyboard-focus.png" | relative_url }}){: width="2720" height="1535" loading="lazy" }
*1 is the dark outline around the item the keyboard is on. 2 shows the item that is still selected.*
{: .qo-shot }

### Focus in the acceptance dialog
{% include beta.html since="1.22.56" %}

From version 1.22.56 the acceptance dialog keeps the keyboard focus inside it while it is open.

### Choose-one sets with arrow keys
{% include beta.html since="1.22.56" %}

Option cards behave as one group of radio buttons: the arrow keys move between options and choose them. The comparison table works the same way.

## Screen readers

- The page is divided into labelled regions: the navigation, the quote, the summary panel and the footer.
- Sections, tables and dialogs have names, and table headers are marked as headers.
- When a total changes, the new total is announced. When the client switches an optional section, the page announces the section's name, whether it was added or removed, and the new total.
- Decorative icons are hidden from screen readers.

## Reduced motion

Items fade in as the client scrolls, and the ready Accept button pulses. When the client's device is set to reduce motion, these animations are switched off.

If the client's browser does not run the page's script at all, nothing is hidden waiting for an animation: the whole quote is visible. The client can read it but cannot make choices or accept without the script.

## Colour and contrast

- A selection is marked with a word, such as **Selected** or **Included**, as well as a colour.
- The light and dark themes are both available to every client. See [Light and dark mode]({{ "/docs/client-experience/light-and-dark-mode/" | relative_url }}).

### Contrast and high contrast mode
{% include beta.html since="1.22.56" %}

From version 1.22.56 what is selected or included is shown in one fixed green with a check mark and a word, so it never depends on colour alone or on your accent colour. An Accept button that is not ready is announced to screen readers together with the reason. Text contrast on money labels, savings, small badges, term cards and the **Accepted** marker meets the accessibility standard in both themes, your accent colour is darkened where it is used for text on white, and the switch and radio buttons stay visible in Windows High Contrast mode.

{: .tip }
Pick an accent colour with good contrast against white in your branding settings. The Accept button carries white text on your accent colour.

## What is not provided

- The page is in English. It has no language switch.
- There is no built-in text-size control. The page responds to the browser's own zoom.

## Related

- [A tour of the client quote page]({{ "/docs/client-experience/quote-page-tour/" | relative_url }})
- [Light and dark mode]({{ "/docs/client-experience/light-and-dark-mode/" | relative_url }})
- [Printing and the PDF]({{ "/docs/client-experience/printing-and-pdf/" | relative_url }})
- [Troubleshooting and FAQ]({{ "/docs/troubleshooting/" | relative_url }})
