import { Selector } from 'testcafe';

fixture('BlissBites Client Test')
    .page('http://localhost:8081'); // your client server

test('Check UI and items load', async t => {

    // Check header exists
    const header = Selector('.main-header');
    await t.expect(header.exists).ok();
    await t.expect(header.innerText).contains('BlissBites');

    // Wait for items to load from API
    const items = Selector('.item');

    await t.expect(items.count).gt(0, { timeout: 5000 });

});