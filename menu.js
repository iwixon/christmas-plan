window.DINNER_DATA = {
  config: {
    defaultServeTime: '17:00',
    burners: 4,
    cooks: 2,
    days: ['Prep', 'Xmas Eve', 'Xmas Day']
  },
  dishes: [
    {
      id: 'rib-prep', name: 'Prime rib', day: 'Prep', finishOffset: -390,
      steps: [
        { id: 'rib-salt', task: 'Salt the roast', mins: 15, zone: 'PREP', active: true, notes: 'Allow about 1 lb bone-in per guest. Ask the butcher to cut the bones free and tie them back on. Salt generously. Refrigerate uncovered on a rack over a rimmed tray for one to four nights.' }
      ]
    },
    {
      id: 'stock', name: 'Gravy', day: 'Prep', finishOffset: -240,
      steps: [
        { id: 'stock-brown', task: 'Brown turkey wings', mins: 15, zone: 'STOVE', active: true, notes: 'Add onion, celery and carrot.' },
        { id: 'stock-simmer', task: 'Simmer stock', mins: 120, zone: 'STOVE', active: false, notes: 'Cover with water and simmer gently.' },
        { id: 'stock-chill', task: 'Strain and chill', mins: 10, zone: 'COUNTER', active: true, notes: 'Cool quickly in shallow containers. Refrigerate promptly.' }
      ]
    },
    {
      id: 'pastry', name: 'Apple pie', day: 'Prep', finishOffset: -210,
      steps: [
        { id: 'pie-dough', task: 'Make pie dough', mins: 20, zone: 'PREP', active: true, notes: 'Divide into two discs. Wrap and refrigerate.' }
      ]
    },
    {
      id: 'pie-eve', name: 'Apple pie', day: 'Xmas Eve', finishOffset: -120,
      steps: [
        { id: 'pie-fill', task: 'Fill and crimp pie', mins: 35, zone: 'PREP', active: true, notes: 'Toss sliced apples with sugar, cinnamon and a little flour. Cut vents in the lid.' },
        { id: 'pie-bake', task: 'Bake pie', mins: 60, zone: 'OVEN', temp: 375, active: false, notes: 'Look for bubbling juice in the centre and a golden crust.' },
        { id: 'pie-cool', task: 'Cool on a rack', mins: 120, zone: 'COUNTER', active: false }
      ]
    },
    {
      id: 'bread', name: 'Stuffing', day: 'Xmas Eve', finishOffset: -90,
      steps: [
        { id: 'bread-cube', task: 'Cube the bread', mins: 10, zone: 'PREP', active: true },
        { id: 'bread-dry', task: 'Dry bread cubes', mins: 35, zone: 'OVEN', temp: 250, active: false, notes: 'Spread in a single layer. Cool before storing.' }
      ]
    },
    {
      id: 'veg', name: 'Glazed carrots', day: 'Xmas Eve', finishOffset: -60,
      steps: [
        { id: 'carrot-peel', task: 'Peel and cut carrots', mins: 15, zone: 'PREP', active: true, notes: 'Cut to the same thickness. Cover and refrigerate.' }
      ]
    },
    {
      id: 'rib', name: 'Prime rib', day: 'Xmas Day', finishOffset: 0,
      steps: [
        { id: 'rib-probe', task: 'Pepper and insert probe', mins: 15, zone: 'PREP', active: true, notes: 'Preheat to 200°F, fan off. Pepper all over. Put the probe in the thickest part, clear of bone. Use a rack in a shallow pan.' },
        { id: 'rib-roast', task: 'Slow roast', mins: 270, zone: 'OVEN', temp: 200, active: false, notes: 'Allow 4½–5 hours for a 10 lb roast. Start checking 45 minutes early. Use the probe, not the clock. The guide pulls at 125°F for medium-rare; USDA guidance for beef roasts is 145°F with at least 3 minutes of rest.' },
        { id: 'rib-rest', task: 'Rest under foil', mins: 45, zone: 'COUNTER', active: false, notes: 'Tent loosely for 30–90 minutes. Heat the clean oven to 500°F before the sear. Expect smoke.' },
        { id: 'rib-sear', task: 'Sear the crust', mins: 10, zone: 'OVEN', temp: 500, active: false, notes: 'Roast for 6–10 minutes, until crisp and deeply browned.' },
        { id: 'rib-carve', task: 'Carve prime rib', mins: 10, zone: 'COUNTER', active: true, notes: 'Cut the string, free the bones and slice against the grain.' }
      ]
    },
    {
      id: 'turkey', name: 'Roast turkey', day: 'Xmas Day', finishOffset: -10,
      steps: [
        { id: 'turkey-butter', task: 'Butter turkey breast', mins: 25, zone: 'PREP', active: true, notes: 'Pat a bone-in breast dry. Rub herb butter under the skin.' },
        { id: 'turkey-roast', task: 'Roast turkey', mins: 110, zone: 'OVEN', temp: 350, active: false, notes: 'Check that the thickest part reaches 165°F. Reserve the drippings for gravy.' },
        { id: 'turkey-rest', task: 'Rest turkey', mins: 35, zone: 'COUNTER', active: false },
        { id: 'turkey-carve', task: 'Slice turkey', mins: 10, zone: 'COUNTER', active: true }
      ]
    },
    {
      id: 'potatoes', name: 'Roast potatoes', day: 'Xmas Day', finishOffset: -15,
      steps: [
        { id: 'potato-peel', task: 'Peel and cut potatoes', mins: 20, zone: 'PREP', active: true },
        { id: 'potato-boil', task: 'Parboil potatoes', mins: 15, zone: 'STOVE', active: false, notes: 'Drain when the edges are soft but the centres still hold together.' },
        { id: 'potato-toss', task: 'Toss in fat', mins: 5, zone: 'COUNTER', active: true, notes: 'Shake to roughen the edges. Spread on a hot tray.' },
        { id: 'potato-roast', task: 'Crisp potatoes', mins: 65, zone: 'OVEN', temp: 425, active: false, notes: 'Turn halfway through. Salt just before serving.' }
      ]
    },
    {
      id: 'stuffing', name: 'Stuffing', day: 'Xmas Day', finishOffset: -25,
      steps: [
        { id: 'stuffing-saute', task: 'Soften onion and celery', mins: 15, zone: 'STOVE', active: true },
        { id: 'stuffing-mix', task: 'Mix stuffing', mins: 10, zone: 'COUNTER', active: true, notes: 'Fold herbs, vegetables and stock into the dried bread.' },
        { id: 'stuffing-bake', task: 'Bake stuffing', mins: 45, zone: 'OVEN', temp: 350, active: false, notes: 'Uncover for the last 15 minutes. Check that the centre reaches 165°F.' }
      ]
    },
    {
      id: 'gravy', name: 'Gravy', day: 'Xmas Day', finishOffset: -5,
      steps: [
        { id: 'gravy-roux', task: 'Make a roux', mins: 10, zone: 'STOVE', active: true, notes: 'Cook equal weights of butter and flour until golden. Whisk in the stock.' },
        { id: 'gravy-reduce', task: 'Reduce gravy', mins: 35, zone: 'STOVE', active: false, notes: 'Simmer gently. Add the defatted turkey drippings.' },
        { id: 'gravy-finish', task: 'Season and strain', mins: 5, zone: 'COUNTER', active: true }
      ]
    },
    {
      id: 'carrots', name: 'Glazed carrots', day: 'Xmas Day', finishOffset: -5,
      steps: [
        { id: 'carrot-steam', task: 'Steam carrots', mins: 15, zone: 'STOVE', active: false },
        { id: 'carrot-glaze', task: 'Glaze carrots', mins: 10, zone: 'STOVE', active: true, notes: 'Toss with butter and honey until glossy. Finish with parsley.' }
      ]
    },
    {
      id: 'pie', name: 'Apple pie', day: 'Xmas Day', finishOffset: 0,
      steps: [
        { id: 'pie-temper', task: 'Bring to room temperature', mins: 90, zone: 'COUNTER', active: false },
        { id: 'pie-slice', task: 'Slice pie', mins: 10, zone: 'COUNTER', active: true, notes: 'Set aside for dessert. Serve with cream.' }
      ]
    }
  ]
};
