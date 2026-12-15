// Curated questions about regions, tasting, and winemaking.

const REGION_QUESTIONS = [
  {
    conceptId: 'region:vouvray, france',
    question: 'A Loire Valley producer grows Chenin Blanc in Vouvray. Which range of wines can that one grape make there?',
    correctAnswer: 'Dry whites, sweet whites and sparkling whites',
    explanation: 'Vouvray shows how versatile Chenin Blanc is. It can make dry or sweet still wine, as well as sparkling wine.',
    wrongAnswerExplanations: {
      'Dry whites, sweet whites and fortified whites': 'The richer sweet wines of Vouvray get their sweetness from grape sugar. Fortification is a different process.',
      'Dry whites, sparkling whites and still rosés': 'Chenin Blanc supplies the white wines of Vouvray. Rosé needs a source of pink pigment.',
      'Sweet whites, sparkling whites and fortified rosés': 'Vouvray makes sweet and sparkling whites, but fortified rosé falls outside its range.'
    }
  },
  {
    conceptId: 'region:beaujolais, france',
    question: 'Which grape gives most red Beaujolais its fresh red-fruit character?',
    correctAnswer: 'Gamay',
    explanation: 'Gamay is the signature red grape of Beaujolais, where it makes everything from light, fruity Nouveau to more structured wines.',
    wrongAnswerExplanations: {
      'Pinot Noir': 'Pinot Noir is the classic red grape in neighboring Burgundy.',
      'Merlot': 'Merlot is a principal red grape of Bordeaux, especially on the Right Bank.',
      'Syrah': 'Syrah is the signature red grape of the northern Rhône.'
    }
  },
  {
    conceptId: 'region:provence, france',
    question: 'Which style would you highlight as Provence’s signature on a French wine list?',
    correctAnswer: 'Pale, dry rosé',
    explanation: 'Provence is especially known for its pale, dry rosés, often with red-fruit and citrus notes.',
    wrongAnswerExplanations: {
      'Sweet, golden dessert white': 'Sweet golden wines are more closely associated with Sauternes in Bordeaux.',
      'Full-bodied, dark Syrah': 'Syrah-led reds are a signature of the northern Rhône.',
      'Dry, Chardonnay-based sparkling white': 'Chardonnay-based sparkling wine is more closely associated with Champagne.'
    }
  },
  {
    conceptId: 'region:etna rosso, italy',
    question: 'Which feature shapes many of the vineyard soils on the slopes of Mount Etna in Sicily?',
    correctAnswer: 'Broken-down lava and volcanic ash',
    explanation: 'Vineyards on Mount Etna sit on volcanic material from eruptions, including weathered lava and ash.',
    wrongAnswerExplanations: {
      'Chalk formed from ancient seabeds': 'Chalk is a hallmark of parts of Champagne. Etna’s signature soils come from the volcano.',
      'Silt deposited by rivers on floodplains': 'River deposits can build floodplain soils. Etna’s slopes are shaped by eruptions.',
      'Deep peat laid down in wetlands': 'Peat forms from plant material in wet ground. Etna’s vineyard soils come largely from volcanic material.'
    }
  },
  {
    conceptId: 'region:vinho verde, portugal',
    question: 'What would you typically expect from a classic young white Vinho Verde?',
    correctAnswer: 'Light body, bright acidity, and sometimes a gentle spritz',
    explanation: 'Many white Vinho Verdes are made to drink young, with fresh acidity and modest alcohol. Some have a little fizz.',
    wrongAnswerExplanations: {
      'Full body, soft acidity, and pronounced new oak': 'That describes a richer barrel-aged white. The classic young Vinho Verde style emphasizes freshness.',
      'High alcohol with caramel and dried-fruit notes': 'That profile is more typical of an aged fortified wine such as Madeira.',
      'Intense sweetness and the richness of a dessert wine': 'Sweet dessert wines emphasize concentrated sugar. The classic young white Vinho Verde is usually light and refreshing.'
    }
  },
  {
    conceptId: 'region:madeira, portugal',
    question: 'Which treatment gives traditional Madeira much of its distinctive nutty, caramelized character?',
    correctAnswer: 'Controlled exposure to heat and oxygen',
    explanation: 'Madeira develops its signature character through warming and oxidative aging.',
    wrongAnswerExplanations: {
      'Second fermentation in a sealed bottle': 'Bottle fermentation traps carbon dioxide for traditional-method sparkling wine.',
      'Cold storage in a sealed stainless-steel tank': 'Cold, protected storage helps retain fresh aromas and limits oxidation.',
      'Aging under a floating layer of yeast': 'A floating yeast layer shapes styles such as Fino Sherry and limits their contact with oxygen.'
    }
  },
  {
    conceptId: 'region:tokaj, hungary',
    question: 'To make Hungary’s sweet Tokaji Aszú, what do winemakers add to must or base wine?',
    correctAnswer: 'Individually picked grapes concentrated by noble rot',
    explanation: 'Winemakers steep shriveled, noble-rot-affected Aszú berries in must or base wine to extract sugar, acidity, and flavor.',
    wrongAnswerExplanations: {
      'Juice pressed from frozen grapes': 'Pressing grapes while frozen is how icewine gets its concentrated juice.',
      'A dose of sugar syrup after removing yeast sediment': 'That describes dosage after disgorgement in sparkling-wine production.',
      'Grape spirit to halt fermentation': 'Adding grape spirit during fermentation is used to make fortified wines such as Port.'
    }
  },
  {
    conceptId: 'region:santorini, greece',
    question: 'How do growers on windy Santorini traditionally train vines to shelter the grapes?',
    correctAnswer: 'Weave the canes into a low basket around the fruit',
    explanation: 'Growers weave vines into low baskets called kouloura. The fruit grows inside, where the canes help shield it from strong winds.',
    wrongAnswerExplanations: {
      'Raise the fruit high above the ground on a pergola': 'A pergola holds the canopy overhead. Santorini’s baskets keep the fruit near the ground.',
      'Tie the shoots upright on a vertical trellis': 'Vertical trellises arrange shoots in a wall. The traditional baskets wrap the canes around the fruit.',
      'Fan out the canes on two widely spaced horizontal wires': 'A divided canopy spreads growth apart. The baskets provide shelter by enclosing the fruit.'
    }
  },
  {
    conceptId: 'region:napa valley, california',
    question: 'Which grape is most closely associated with Napa Valley’s flagship red wines?',
    correctAnswer: 'Cabernet Sauvignon',
    explanation: 'Cabernet Sauvignon is the best-known red grape of Napa Valley and appears in both single-variety wines and blends.',
    wrongAnswerExplanations: {
      'Pinot Noir': 'Pinot Noir does well in cooler parts of Napa, such as Carneros. Cabernet Sauvignon is more closely tied to the valley’s reputation.',
      'Zinfandel': 'Zinfandel has a long history in California, including Napa, where Cabernet Sauvignon is the flagship red.',
      'Malbec': 'Malbec can appear in Napa blends and is more widely associated with Argentina.'
    }
  },
  {
    conceptId: 'region:sonoma coast, california',
    question: 'What helps Sonoma Coast vineyards stay cool enough for Pinot Noir and Chardonnay during California summers?',
    correctAnswer: 'Fog and cool air from the Pacific',
    explanation: 'Ocean fog and breezes moderate daytime temperatures and can slow ripening in coastal vineyards.',
    wrongAnswerExplanations: {
      'Hot, dry winds from inland valleys': 'Hot inland air raises temperatures. The coast gets cooler air from the ocean.',
      'Frequent summer snow on the vineyard slopes': 'The coastal cooling comes from the Pacific’s influence during the growing season.',
      'Warm ocean currents that heat the air at night': 'The ocean’s cool air and fog help moderate daytime heat.'
    }
  },
  {
    conceptId: 'region:willamette valley, oregon',
    question: 'Which Oregon wine region built its reputation on Pinot Noir?',
    correctAnswer: 'Willamette Valley',
    explanation: 'Oregon’s Willamette Valley has a cool growing season and is particularly well known for Pinot Noir.',
    wrongAnswerExplanations: {
      'Napa Valley': 'Napa Valley is in California and is best known for Cabernet Sauvignon.',
      'Finger Lakes': 'The Finger Lakes are in New York and are especially known for Riesling.',
      'Columbia Valley': 'The Columbia Valley spans parts of Washington and Oregon and is better known for grapes such as Cabernet Sauvignon, Merlot, and Riesling.'
    }
  },
  {
    conceptId: 'region:finger lakes, new york',
    question: 'Why do growers plant Riesling near the deep lakes of New York’s Finger Lakes region?',
    correctAnswer: 'The lakes buffer temperature swings around the vineyards',
    explanation: 'The deep lakes store and release heat slowly, moderating temperatures at nearby vineyard sites.',
    wrongAnswerExplanations: {
      'The lakes freeze early and keep the vineyards cold all autumn': 'The deep lakes retain warmth through autumn and release it gradually.',
      'The lakes bring saltwater fog inland from the Atlantic': 'The Finger Lakes are freshwater lakes. Their stored heat influences nearby vineyards.',
      'The lakes make heat spikes more intense during ripening': 'Water changes temperature more slowly than land, which helps moderate heat near the shore.'
    }
  },
  {
    conceptId: 'region:niagara peninsula, canada',
    question: 'Niagara winemakers press Icewine grapes while they’re frozen. What happens to most of the water in the grapes?',
    correctAnswer: 'It stays behind as ice, making the juice more concentrated',
    explanation: 'The ice remains in the press, leaving a small volume of juice rich in sugars, acids, and other dissolved compounds.',
    wrongAnswerExplanations: {
      'It melts first and dilutes the juice': 'Icewine grapes are pressed while still frozen, so much of the water stays behind.',
      'It becomes part of the sugar in the juice': 'The juice is sweeter because water is separated as ice. Freezing creates no new sugar.',
      'It passes through the press ahead of the sugar': 'The liquid that comes out is concentrated because much of the water is still frozen.'
    }
  },
  {
    conceptId: 'region:barossa valley, australia',
    question: 'What style is Australia’s Barossa Valley especially known for?',
    correctAnswer: 'Full-bodied, ripe Shiraz',
    explanation: 'The warm Barossa Valley is known for rich Shiraz with ripe dark fruit, including wines from old vines.',
    wrongAnswerExplanations: {
      'Light-bodied Pinot Noir with tart red fruit': 'Cooler Australian regions such as Tasmania are more closely associated with Pinot Noir.',
      'Lean, dry Riesling with lime notes': 'That style is particularly associated with Clare Valley and the cooler Eden Valley.',
      'Light, dry Semillon that develops toast with age': 'That is a classic style of the Hunter Valley.'
    }
  },
  {
    conceptId: 'region:tasmania, australia',
    question: 'What does Tasmania’s cool climate help preserve in grapes grown for sparkling wine?',
    correctAnswer: 'The bright acidity that keeps the finished wine fresh',
    explanation: 'Acidity tends to fall as grapes ripen. Slow ripening in a cool climate helps grapes such as Chardonnay retain acidity for sparkling wine.',
    wrongAnswerExplanations: {
      'The high sugar needed for high-alcohol base wine': 'Sparkling producers generally seek moderate sugar in base grapes. Cool weather helps slow sugar accumulation.',
      'The dark pigment needed for pale sparkling wine': 'Pale sparkling wine needs little pigment. Careful pressing can limit color extraction from dark grapes.',
      'The strong tannins needed for a drying finish': 'Sharp tannins are generally undesirable in pale sparkling wine. Producers can limit extraction through gentle pressing.'
    }
  },
  {
    conceptId: 'region:marlborough, new zealand',
    question: 'A Marlborough white smells of passion fruit, lime, and cut grass. Which grape is the best fit?',
    correctAnswer: 'Sauvignon Blanc',
    explanation: 'Marlborough Sauvignon Blanc often combines tropical and citrus aromas with a green, herbal note and brisk acidity.',
    wrongAnswerExplanations: {
      'Chardonnay': 'Chardonnay can show citrus, but the combination of passion fruit and grassy aromas points to Sauvignon Blanc.',
      'Pinot Gris': 'Pinot Gris often shows pear and stone fruit. Grassy aromas are more characteristic of Sauvignon Blanc.',
      'Gewürztraminer': 'Gewürztraminer is more closely associated with lychee, rose, and spice.'
    }
  },
  {
    "conceptId": "region:central otago, new zealand",
    "question": "A wine list already has a Marlborough Sauvignon Blanc. Which red would best represent New Zealand’s Central Otago?",
    "correctAnswer": "Pinot Noir",
    "explanation": "Central Otago, on New Zealand’s South Island, is especially well known for Pinot Noir from its inland valleys.",
    "wrongAnswerExplanations": {
      "Cabernet Sauvignon": "Cabernet Sauvignon is more closely associated with warmer growing areas, including parts of New Zealand’s North Island.",
      "Syrah": "Syrah is more strongly associated with Hawke’s Bay on the North Island.",
      "Zinfandel": "Zinfandel is best known as a California red rather than a signature of Central Otago."
    }
  },
  {
    conceptId: 'region:stellenbosch, south africa',
    question: 'A Stellenbosch red is labeled a Bordeaux-style blend. Which two grapes are most likely to be in it?',
    correctAnswer: 'Cabernet Sauvignon and Merlot',
    explanation: 'Stellenbosch is known for Cabernet Sauvignon and blends made with Bordeaux varieties such as Merlot.',
    wrongAnswerExplanations: {
      'Grenache and Mourvèdre': 'These are classic blending grapes from the southern Rhône.',
      'Sangiovese and Canaiolo': 'These are traditional partners in Tuscany’s Chianti.',
      'Tempranillo and Graciano': 'These are classic blending grapes in Spain’s Rioja.'
    }
  }
];

