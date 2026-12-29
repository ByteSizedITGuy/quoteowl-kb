---
title: ROI blocks
parent: Building and sending quotes
nav_order: 24
group: content
description: Show the client what a risk costs them each year, and how your quote compares, with ROI blocks built from eight scenario types.
---

# ROI blocks

An ROI block puts a number on a problem your quote solves: what downtime, a breach, lost productivity or ageing hardware costs the client each year. QuoteOwl adds the blocks up and compares them with the price of your quote, so the client sees the investment next to the exposure.

Use ROI blocks when the client is weighing your price against doing nothing.

## Add an ROI block

1. Save the quote if it is brand new. ROI blocks can be added and edited while the quote is a draft.
2. In **Quote Settings & Enhancements**, open **ROI Calculator**.
3. Click **Add ROI Block**.
4. Pick a scenario.

   ![ROI Calculator open in a draft quote with the Add ROI Block button and the list of scenarios numbered]({{ "/assets/images/screenshots/quotes/roi-blocks/01-add-roi-block.png" | relative_url }}){: width="2720" height="2203" loading="lazy" }
   *1 opens ROI Calculator, 2 is Add ROI Block, 3 is the list of scenarios.*
   {: .qo-shot }

5. Fill in the figures. Hover over a field's label for guidance on where to find the number, and open **Industry benchmarks** for typical values.
6. The block shows its formula and the annual cost as you type.

![Two filled ROI blocks with a green ROI Summary below, with the formula, benchmarks, yearly cost and summary numbered]({{ "/assets/images/screenshots/quotes/roi-blocks/02-roi-block-and-summary.png" | relative_url }}){: width="2720" height="2617" loading="lazy" }
*1 moves or deletes a block, 2 is the formula, 3 the industry benchmarks, 4 the yearly cost, 5 the ROI Summary that compares the costs with your price.*
{: .qo-shot }

Add as many blocks as you need. Use **Move up** and **Move down** to order them and **Delete block** to remove one.

## Scenario types

| Scenario | What it measures | Inputs | Annual cost |
|---|---|---|---|
| **Downtime Cost** | Risk from unplanned outages | Hourly Revenue ($), Avg Downtime (hours), Incidents/Year | Hourly revenue × hours × incidents |
| **Breach Risk** | Exposure from data breaches | Records at Risk (#), Cost per Record ($), Breach Probability (%) | Records × cost per record × probability |
| **Productivity Loss** | IT-related productivity impact | Affected Employees (#), Hours Lost/Week, Avg Hourly Cost ($) | Employees × hours per week × 52 × hourly cost |
| **In-House IT Cost** | A full-time IT employee compared with managed services | Annual Salary ($), Benefits (%), Training/Certs ($/yr), Tools & Licenses ($/yr) | Salary × (1 + benefits %) + training + tools |
| **Compliance Risk** | Regulatory penalties | Avg Fine Amount ($), Violations/Year, Audit Probability (%) | Fine × violations × probability |
| **Tech Refresh Cost** | Hardware lifecycle cost | Device Count (#), Avg Device Cost ($), Refresh Cycle (years) | Devices × device cost ÷ cycle |
| **RPO/RTO Cost** | Backup and disaster recovery, current against proposed | Current and proposed RPO and RTO (hours), Hourly Revenue ($), Hourly Labor Cost ($), Employees Affected (#), Incidents/Year | See below |
| **Custom** | Any risk you define | Title, Description, Annual Risk Cost ($) | The figure you enter |

### Worked examples

**Downtime Cost.** Hourly revenue $800.00, average downtime 4 hours, 3 incidents a year: $800.00 × 4 × 3 = **$9,600.00 a year**.

**Productivity Loss.** 20 employees losing 1.5 hours a week at $35.00 an hour: 20 × 1.5 × 52 × $35.00 = **$54,600.00 a year**.

**Tech Refresh Cost.** 40 devices at $1,200.00 on a 4-year cycle: 40 × $1,200.00 ÷ 4 = **$12,000.00 a year**.

### The RPO/RTO scenario

This one compares the client's current backup with what you are proposing. RPO is how many hours of data could be lost; RTO is how many hours it takes to be working again.

For each of the two (current and proposed):

(RPO hours × hourly revenue) + (RTO hours × (hourly revenue + hourly labor cost × employees affected)), all multiplied by incidents per year.

Example: hourly revenue $500.00, hourly labor cost $30.00, 10 employees affected, 2 incidents a year.

- Current, RPO 24 and RTO 8: (24 × $500.00 + 8 × ($500.00 + $300.00)) × 2 = **$36,800.00 a year**
- Proposed, RPO 1 and RTO 1: (1 × $500.00 + 1 × $800.00) × 2 = **$2,600.00 a year**

The block shows both figures, the percentage reduction (about 93%) and the saving ($34,200.00 a year). The current cost is the figure that counts toward the summary below.

## The ROI Summary

When a quote has ROI blocks, QuoteOwl shows an **ROI Summary**:

| Figure | How it is worked out |
|---|---|
| **Total Annual Exposure** | The annual cost of all the blocks added together |
| **Your Investment** | The quote's monthly total × 12, plus its one-time total |
| **Net Annual Savings** | Exposure minus investment |
| **ROI** | Net savings ÷ investment, as a percentage |
| **Payback Period** | Investment ÷ (exposure ÷ 12), in months |

Example: blocks totalling $66,600.00 a year, on a quote of $2,500.00 a month plus $3,000.00 one-time.

- Investment: $2,500.00 × 12 + $3,000.00 = $33,000.00
- Net annual savings: $66,600.00 − $33,000.00 = $33,600.00
- ROI: $33,600.00 ÷ $33,000.00 = 101.8%
- Payback period: $33,000.00 ÷ ($66,600.00 ÷ 12) = 5.9 months

The summary is green when the ROI is zero or better and red when it is negative.

{: .tip }
The inputs are the client's own figures. Ask for them in discovery, and use the benchmarks only where the client has no number. An ROI the client helped build is one they believe.

## What the client sees

The quote page has an ROI section showing each block with its title and annual cost, and a summary of the exposure, the investment and the return. The figures come from the quote as it was finalized.

![Client quote page with an Investment Value Analysis summary above two ROI blocks]({{ "/assets/images/screenshots/quotes/roi-blocks/03-roi-on-client-page.png" | relative_url }}){: width="2720" height="2176" loading="lazy" }
*1 is the ROI summary, 2 is the ROI blocks with sliders the client can move.*
{: .qo-shot }

## After the quote is finalized

ROI blocks are fixed once the client has the quote. Revise the quote to change them.

## Related

- [Content blocks in a quote]({{ "/docs/quotes/content-blocks-in-a-quote/" | relative_url }})
- [The Cost Summary]({{ "/docs/quotes/cost-summary/" | relative_url }})
