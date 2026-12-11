const { test, expect } = require('@playwright/test');
require('dotenv').config();

test('Verify filter actions, booking details', async ({ page }) => {

    const email = process.env.EVENTHUB_EMAIL;
    const password = process.env.EVENTHUB_PASSWORD;

    await page.goto('https://eventhub.rahulshettyacademy.com/login')

    // Sign in and open the Events page from Browse Events.
    const emailTextboxLocator = page.getByRole('textbox', { name: 'Email' });
    await emailTextboxLocator.fill(email);
    const passwordTextboxLocator = page.getByRole('textbox', { name: 'Password' });
    await passwordTextboxLocator.fill(password);
    const signButtonLocator = page.getByRole('button', { name: 'Sign In', exact: true })
    await signButtonLocator.click();
    const browserEventButton = page.getByText('Browse Events →');
    await browserEventButton.click();

    // Confirm the Upcoming Events heading is visible.
    const upcommingEventText = page.getByText('Upcoming Events');
    await expect(upcommingEventText).toBeVisible();

    // Use several locator strategies on the filter area: 
    // search for World, choose category Conference, and choose city Hyderabad.
    const searchField = page.getByPlaceholder('Search events, venues…');
    await searchField.fill('world')
    const categoryDropDown = page.getByRole('combobox').first();
    await categoryDropDown.selectOption('Conference');
    const citiesDropDown = page.getByRole('combobox').nth(1);
    await citiesDropDown.selectOption({ label: 'Hyderabad' });

    // Work with the visible event cards: confirm at least one card matches, narrow to the card that shows World Tech Summit, and confirm exactly one match.
    const eventCard = page.getByTestId('event-card');
    // Identifies specific card once i.e title 'World Tech Summit'
    const matchingCard = eventCard.filter({ hasText: 'World Tech Summit' });

    await expect(matchingCard).toHaveCount(1);
    await expect(matchingCard).toBeVisible();

    // From that matching card, capture the event title, price text, and seats text.
    // Event Title
    const eventTitle = await matchingCard.locator('h3').textContent();
    console.log(`Event title: ${eventTitle}`);
    // Event Cost
    const eventCost = await matchingCard.locator('p').textContent();
    const finalEventCost = eventCost.replace(/[$,]/g, "");
    console.log(`Event cost: ${finalEventCost}`);
    //Event Seats
    /**
     * /\d+ seats? (left!|available)/: 
     *      \d+ matches the digits eg: 1,23,432,..
     *      seats? matches 'seat' or 'seats', ? at the end means last charater is optional.
     *      (left!|available) matches left! or available
     */ 
    // const eventSeats = await matchingCard.getByText(/\d+ seats? (left!|available)/).textContent();
    // const finalEventSeats = Number(eventSeats.match(/\d+/)[0]);
    // console.log(`Event Available seats: ${finalEventSeats}`);

    const eventSeats = await matchingCard.getByText(/seats?/).textContent(); // e.g: 3 seats left! or 1 seat left! or xxx seats available 
    const finalEventSeats = eventSeats.split(' ')[0]  // e.g: splits text at space to return ['3', 'seats', 'left!'] and select '3' at index 0.
    console.log(`Event Available seats: ${finalEventSeats}`);   // e.g: return '3'

    // Confirm the title is World Tech Summit, the price text contains $, 
    // and the available seat count parsed from the seats text is greater than 0.
    expect(eventTitle).toEqual('World Tech Summit');
    expect(eventCost).toContain('$')
    expect(parseInt(finalEventSeats)).toBeGreaterThan(0);

    // From inside that same card only, open Book Now.
    await matchingCard.getByRole('link', { name: 'Book Now' }).click();

    // Confirm the detail page URL contains /events/, the main heading matches the stored title, 
    // and the price section matches the stored price text.
    await expect(page).toHaveURL(/events/)
    await expect(page.locator('h1').nth(0)).toHaveText(eventTitle)
    await expect(page.getByText('seats')).toContainText(String(finalEventSeats))
    const costOnDetailsPage = await page.getByRole('paragraph').filter({ hasText: '$' }).textContent();
    const finalCostOnDetailsPage = costOnDetailsPage.replace(/[$,]/g, "");
    expect(finalCostOnDetailsPage).toEqual(finalEventCost);

    // Return to the Events list, clear filters back to all categories and cities, 
    // and confirm at least three cards are visible.
    await page.goBack();
    await page.getByRole('button', { name: 'Clear Filters' }).click();
    await expect(eventCard.nth(2)).toBeVisible(); // Playwright waits until at least 3 cards
    expect(await eventCard.count()).toBeGreaterThanOrEqual(3);

    // Compare the first, second, and last card titles: all must be non-empty, 
    // and the first and last titles must differ.
    await expect(eventCard.locator('h3').first()).not.toBeEmpty();
    await expect(eventCard.locator('h3').nth(1)).not.toBeEmpty();
    await expect(eventCard.locator('h3').last()).not.toBeEmpty();
    const firstEventTitle = await eventCard.locator('h3').first().textContent();
    const lastEventTitle = await eventCard.locator('h3').last().textContent();
    expect(firstEventTitle).not.toEqual(lastEventTitle)

})