const TASTING_AND_CELLAR_QUESTIONS = [
  {
    "conceptId": "wine:pressed-grape-solids",
    "question": "After pressing grapes, the winery has a pile of skins and seeds. Which use makes sense for that material?",
    "options": [
      "Use it to sweeten the wine before bottling",
      "Use it to top up finished barrels",
      "Compost it after suitable handling",
      "Use it to replace the yeast culture"
    ],
    "correctAnswer": "Compost it after suitable handling",
    "explanation": "The solid residue, called pomace, can be composted or used in other ways. It is separate from the juice or wine collected by the press.",
    "wrongAnswerExplanations": {
      "Use it to sweeten the wine before bottling": "Fermentable sugar is mainly in the liquid juice.",
      "Use it to top up finished barrels": "Topping up takes sound wine, since the goal is to fill the space at the top.",
      "Use it to replace the yeast culture": "Pomace is not a predictable substitute for a yeast culture."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:stirring-lees",
    "question": "A winemaker regularly stirs the fine yeast sediment in a barrel of dry white wine. Which change might you notice when tasting it?",
    "options": [
      "A rounder, creamier mouthfeel",
      "A sharper, more citrusy tang",
      "A sweeter, honeyed finish",
      "A firmer, more drying grip"
    ],
    "correctAnswer": "A rounder, creamier mouthfeel",
    "explanation": "Stirring brings fine yeast sediment back into contact with the wine. Compounds released by the yeast can give the wine a fuller, creamier texture.",
    "wrongAnswerExplanations": {
      "A sharper, more citrusy tang": "That tang usually reflects acidity. Stirring the sediment does not directly add acid.",
      "A sweeter, honeyed finish": "Stirring can add a sense of richness without adding the grape sugar that makes wine taste sweet.",
      "A firmer, more drying grip": "That sensation usually comes from tannins in grape skins, seeds or oak. Contact with yeast sediment often softens the texture."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:cold-soak",
    "question": "A red-wine producer holds crushed grapes cool for a short time before fermentation. What is the producer trying to do?",
    "options": [
      "Concentrate the juice by evaporating water",
      "Keep all the skin pigments out of the juice",
      "Remove sediment from the finished wine",
      "Extract some color and aroma before alcohol forms"
    ],
    "correctAnswer": "Extract some color and aroma before alcohol forms",
    "explanation": "A cold soak lets some color and aroma pass into the juice before alcohol builds up. Cool conditions slow the start of fermentation.",
    "wrongAnswerExplanations": {
      "Concentrate the juice by evaporating water": "A cold soak is not a concentration step.",
      "Keep all the skin pigments out of the juice": "The juice touches the skins during the soak, so some pigments can move into it.",
      "Remove sediment from the finished wine": "The wine has yet to ferment. This is an extraction step."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:sparkling-fermentation-starter",
    "question": "A producer wants an already dry base wine to start fermenting again in a sealed bottle. What needs to be supplied?",
    "options": [
      "A blend of different finished dry wines",
      "Yeast and fermentable sugar",
      "A small amount of grape spirit",
      "A dose of acid and fine sediment"
    ],
    "correctAnswer": "Yeast and fermentable sugar",
    "explanation": "Yeast and fermentable sugar start the second fermentation. The sealed bottle traps the carbon dioxide produced.",
    "wrongAnswerExplanations": {
      "A blend of different finished dry wines": "Blending dry lots does not supply enough fermentable sugar for a purposeful second fermentation.",
      "A small amount of grape spirit": "Spirit adds alcohol. It does not supply what yeast needs to restart.",
      "A dose of acid and fine sediment": "Acid helps balance flavor, and sediment is not a substitute for fermentable sugar."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:sparkling-yeast-aromas",
    "question": "A bottle-fermented sparkling wine rested for years on spent yeast. Which aroma is most likely to reflect that contact?",
    "options": [
      "Fresh-cut grass",
      "Black pepper",
      "Toasted brioche",
      "Ripe banana"
    ],
    "correctAnswer": "Toasted brioche",
    "explanation": "As spent yeast breaks down, it can contribute aromas of bread dough, biscuit, or brioche. Winemakers call this breakdown autolysis.",
    "wrongAnswerExplanations": {
      "Fresh-cut grass": "Grassy aromas are more commonly associated with grapes such as Sauvignon Blanc.",
      "Black pepper": "Pepper is often a grape aroma, particularly in some Syrah wines.",
      "Ripe banana": "Banana can arise during alcoholic fermentation. Brioche is more typical of extended yeast contact."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:same-bottle-fermentation",
    "question": "A producer makes clear sparkling wine by the traditional method. Which task must the cellar team do bottle by bottle that a tank-method producer can do in bulk?",
    "options": [
      "Separate the wine from spent yeast after the second fermentation",
      "Blend the base wines before the second fermentation",
      "Measure the acidity of the original grape juice",
      "Select the grapes for the base wine"
    ],
    "correctAnswer": "Separate the wine from spent yeast after the second fermentation",
    "explanation": "The second fermentation leaves yeast sediment in each traditional-method bottle. With the tank method, the producer can filter the wine in bulk before bottling.",
    "wrongAnswerExplanations": {
      "Blend the base wines before the second fermentation": "Both methods allow the producer to blend base wines in bulk.",
      "Measure the acidity of the original grape juice": "Juice is normally tested in batches before either method begins.",
      "Select the grapes for the base wine": "Fruit selection takes place at harvest, well before individual bottles are filled."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:ancestral-bubbles",
    "question": "A winemaker bottles wine while its first fermentation is still active. Where can the bubbles in the finished bottle come from?",
    "options": [
      "Air enters through the cork as the wine cools",
      "Carbon dioxide enters when the wine is served",
      "A second fermentation starts after more sugar is added",
      "Gas from the first fermentation stays trapped in the bottle"
    ],
    "correctAnswer": "Gas from the first fermentation stays trapped in the bottle",
    "explanation": "The yeast continues to consume sugar and release carbon dioxide. The sealed bottle retains that gas. This is an ancestral method of making sparkling wine.",
    "wrongAnswerExplanations": {
      "Air enters through the cork as the wine cools": "A working seal keeps gas in and limits air entry.",
      "Carbon dioxide enters when the wine is served": "The bubbles can form inside the sealed bottle well before the wine is served.",
      "A second fermentation starts after more sugar is added": "This approach catches the end of the first fermentation, with no separate sugar addition required."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:fractional-sherry-blending",
    "question": "A Sherry producer wants a consistent style year after year. What does the system called a solera help the producer do?",
    "options": [
      "Keep every harvest entirely separate until bottling",
      "Replenish older wine with portions of younger wine",
      "Move the entire youngest batch to the oldest barrel",
      "Hold the entire stock until it reaches a single age"
    ],
    "correctAnswer": "Replenish older wine with portions of younger wine",
    "explanation": "A solera draws off part of an older tier for bottling and replenishes it with wine from a younger tier. Repeating this step blends wines across years.",
    "wrongAnswerExplanations": {
      "Keep every harvest entirely separate until bottling": "Keeping harvests separate preserves vintage differences rather than blending them over time.",
      "Move the entire youngest batch to the oldest barrel": "The system transfers fractions, leaving some wine of previous ages in each tier.",
      "Hold the entire stock until it reaches a single age": "A working solera contains wines of different ages."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:sherry-yeast-layer",
    "question": "A dry Sherry matures under a natural layer of yeast. What changes because the layer is there?",
    "options": [
      "The wine becomes richer mainly through oxidation",
      "The wine keeps all the sugar that was in the grapes",
      "The wine is shielded from much of the direct contact with air",
      "The wine picks up bubbles as if it were in a sealed bottle"
    ],
    "correctAnswer": "The wine is shielded from much of the direct contact with air",
    "explanation": "The yeast layer, called flor, protects the wine from direct oxidation and changes its aroma as the yeast grows.",
    "wrongAnswerExplanations": {
      "The wine becomes richer mainly through oxidation": "Oxidative styles develop with more direct exposure to air.",
      "The wine keeps all the sugar that was in the grapes": "This style of Sherry is already dry. The yeast layer does not restore sugar.",
      "The wine picks up bubbles as if it were in a sealed bottle": "The wine ages in a barrel with space for yeast to grow, not a pressurized bottle."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:late-harvest-label",
    "question": "One wine is labeled late harvest. What can you infer before tasting it?",
    "options": [
      "The grapes were picked later, but the final sweetness can vary",
      "The grapes came from a cooler site, but the alcohol must be high",
      "The wine aged longer in oak, but its fruit came from the regular harvest",
      "The wine was bottled later, but the fruit was picked at the usual time"
    ],
    "correctAnswer": "The grapes were picked later, but the final sweetness can vary",
    "explanation": "The fruit stayed on the vine longer than the regular harvest. The final sweetness still depends on how much sugar ferments.",
    "wrongAnswerExplanations": {
      "The grapes came from a cooler site, but the alcohol must be high": "A later pick does not by itself determine site climate or final alcohol.",
      "The wine aged longer in oak, but its fruit came from the regular harvest": "Late harvest describes grape picking, not the length of time in a barrel.",
      "The wine was bottled later, but the fruit was picked at the usual time": "The word harvest refers to when the fruit was picked."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:sugar-before-fermentation",
    "question": "In a cool year, a producer adds a little sugar to juice before fermentation where permitted. If the added sugar fully ferments, what effect is intended?",
    "options": [
      "A sweeter finished wine",
      "A darker color in the finished wine",
      "A higher level of acidity",
      "A higher level of alcohol"
    ],
    "correctAnswer": "A higher level of alcohol",
    "explanation": "Yeast consumes the added sugar and produces more alcohol. Adding it before fermentation is a different choice from leaving sugar in the finished wine.",
    "wrongAnswerExplanations": {
      "A sweeter finished wine": "If the added sugar ferments fully, it does not remain as sweetness.",
      "A darker color in the finished wine": "Sugar addition does not supply red pigments.",
      "A higher level of acidity": "The intended change is potential alcohol. Sugar does not directly add tartness."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:adjusting-low-acidity",
    "question": "A white grape juice tastes flat and its pH is higher than the winemaker wants. Which adjustment most directly addresses both concerns?",
    "options": [
      "Add a small amount of fermentable sugar",
      "Add an approved wine acid in a measured amount",
      "Stir the juice with the settled solids",
      "Increase the amount of new oak used in aging"
    ],
    "correctAnswer": "Add an approved wine acid in a measured amount",
    "explanation": "A measured acid addition can bring grape juice into better balance. The winemaker checks the chemistry and taste before deciding the amount.",
    "wrongAnswerExplanations": {
      "Add a small amount of fermentable sugar": "Sugar can raise potential alcohol. It does not directly restore acidity.",
      "Stir the juice with the settled solids": "Stirring solids can affect texture, but it does not directly add acidity.",
      "Increase the amount of new oak used in aging": "Oak changes aroma and structure, rather than correcting low juice acidity directly."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:sparkling-wine-stopper",
    "question": "A sparkling wine will be served again tomorrow. Which closure is designed to hold back the gas in the opened bottle?",
    "options": [
      "A standard still-wine vacuum stopper",
      "A foil sleeve fitted over the bottle neck",
      "A hinged clamp-on pressure stopper",
      "A loose tasting cork set into the opening"
    ],
    "correctAnswer": "A hinged clamp-on pressure stopper",
    "explanation": "A sparkling-wine stopper clamps to the neck and makes a pressure-resistant seal. Refrigeration also helps the wine hold its dissolved gas.",
    "wrongAnswerExplanations": {
      "A standard still-wine vacuum stopper": "A vacuum stopper is meant for still wine. Removing air can draw dissolved gas out of sparkling wine.",
      "A foil sleeve fitted over the bottle neck": "Foil cannot make a pressure-resistant seal.",
      "A loose tasting cork set into the opening": "A loose cork can leak or be pushed out by pressure."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:whole-bunch-fermentation",
    "question": "One red ferments with some ripe stems still attached. The other uses berries from the same lot with the stems removed. What difference can the stems contribute?",
    "options": [
      "More grip and some herbal or spicy notes",
      "More sweetness from unfermented grape juice",
      "More buttery aromas from malolactic fermentation",
      "More vanilla from contact with toasted wood"
    ],
    "correctAnswer": "More grip and some herbal or spicy notes",
    "explanation": "Ripened stems can add structural tannin and sometimes herbal or spicy notes. The effect depends on the fruit and how the fermentation is handled.",
    "wrongAnswerExplanations": {
      "More sweetness from unfermented grape juice": "Including stems does not automatically stop the yeast from consuming grape sugar.",
      "More buttery aromas from malolactic fermentation": "Buttery aromas have a separate cause often associated with malolactic fermentation.",
      "More vanilla from contact with toasted wood": "Grapevine stems do not contribute the same compounds as a toasted oak barrel."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:fruit-sorting",
    "question": "A cellar crew inspects freshly picked grapes on a moving table. What is the main purpose of this pass?",
    "options": [
      "To rinse wild yeast off the berry skins",
      "To estimate sugar levels from berry size",
      "To bring the fruit down to fermentation temperature",
      "To pick out damaged fruit and stray leaves"
    ],
    "correctAnswer": "To pick out damaged fruit and stray leaves",
    "explanation": "The moving table lets the crew spot and remove debris and fruit that could spoil the flavor of the batch.",
    "wrongAnswerExplanations": {
      "To rinse wild yeast off the berry skins": "A visual inspection cannot remove the naturally occurring yeast on berry skins.",
      "To estimate sugar levels from berry size": "Juice testing gives a more reliable sugar reading than berry size.",
      "To bring the fruit down to fermentation temperature": "Cooling requires separate equipment or cold storage."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:gentle-pressing",
    "question": "A winemaker presses a white grape lot gently and stops before the last bit of juice comes out. What trade-off is the producer making?",
    "options": [
      "More juice but less fruit aroma",
      "Less juice with less risk of harsh extraction",
      "More juice with lower acidity",
      "Less juice with higher potential alcohol"
    ],
    "correctAnswer": "Less juice with less risk of harsh extraction",
    "explanation": "Harder pressing can extract more juice, but it can also draw out unwanted bitterness or astringency from grape solids. A gentle press favors finesse over volume.",
    "wrongAnswerExplanations": {
      "More juice but less fruit aroma": "Stopping early gives up part of the juice yield.",
      "More juice with lower acidity": "A firmer press yields more juice, but this producer is stopping early.",
      "Less juice with higher potential alcohol": "Press pressure does not reliably raise the sugar concentration or potential alcohol."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:press-fraction-in-blend",
    "question": "A producer has red wine that drained freely and another lot squeezed from the fermented skins. Which lot is most useful to trial if the blend needs more grip?",
    "options": [
      "The freely drained lot, because it sat above the skins",
      "The freely drained lot, because it already contains more tannin",
      "The pressed lot, because pressure can draw more tannin from solids",
      "The pressed lot, because pressure removes most of the wine’s tannin"
    ],
    "correctAnswer": "The pressed lot, because pressure can draw more tannin from solids",
    "explanation": "The pressed portion often contains more tannin. It can be blended in gradually to add structure without overwhelming the rest of the wine.",
    "wrongAnswerExplanations": {
      "The freely drained lot, because it sat above the skins": "Its position in the tank does not make a stronger source of grip.",
      "The freely drained lot, because it already contains more tannin": "Freely drained wine is generally softer than the pressed fraction from the same ferment.",
      "The pressed lot, because pressure removes most of the wine’s tannin": "Pressing tends to extract additional compounds from skins and seeds."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:settling-white-juice",
    "question": "Freshly pressed white juice contains a lot of fine grape particles. Why might the winemaker cool it and let it sit before starting fermentation?",
    "options": [
      "To let solids settle before fermentation starts",
      "To concentrate the juice by letting water evaporate",
      "To make the grape solids release more tannin",
      "To make fermentation finish before the solids drop"
    ],
    "correctAnswer": "To let solids settle before fermentation starts",
    "explanation": "Cooling helps delay fermentation while solids settle. The winemaker can then take clearer juice from above the sediment.",
    "wrongAnswerExplanations": {
      "To concentrate the juice by letting water evaporate": "Cooling in a settling tank is not a concentration method.",
      "To make the grape solids release more tannin": "Removing excessive solids is the aim, rather than extracting more grip.",
      "To make fermentation finish before the solids drop": "Cooling slows yeast activity. Fermentation is normally started after this settling step."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:checking-glass-odor",
    "question": "One glass of wine smells like scented dish soap. What is the simplest way to check whether the smell came from the glass?",
    "options": [
      "Compare it with a different wine in another glass",
      "Wait for the original glass to warm before smelling again",
      "Add a little water to the original glass and smell it",
      "Pour the same wine into a fresh, clean glass and compare"
    ],
    "correctAnswer": "Pour the same wine into a fresh, clean glass and compare",
    "explanation": "A fresh pour from the same bottle into a clean, neutral-smelling glass keeps the wine constant while changing the glass.",
    "wrongAnswerExplanations": {
      "Compare it with a different wine in another glass": "Changing both the wine and the glass makes the source harder to identify.",
      "Wait for the original glass to warm before smelling again": "Warming can change aroma intensity without identifying the source.",
      "Add a little water to the original glass and smell it": "Dilution changes the sample while leaving it in the same glass."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:tasting-order",
    "question": "A flight contains a dry white, a dry red, and a sweet dessert wine. What is a good reason to leave the dessert wine until last?",
    "options": [
      "Dessert wine needs extra time to develop alcohol in the glass",
      "A sweet sip can make the dry wines that follow taste sharper",
      "Dessert wine will increase the residual sugar of the earlier samples",
      "A sweet sip makes it easier to compare tannin levels in later reds"
    ],
    "correctAnswer": "A sweet sip can make the dry wines that follow taste sharper",
    "explanation": "A sweet wine can briefly change your perception, making a later dry sample seem sharper or leaner.",
    "wrongAnswerExplanations": {
      "Dessert wine needs extra time to develop alcohol in the glass": "Alcohol in the wine does not develop while it sits in the glass.",
      "Dessert wine will increase the residual sugar of the earlier samples": "The composition of the earlier wines does not change. The order affects your palate.",
      "A sweet sip makes it easier to compare tannin levels in later reds": "Sweetness can change how all the later wines come across, including their balance and bitterness."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:single-blind-tasting",
    "question": "A host knows the identity of each bottle, but the guests see no labels. Which term describes who knows the wines’ identities?",
    "options": [
      "Double-blind tasting",
      "Open-label tasting",
      "Single-blind tasting",
      "Vertical tasting"
    ],
    "correctAnswer": "Single-blind tasting",
    "explanation": "In a single-blind tasting, guests do not know the wines’ identities while the host does. The flight can contain any combination of years.",
    "wrongAnswerExplanations": {
      "Double-blind tasting": "In a double-blind setup, the person presenting the wines and the guests both lack that information.",
      "Open-label tasting": "An open-label tasting gives the guests the wines’ identities.",
      "Vertical tasting": "A vertical describes a set of different vintages. It can be served blind or with labels visible."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:same-year-tasting",
    "question": "A host shows the labels on three Oregon Pinot Noirs from different producers, each from the 2022 harvest. What is this format called?",
    "options": [
      "Horizontal tasting",
      "Vertical tasting",
      "Single-blind tasting",
      "Double-blind tasting"
    ],
    "correctAnswer": "Horizontal tasting",
    "explanation": "A horizontal tasting compares different wines from the same vintage.",
    "wrongAnswerExplanations": {
      "Vertical tasting": "A vertical tasting compares different years of the same wine.",
      "Single-blind tasting": "Single-blind tasters do not see the identities of the wines.",
      "Double-blind tasting": "In a double-blind tasting both the host presenting the wines and the guests lack the identities."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:same-wine-multiple-years",
    "question": "A producer pours its 2018, 2020 and 2022 reds from the same vineyard, made with the same grape and cellar methods. Which two factors should you consider first when explaining the flavor differences?",
    "options": [
      "Vineyard elevation and seasonal rainfall",
      "Length of bottle aging and vineyard slope",
      "Soil type and growing-season temperatures",
      "Seasonal weather and length of bottle aging"
    ],
    "correctAnswer": "Seasonal weather and length of bottle aging",
    "explanation": "Each vintage reflects a different growing season. The older wines have also had more time to develop in bottle.",
    "wrongAnswerExplanations": {
      "Vineyard elevation and seasonal rainfall": "Rainfall varies, but the elevation of the vineyard stays the same.",
      "Length of bottle aging and vineyard slope": "Bottle age matters, but the vineyard slope is shared by these wines.",
      "Soil type and growing-season temperatures": "Temperature can differ from year to year, but the vineyard soil is shared."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:cuvee-on-label",
    "question": "A producer labels two different releases with distinct cuvée names. What do those names generally help identify?",
    "options": [
      "The date each group of grapes was picked",
      "The particular blend or batch in each bottle",
      "The legal boundary of the grape-growing area",
      "The time each wine spent in a barrel"
    ],
    "correctAnswer": "The particular blend or batch in each bottle",
    "explanation": "A cuvée usually identifies a particular blend or batch. The word alone does not guarantee a vintage, grape, or quality level.",
    "wrongAnswerExplanations": {
      "The date each group of grapes was picked": "A cuvée may use fruit from multiple lots or dates.",
      "The legal boundary of the grape-growing area": "An appellation names a geographic origin.",
      "The time each wine spent in a barrel": "A cuvée name does not state an aging period by itself."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:reserve-on-label",
    "question": "Two producers from different regions both put “Reserve” on a label. What should you check to find out how each wine was selected or aged?",
    "options": [
      "Whether the labels show a similar bottle design",
      "Whether both wines use the same type of closure",
      "The region’s rules and the producer’s winemaking notes",
      "Whether the labels list the same alcohol percentage"
    ],
    "correctAnswer": "The region’s rules and the producer’s winemaking notes",
    "explanation": "Reserve can have a regulated meaning in some regions and a producer-specific meaning in others. The regional rules and the producer’s notes help interpret it.",
    "wrongAnswerExplanations": {
      "Whether the labels show a similar bottle design": "Design does not establish what Reserve means.",
      "Whether both wines use the same type of closure": "A closure does not define the selection or aging method.",
      "Whether the labels list the same alcohol percentage": "Alcohol percentage does not establish a Reserve designation."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:appellation-on-label",
    "question": "Napa Valley, Rioja, and Champagne can appear on a bottle as legally recognized geographic names. What is the general wine term for this type of name?",
    "options": [
      "Appellation",
      "Vintage",
      "Cuvée",
      "Reserve"
    ],
    "correctAnswer": "Appellation",
    "explanation": "An appellation identifies a legally recognized geographic origin. The rules attached to a name vary by jurisdiction.",
    "wrongAnswerExplanations": {
      "Vintage": "Vintage indicates the harvest year.",
      "Cuvée": "A cuvée identifies a blend or batch.",
      "Reserve": "Reserve can refer to selection or aging."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:pdo-vs-pgi",
    "question": "European wine labels can carry a Protected Designation of Origin (PDO) or a Protected Geographical Indication (PGI). Which statement correctly compares their grape-origin rules?",
    "options": [
      "Both categories require 100% of the grapes from the named region",
      "Both categories require at least 85% of the grapes from the named region",
      "PDO requires at least 85% from the named region, while PGI requires 100%",
      "PDO requires 100% from the named region, while PGI requires at least 85%"
    ],
    "correctAnswer": "PDO requires 100% from the named region, while PGI requires at least 85%",
    "explanation": "EU wine rules require all grapes for a PDO wine to come from the named area. The EU minimum for PGI wine is 85%.",
    "wrongAnswerExplanations": {
      "Both categories require 100% of the grapes from the named region": "The all-grapes requirement applies to PDO. The EU minimum for PGI is 85%.",
      "Both categories require at least 85% of the grapes from the named region": "PGI uses the 85% minimum. PDO requires all grapes to come from the named area.",
      "PDO requires at least 85% from the named region, while PGI requires 100%": "PDO has the higher grape-origin requirement."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:monopole-on-label",
    "question": "A French producer describes a named vineyard as a “monopole.” What does that tell you about this vineyard?",
    "options": [
      "Its grapes were harvested by hand",
      "The named site has a single owner",
      "Its vines are all the same age",
      "The producer sells the wine only from the winery"
    ],
    "correctAnswer": "The named site has a single owner",
    "explanation": "A monopole is a vineyard or named site held by one owner. Named vineyard sites can otherwise be divided among several owners.",
    "wrongAnswerExplanations": {
      "Its grapes were harvested by hand": "Ownership and harvest method are separate facts.",
      "Its vines are all the same age": "One owner can manage vines of several ages.",
      "The producer sells the wine only from the winery": "The name concerns the site’s ownership, rather than where its wine is sold."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:wine-merchant",
    "question": "A French bottle names a négociant, or wine merchant. Which activity is characteristic of this business?",
    "options": [
      "Certifying the boundaries of a growing region",
      "Representing a restaurant in wine competitions",
      "Buying grapes or wine to sell under a house label",
      "Grading vineyard sites for a regional authority"
    ],
    "correctAnswer": "Buying grapes or wine to sell under a house label",
    "explanation": "Merchants can buy grapes, juice or finished wine from other producers. Some also farm their own vineyards.",
    "wrongAnswerExplanations": {
      "Certifying the boundaries of a growing region": "Regional authorities oversee official growing boundaries.",
      "Representing a restaurant in wine competitions": "A merchant’s main business is sourcing and selling wine.",
      "Grading vineyard sites for a regional authority": "Official vineyard classifications are separate from a merchant’s sourcing decisions."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:estate-bottled",
    "question": "A U.S. winery wants to use “Estate Bottled.” Which scenario fits the basic federal requirement?",
    "options": [
      "The winery controls all the vineyards and makes and bottles the wine on site within the named AVA",
      "The winery buys finished wine from nearby producers and bottles it on site",
      "The winery grows the grapes but sends the wine elsewhere for processing and bottling",
      "The winery makes and bottles the wine on site using purchased grapes from uncontrolled vineyards"
    ],
    "correctAnswer": "The winery controls all the vineyards and makes and bottles the wine on site within the named AVA",
    "explanation": "The winery must control the grape-growing land, and both vineyard and winery must be in the named AVA. The wine must stay on the winery’s premises through production and bottling.",
    "wrongAnswerExplanations": {
      "The winery buys finished wine from nearby producers and bottles it on site": "Buying finished wine misses the requirement for the winery to process the grapes and keep the wine on its premises.",
      "The winery grows the grapes but sends the wine elsewhere for processing and bottling": "The wine must stay on the winery’s premises through bottling.",
      "The winery makes and bottles the wine on site using purchased grapes from uncontrolled vineyards": "The grape-growing land must be owned or controlled by the winery."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:checking-reductive-aroma",
    "question": "A freshly opened white smells faintly of struck match. What is a reasonable first check before judging whether the aroma persists?",
    "options": [
      "Chill the glass well below normal serving temperature",
      "Add a little water so the aroma is less concentrated",
      "Pour the sample back and seal the bottle tightly",
      "Swirl a small pour, wait briefly, and smell again"
    ],
    "correctAnswer": "Swirl a small pour, wait briefly, and smell again",
    "explanation": "Some mild sulfur aromas can fade with air. Swirl a small pour and check it again after a short wait.",
    "wrongAnswerExplanations": {
      "Chill the glass well below normal serving temperature": "Chilling can mute an aroma temporarily, making persistence harder to judge.",
      "Add a little water so the aroma is less concentrated": "Diluting the wine changes the sample rather than testing whether the aroma fades on its own.",
      "Pour the sample back and seal the bottle tightly": "Sealing the bottle limits the air exposure you are trying to test."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:tasting-alcohol-separately",
    "question": "A dry red feels warm toward the back of your mouth, with little drying sensation on the gums. Which component most directly explains the warmth?",
    "options": [
      "Tannin",
      "Alcohol",
      "Acidity",
      "Grape pigment"
    ],
    "correctAnswer": "Alcohol",
    "explanation": "Alcohol can create warmth in the mouth and throat. Tannin is more closely associated with the drying sensation that is absent here.",
    "wrongAnswerExplanations": {
      "Tannin": "Tannins usually contribute astringency or bitterness.",
      "Acidity": "Acid makes wine taste tart and can trigger salivation.",
      "Grape pigment": "Pigments give the wine its color."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:color-and-tannin",
    "question": "Two dry reds are equally dark in the glass. What is the most reliable way to tell which feels more tannic?",
    "options": [
      "Compare how strongly each wine colors the sides of the glass",
      "Check which wine smells more like dark fruit",
      "Compare the drying sensation each leaves on the gums",
      "Check which wine has the warmer finish"
    ],
    "correctAnswer": "Compare the drying sensation each leaves on the gums",
    "explanation": "Color and astringency can vary independently. Taste each wine and compare the amount and duration of the drying sensation.",
    "wrongAnswerExplanations": {
      "Compare how strongly each wine colors the sides of the glass": "Staining and color depend on pigments and do not reliably measure astringency.",
      "Check which wine smells more like dark fruit": "Fruit aroma does not tell you how the wine feels on the gums.",
      "Check which wine has the warmer finish": "A warm finish can reflect alcohol. Tannin is better judged by astringency."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:red-wine-color-development",
    "question": "A red wine shows a garnet or brick-colored edge when you tilt the glass. What does this color most commonly suggest?",
    "options": [
      "Its pigments have changed with age",
      "Its grapes had unusually high sugar at harvest",
      "It fermented at a relatively low temperature",
      "It was blended with a small amount of rosé"
    ],
    "correctAnswer": "Its pigments have changed with age",
    "explanation": "As red wines age, changes in their pigments can shift the color from ruby or purple toward garnet or brick. Color alone cannot establish an exact age.",
    "wrongAnswerExplanations": {
      "Its grapes had unusually high sugar at harvest": "A brick rim is a poor guide to how sweet the grapes were at harvest.",
      "It fermented at a relatively low temperature": "Fermentation temperature can affect extraction, but a brick rim is more typical of aging.",
      "It was blended with a small amount of rosé": "This shift in hue can occur naturally as red wine develops."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:sparkling-sweetness-labels",
    "question": "On the EU sparkling-wine sweetness scale, which label is the next sweeter category after Brut?",
    "options": [
      "Brut Nature",
      "Extra Brut",
      "Dry (Sec)",
      "Extra Dry"
    ],
    "correctAnswer": "Extra Dry",
    "explanation": "Extra Dry sits immediately above Brut on the scale. Its range is 12–17 g/L of sugar, while Brut is below 12 g/L under the base limits.",
    "wrongAnswerExplanations": {
      "Brut Nature": "Brut Nature is at the drier end of the scale, below Extra Brut.",
      "Extra Brut": "Extra Brut has a lower sugar range than Brut.",
      "Dry (Sec)": "Dry, or Sec, is sweeter still and follows Extra Dry."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:unexpected-fizz",
    "question": "A young wine sold as still is cloudy and has unexpectedly built enough pressure to fizz when opened. Which fault could explain both symptoms?",
    "options": [
      "A high-tannin batch lost some of its pigments",
      "Remaining sugar started fermenting in the bottle",
      "Cold storage caused tartrate crystals to form",
      "Light reacted with aroma compounds in the bottle"
    ],
    "correctAnswer": "Remaining sugar started fermenting in the bottle",
    "explanation": "Yeast can ferment remaining sugar after bottling. That can produce haze and carbon dioxide in a wine intended to be still.",
    "wrongAnswerExplanations": {
      "A high-tannin batch lost some of its pigments": "Pigment settling can create a deposit. It does not produce gas.",
      "Cold storage caused tartrate crystals to form": "Crystals are solid deposits and do not explain built-up pressure.",
      "Light reacted with aroma compounds in the bottle": "Light can cause off-aromas but does not normally create this combination of haze and gas."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "wine:sparkling-glass-shape",
    "question": "For a sparkling wine tasting, why might you choose a glass with a rounded bowl that narrows near the top?",
    "options": [
      "It makes the wine taste sweeter by removing acid",
      "It generates extra alcohol as the wine warms",
      "It gives aromas room to develop and gathers them at the rim",
      "It filters out yeast particles as you pour"
    ],
    "correctAnswer": "It gives aromas room to develop and gathers them at the rim",
    "explanation": "A rounded bowl gives aromas room to develop. The narrowing near the rim helps concentrate them while you smell the wine.",
    "wrongAnswerExplanations": {
      "It makes the wine taste sweeter by removing acid": "Glass shape affects aroma presentation, not the amount of acid in the wine.",
      "It generates extra alcohol as the wine warms": "The shape cannot create alcohol.",
      "It filters out yeast particles as you pour": "The glass does not remove sediment from the pour."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "wine:magnum",
    "question": "A dinner host orders a 1.5-liter bottle, enough for two standard 750-mL bottles. What is this format called?",
    "options": [
      "Half-bottle",
      "Jeroboam",
      "Magnum",
      "Split"
    ],
    "correctAnswer": "Magnum",
    "explanation": "A magnum holds 1.5 liters.",
    "wrongAnswerExplanations": {
      "Half-bottle": "A half-bottle holds 375 mL.",
      "Jeroboam": "A Jeroboam is a larger format. It holds 3 liters in Champagne, and the name is used for 4.5- or 5-liter bottles in Bordeaux.",
      "Split": "A split is much smaller than a magnum. In the United States it commonly holds about 187 mL."
    },
    "category": "wine-language-and-production"
  }
];

const hashText = (value) => {
  let hash = 2166136261;
  for (const char of value) {
    hash ^= char.codePointAt(0);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
};

const placeAnswer = (correctAnswer, wrongAnswers, conceptId) => {
  const options = [...wrongAnswers];
  options.splice(hashText(conceptId) % 4, 0, correctAnswer);
  return options;
};

const regionQuestions = REGION_QUESTIONS.map((item) => ({
  ...item,
  category: 'world-wine-regions',
  options: placeAnswer(item.correctAnswer, Object.keys(item.wrongAnswerExplanations), item.conceptId)
}));

export const ADDITIONAL_WINE_QUESTIONS = [...regionQuestions, ...TASTING_AND_CELLAR_QUESTIONS];
