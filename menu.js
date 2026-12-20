window.DINNER_DATA = {
  config: {
    defaultServeTime: '16:00',
    burners: 8,
    cooks: 3,
    guests: 8,
    days: ['Xmas Day']
  },
  // A step with its own finishOffset ends independently of the next step.
  // This lets the oven heat during the rest and the butter infuse during the boil.
  dishes: [
    {
      id: 'rib', name: 'Prime rib', day: 'Xmas Day', cook: 'Cook 1', finishOffset: 0,
      steps: [
        { id: 'rib-warm', task: 'Preheat the large oven', finishOffset: -315, mins: 30, zone: 'OVEN', oven: 'Large', temp: 250, active: false, notes: 'Use Bake, fan off. Check the oven is clean before the high-heat finish. The 10½ lb bone-in roast should already be salted: up to four nights uncovered on a rack in the fridge.' },
        { id: 'rib-probe', task: 'Pepper the beef and set the probe', mins: 15, zone: 'PREP', active: true, notes: 'Leave the tied bones on. Set the roast fat-side up on a rack in a shallow pan. Insert the probe into the thickest part, away from bone and fat. Set an alert for 125°F.' },
        { id: 'rib-roast', task: 'Slow-roast to temperature', finishOffset: -75, mins: 240, zone: 'OVEN', oven: 'Large', temp: 250, active: false, notes: 'Allow 3½–4 hours, not a fixed four hours. Check at 125°F. Kenji’s medium-rare target is 130°F at the coolest point. Pull as soon as it reaches target. This method is below USDA guidance: roast at 325°F or hotter to 145°F and rest at least 3 minutes.' },
        { id: 'rib-check', task: 'Check the probe trend', finishOffset: -130, mins: 5, zone: 'COUNTER', active: true, notes: 'Check the probe position and alarm. Expect the roast to be ready in about 25–55 minutes, but act on the reading even if it is early.' },
        { id: 'rib-out', task: 'Pull at 130°F and tent loosely', mins: 5, zone: 'COUNTER', active: true, notes: 'This is the estimated pull time. Verify the centre in a second spot. Take the pan out, tent loosely with foil and note the actual time. Keep the beef out of the oven throughout preheating.' },
        { id: 'rib-rest', task: 'Rest outside the oven', finishOffset: -20, mins: 50, zone: 'COUNTER', active: false, notes: 'Count 30–90 minutes from the actual pull. The plan allows a 25-minute delay. If the roast comes out less than 50 minutes before dinner, postpone service: allow 30 minutes to rest, up to 10 to sear and 10 to carve.' },
        { id: 'rib-heat', task: 'Heat the empty oven to 500°F', mins: 30, zone: 'OVEN', oven: 'Large', temp: 500, active: false, notes: 'Only after the beef is out: turn on the hood, set the large oven to 500°F and use convection if available. Leave the roast on the counter. Wait for full heat, even if that moves dinner back.' },
        { id: 'rib-sear', task: 'Uncover and sear', mins: 10, zone: 'OVEN', oven: 'Large', temp: 500, active: true, notes: 'After at least 30 minutes of rest, remove the foil and probe. Put the roast back into the fully heated oven. Watch closely from 6 minutes; remove when deeply browned and crisp, usually by 10 minutes.' },
        { id: 'rib-carve', task: 'Carve and plate the beef', mins: 10, zone: 'COUNTER', active: true, notes: 'No second rest. Cut the strings, lift off the bones and slice across the grain. Plate eight portions in the kitchen with the prepared maître d’hôtel butter. Reserve extra slices for seconds.' }
      ]
    },
    {
      id: 'table', name: 'Dining table', day: 'Xmas Day', cook: 'Cook 3', finishOffset: -180,
      steps: [
        { id: 'table-set', task: 'Dress the table for eight', mins: 40, zone: 'PREP', active: true, notes: 'Lay linens, napkins, cutlery, water and wine glasses, candles and trivets. Leave space for the potatoes, asparagus and bread. Stack dinner plates by the carving board.' },
        { id: 'table-stage', task: 'Lay out serving dishes and utensils', mins: 20, zone: 'PREP', active: true, notes: 'Set out the carving board, knife, platter, serving spoons, tongs, lined bread basket and dessert spoons. Chill the Prosecco, San Pellegrino and punch base. Check the roll packet now for baking time and temperature.' }
      ]
    },
    {
      id: 'mash', name: 'Mashed potatoes', day: 'Xmas Day', cook: 'Cook 2', finishOffset: 0,
      steps: [
        { id: 'mash-peel', task: 'Peel and cut 5 lb Yukon Golds', mins: 25, zone: 'PREP', active: true, notes: 'Cut into equal chunks about 1½ inches across. Cover with cold salted water in a large pot.' },
        { id: 'mash-boil', task: 'Bring to a boil, then simmer', finishOffset: -140, mins: 40, zone: 'STOVE', active: false, notes: 'Allow time for the cold water to heat. Reduce to a gentle simmer and check after 15 minutes of simmering. Drain when a knife slides through without resistance.' },
        { id: 'mash-drain', task: 'Drain and let the steam escape', mins: 5, zone: 'COUNTER', active: true, notes: 'Drain well, then return to the warm pot off the heat. A short hold is fine. Mill while hot.' },
        { id: 'mash-mill', task: 'Pass the potatoes through the food mill', mins: 15, zone: 'COUNTER', active: true, notes: 'Work in batches over a warm bowl. Avoid beating the potatoes or putting them through twice.' },
        { id: 'mash-finish', task: 'Fold in butter and warm dairy', mins: 10, zone: 'COUNTER', active: true, notes: 'Strain out the garlic and thyme. Fold in the butter, then add warm milk or cream gradually until soft. Taste for salt. Transfer hot to a covered, drawer-safe serving dish.' },
        { id: 'mash-hold', task: 'Hold covered in the warming drawer', finishOffset: -10, mins: 100, zone: 'DRAWER', active: false, notes: 'Check that the potatoes themselves stay at or above 140°F. The low setting alone is no guarantee. If the drawer runs too cool, use a covered bowl over hot water instead.' },
        { id: 'mill-wash', task: 'Wash the mill while still wet', finishOffset: -95, mins: 15, zone: 'PREP', active: true, notes: 'Take the mill apart and rinse the disc before the starch dries. Wash the pot and double boiler and clear the worktop.' },
        { id: 'mash-serve', task: 'Loosen the mash and take it to the table', cook: 'Cook 3', mins: 10, zone: 'COUNTER', active: true, notes: 'Fold in a splash of hot milk or cream if needed. Taste again and set the covered bowl on its trivet with a serving spoon.' }
      ]
    },
    {
      id: 'butter', name: 'Garlic butter', day: 'Xmas Day', cook: 'Cook 2', finishOffset: -120,
      steps: [
        { id: 'butter-start', task: 'Start garlic and thyme butter', mins: 10, zone: 'STOVE', active: true, notes: 'Melt butter with lightly crushed garlic and thyme sprigs in a double boiler. Keep the bowl above the water.' },
        { id: 'butter-steep', task: 'Infuse over gentle heat', mins: 75, zone: 'STOVE', active: false, notes: 'Keep the water at a bare simmer. Check the water level occasionally. Do not brown the garlic.' },
        { id: 'mash-dairy', task: 'Warm milk or cream and preheat drawer', cook: 'Cook 1', mins: 10, zone: 'STOVE', active: true, notes: 'Heat the dairy gently without boiling. Preheat the warming drawer for the covered mash. Set a strainer over a jug for the butter.' }
      ]
    },
    {
      id: 'drinks', name: 'Jane’s drink', day: 'Xmas Day', cook: 'Cook 3', finishOffset: -75,
      steps: [
        { id: 'punch-setup', task: 'Set up the self-serve punch station', finishOffset: -155, mins: 25, zone: 'PREP', active: true, notes: 'Set out the punch bowl, ladle, glasses, napkins, ice bucket and scoop. Prepare garnishes and a spot for the chilled bottles. Leave the drinks cold until guests arrive.' },
        { id: 'punch-pour', task: 'Pour Jane’s Christmas Drink', mins: 15, zone: 'COUNTER', active: true, notes: 'Fill the bowl with the prepared base. Add ice and garnishes to the station. Open the chilled Prosecco and set out San Pellegrino. Guests ladle the base and top up their own glasses.' }
      ]
    },
    {
      id: 'tray', name: 'Cheese & meats', day: 'Xmas Day', cook: 'Cook 3', finishOffset: -90,
      steps: [
        { id: 'tray-arrange', task: 'Arrange cheese and charcuterie', mins: 25, zone: 'PREP', active: true, notes: 'Unwrap and arrange the cheese and meats. Set out crackers, cheese knives, small plates and napkins. Keep perishables chilled until service.' }
      ]
    },
    {
      id: 'dip', name: 'Crab dip', day: 'Xmas Day', cook: 'Cook 3', finishOffset: -75,
      steps: [
        { id: 'dip-warm', task: 'Preheat the small oven', mins: 25, zone: 'OVEN', oven: 'Small', temp: 400, active: false, notes: 'Check that the dip dish fits and can go safely from the fridge into a hot oven. Have a trivet and serving spoon ready.' },
        { id: 'dip-heat', task: 'Heat the chilled crab dip', mins: 40, zone: 'OVEN', oven: 'Small', temp: 400, active: false, notes: 'Start checking after 30 minutes. Cover loosely if the top browns too fast. Reheat to 165°F in the centre; allow extra time if needed.' },
        { id: 'dip-serve', task: 'Set out hot dip and the cold tray', cook: 'Cook 2', mins: 5, zone: 'COUNTER', active: true, notes: 'Use a trivet for the dip. Put the chilled tray beside it. Leave the small oven at 400°F for the rolls and asparagus.' }
      ]
    },
    {
      id: 'guests', name: 'Guests', day: 'Xmas Day', cook: 'Everyone', finishOffset: 45,
      steps: [
        { id: 'visit', task: 'Welcome guests for drinks and hors d’oeuvres', finishOffset: -15, mins: 60, zone: 'TABLE', active: false, notes: 'An hour to eat and visit. Keep the first stretch clear for all three cooks. Take turns stepping away for the oven, rolls and sides.' },
        { id: 'dinner', task: 'Sit down to dinner', mins: 30, zone: 'TABLE', active: false, notes: 'Pick up the beef plates in the kitchen. Pass the potatoes, asparagus and rolls at the table.' },
        { id: 'relax', task: 'Linger over dinner', mins: 15, zone: 'TABLE', active: false, notes: 'Guests can relax while two cooks finish dessert and drinks.' }
      ]
    },
    {
      id: 'rolls', name: 'Dinner rolls', day: 'Xmas Day', cook: 'Cook 3', finishOffset: -15,
      steps: [
        { id: 'rolls-load', task: 'Arrange frozen rolls on a tray', mins: 5, zone: 'PREP', active: true, notes: 'Allow two per person if the tray permits. Assume bake-from-frozen rolls. Follow the packet and adjust the start to leave the small oven free for asparagus 15 minutes before dinner.' },
        { id: 'rolls-bake', task: 'Bake rolls from frozen', mins: 25, zone: 'OVEN', oven: 'Small', temp: 400, active: false, notes: 'Provisional: check at 15 minutes and follow the packet. For a 30-minute bake, start 5 minutes earlier. If baking below 400°F, allow time to bring the oven back up before the asparagus.' },
        { id: 'rolls-basket', task: 'Basket the rolls and set out the butter', mins: 5, zone: 'COUNTER', active: true, notes: 'Wrap the rolls loosely in a clean towel and take the basket to the table. Put the prepared maître d’hôtel butter by the carving board.' }
      ]
    },
    {
      id: 'asparagus', name: 'Asparagus', day: 'Xmas Day', cook: 'Cook 2', finishOffset: 0,
      steps: [
        { id: 'spears-trim', task: 'Trim and dry the asparagus', finishOffset: -220, mins: 20, zone: 'PREP', active: true, notes: 'Wash 1½–2 lb of thin spears. Trim woody ends and pat dry. Refrigerate wrapped in a clean towel. Check the fit of the shallow baking dish; use two small trays on separate racks if needed.' },
        { id: 'spears-oil', task: 'Season and spread in a single layer', mins: 5, zone: 'PREP', active: true, notes: 'Toss with just enough olive oil to coat, salt and black pepper. Spread in the baking dish without piling up the spears. Have a lemon ready.' },
        { id: 'spears-roast', task: 'Roast thin spears; check at 6 minutes', mins: 8, zone: 'OVEN', oven: 'Small', temp: 400, active: false, notes: 'For spears ¼ inch thick or thinner, expect about 7–8 minutes. Pull as soon as they are bright green and tender with a little bite. Check both trays if using two.' },
        { id: 'spears-lemon', task: 'Finish with lemon and serve', mins: 7, zone: 'COUNTER', active: true, notes: 'Add lemon zest and a squeeze of juice. Take straight to the table with tongs. Leave uncovered so the spears do not steam.' }
      ]
    },
    {
      id: 'dessert', name: 'Crème brûlée', day: 'Xmas Day', cook: 'Cook 1', finishOffset: 45,
      steps: [
        { id: 'torch-ready', task: 'Check the torch and stage dessert supplies', finishOffset: -195, mins: 10, zone: 'PREP', active: true, notes: 'Check fuel. Set out sugar, a spoon, a heatproof tray and eight saucers. Keep the finished custards refrigerated.' },
        { id: 'torch-eight', task: 'Torch eight chilled custards', mins: 12, zone: 'COUNTER', active: true, notes: 'Work on a heatproof surface away from the drinks and linens. Blot any moisture. Sprinkle a thin even layer of sugar on each custard just before torching. Keep the flame moving until amber.' },
        { id: 'dessert-serve', task: 'Let the caramel harden and serve', mins: 3, zone: 'COUNTER', active: true, notes: 'Give the last crust a couple of minutes to set. Bring all eight to the table with coffee and tea.' }
      ]
    },
    {
      id: 'coffee', name: 'Coffee & tea', day: 'Xmas Day', cook: 'Cook 3', finishOffset: 45,
      steps: [
        { id: 'coffee-stage', task: 'Set out cups and prepare the coffee maker', finishOffset: -130, mins: 10, zone: 'PREP', active: true, notes: 'Measure coffee and fill the kettle. Lay out cups, teaspoons, tea and sugar. Leave the milk and cream in the fridge.' },
        { id: 'coffee-brew', task: 'Brew coffee and make tea', mins: 15, zone: 'COUNTER', active: true, notes: 'Start the coffee and boil the kettle. Steep the tea just before dessert. Set out milk and cream and pour at the table.' }
      ]
    }
  ]
};
