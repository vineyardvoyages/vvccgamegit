// Curated regional questions and generated wine terminology questions.

const REGION_QUESTIONS = [
  {
    conceptId: 'region:vouvray, france',
    question: 'A Loire Valley producer grows Chenin Blanc in Vouvray. Which range of wines can that one grape make there?',
    correctAnswer: 'Dry, sweet, and sparkling whites',
    explanation: 'Vouvray shows how versatile Chenin Blanc is. It can make dry or sweet still wine, as well as sparkling wine.',
    wrongAnswerExplanations: {
      'Dry still whites only': 'Vouvray also makes sweet and sparkling whites from Chenin Blanc.',
      'Sweet still whites only': 'Sweet Vouvray is one style alongside dry and sparkling versions.',
      'Sparkling whites only': 'Sparkling Vouvray is common, and the region also makes still wines.'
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
    conceptId: 'region:central otago, new zealand',
    question: 'Why can grapes in New Zealand’s inland Central Otago vineyards ripen in sunny days and still retain freshness?',
    correctAnswer: 'Temperatures fall sharply at night, slowing acid loss',
    explanation: 'Central Otago’s inland valleys often have a marked day-to-night temperature swing. Cool nights can help ripening grapes retain acidity.',
    wrongAnswerExplanations: {
      'Warm nights speed up both ripening and acid retention': 'Warm nights tend to speed acid loss. Cooler nights help preserve freshness.',
      'Acidity rises when vines receive more midday sun': 'Sun supports ripening, during which grape acidity generally declines.',
      'Ocean fog blankets the inland vineyards every day': 'The region’s inland setting gives it more continental conditions. The day-to-night temperature swing matters here.'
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

const TERM_FACTS = [
  {
    "conceptId": "term:pomace",
    "term": "pomace",
    "definition": "the skins, seeds, and other solids left after grapes are pressed",
    "explanation": "Pomace can be composted, distilled into spirits such as grappa, or reused in other products instead of being discarded.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:bâtonnage",
    "term": "bâtonnage",
    "definition": "stirring the lees during wine aging",
    "explanation": "Stirring fine lees can release compounds that build creaminess and body, especially in some barrel-aged white wines.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:cold soak",
    "term": "cold soak",
    "definition": "a cool pre-fermentation maceration used to extract color and aroma with little alcohol present",
    "explanation": "Because little alcohol is present before fermentation, a cold soak emphasizes water-soluble color and aroma extraction.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:tirage",
    "term": "tirage",
    "definition": "the addition of yeast and sugar that starts the second fermentation for traditional-method sparkling wine",
    "explanation": "The tirage addition creates the carbon dioxide that becomes trapped as bubbles during bottle fermentation.",
    "subGroup": "sparkling-production"
  },
  {
    "conceptId": "term:autolysis",
    "term": "autolysis",
    "definition": "the breakdown of yeast cells that can add bread or biscuit notes during lees aging",
    "explanation": "As yeast cells break down during lees aging, they can contribute brioche, biscuit, and pastry-like complexity.",
    "subGroup": "sparkling-production"
  },
  {
    "conceptId": "term:traditional method",
    "term": "traditional method",
    "definition": "a sparkling-wine process in which the second fermentation occurs in the bottle sold",
    "explanation": "Bottle fermentation and lees aging make this method especially suited to fine, complex sparkling wine.",
    "subGroup": "sparkling-production"
  },
  {
    "conceptId": "term:pétillant naturel",
    "term": "pétillant naturel",
    "definition": "sparkling wine bottled before its first fermentation has finished",
    "explanation": "Often shortened to pét-nat, this ancestral-method style captures bubbles by bottling before the first fermentation ends.",
    "subGroup": "sparkling-production"
  },
  {
    "conceptId": "term:solera",
    "term": "solera",
    "definition": "a fractional blending system that mixes younger wine with progressively older wine",
    "explanation": "Repeatedly blending younger wine into older tiers helps maintain a consistent mature house style over time.",
    "subGroup": "cellar-oxygen-management"
  },
  {
    "conceptId": "term:flor",
    "term": "flor",
    "definition": "a film of yeast that protects some Sherries from oxygen while shaping their flavor",
    "explanation": "Flor consumes oxygen and alcohol-related compounds, helping create the saline, nutty character of biologically aged Sherry.",
    "subGroup": "cellar-oxygen-management"
  },
  {
    "conceptId": "term:late harvest",
    "term": "late harvest",
    "definition": "wine made from grapes left on the vine longer to accumulate sugar and flavor",
    "explanation": "Extra hang time can raise sugar and flavor concentration, although the finished wine may be dry or sweet depending on fermentation.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:chaptalization",
    "term": "chaptalization",
    "definition": "adding sugar before or during fermentation to raise potential alcohol rather than sweetness",
    "explanation": "Where permitted, the goal is adequate alcohol after fermentation—not making the finished wine taste sweet.",
    "subGroup": "must-adjustments-and-grape-chemistry"
  },
  {
    "conceptId": "term:acidification",
    "term": "acidification",
    "definition": "adding acid to must or wine to increase freshness and lower pH",
    "explanation": "Winemakers may acidify warm-climate fruit to improve freshness, microbial stability, and balance.",
    "subGroup": "must-adjustments-and-grape-chemistry"
  },
  {
    "conceptId": "term:deacidification",
    "term": "deacidification",
    "definition": "reducing excessive acidity in must or wine",
    "explanation": "Reducing excessive acidity can make a sharply tart wine more balanced without adding sweetness.",
    "subGroup": "must-adjustments-and-grape-chemistry"
  },
  {
    "conceptId": "term:whole-cluster fermentation",
    "term": "whole-cluster fermentation",
    "definition": "fermenting grapes with some or all stems and bunches intact",
    "explanation": "Including stems and intact bunches can change tannin, aroma, and fermentation behavior, so winemakers use it selectively.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:destemming",
    "term": "destemming",
    "definition": "removing grapes from their stems before fermentation",
    "explanation": "Removing stems helps a winemaker control herbal flavors and stem-derived tannin before fermentation.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:crushing",
    "term": "crushing",
    "definition": "breaking grape skins to release juice before fermentation",
    "explanation": "Crushing breaks skins and releases juice, while destemming is the separate act of removing berries from stems.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:press wine",
    "term": "press wine",
    "definition": "wine obtained by applying pressure to fermented grape solids",
    "explanation": "Press wine is usually more tannic and structured than free-run wine, so it may be blended back in carefully.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:free-run juice",
    "term": "free-run juice",
    "definition": "juice or wine that flows without heavy pressing",
    "explanation": "Free-run liquid generally has softer tannin than press wine because it drains with little mechanical pressure.",
    "subGroup": "cellar-production"
  },
  {
    "conceptId": "term:acidity",
    "term": "acidity",
    "definition": "the component that gives wine freshness, tartness, and structural lift",
    "explanation": "Acidity makes wine refreshing, supports balance with sweetness, and contributes to aging potential.",
    "subGroup": "tasting-sensory"
  },
  {
    "conceptId": "term:aroma",
    "term": "aroma",
    "definition": "a smell perceived from wine, often including primary fruit or floral notes",
    "explanation": "Primary aromas often come from grapes, while fermentation and aging can add secondary and tertiary notes.",
    "subGroup": "tasting-sensory"
  },
  {
    "conceptId": "term:blind tasting",
    "term": "blind tasting",
    "definition": "evaluating wine without knowing its identity",
    "explanation": "Removing label cues helps tasters focus on evidence in the glass rather than reputation or price.",
    "subGroup": "tasting-format"
  },
  {
    "conceptId": "term:horizontal tasting",
    "term": "horizontal tasting",
    "definition": "comparing different wines from the same vintage or closely matched context",
    "explanation": "A horizontal lineup highlights differences among producers or sites while holding the vintage broadly constant.",
    "subGroup": "tasting-format"
  },
  {
    "conceptId": "term:vertical tasting",
    "term": "vertical tasting",
    "definition": "comparing multiple vintages of the same wine or producer",
    "explanation": "A vertical shows how one wine changes across growing seasons and bottle age.",
    "subGroup": "tasting-format"
  },
  {
    "conceptId": "term:cuvée",
    "term": "cuvée",
    "definition": "a selected blend or batch of wine",
    "explanation": "The word can identify a particular blend or bottling, but its precise significance depends on the producer and region.",
    "subGroup": "labels-trade-and-format"
  },
  {
    "conceptId": "term:reserve",
    "term": "reserve",
    "definition": "a term suggesting special selection or aging whose legal meaning varies by place",
    "explanation": "Because reserve is not regulated everywhere, guests should look beyond the word to the producer's actual aging and selection practices.",
    "subGroup": "labels-trade-and-format"
  },
  {
    "conceptId": "term:appellation",
    "term": "appellation",
    "definition": "a legally defined geographic wine origin with associated rules",
    "explanation": "Appellations connect wine to place and may regulate grapes, yields, production methods, or aging.",
    "subGroup": "labels-trade-and-format"
  },
  {
    "conceptId": "term:protected designation of origin",
    "term": "Protected Designation of Origin",
    "definition": "an EU category linking a product to a defined place and production rules",
    "explanation": "PDO is the EU's broad legal framework for products whose identity and production are tied to a defined place.",
    "subGroup": "labels-trade-and-format"
  },
  {
    "conceptId": "term:monopole",
    "term": "monopole",
    "definition": "a vineyard appellation or named site controlled by a single owner",
    "explanation": "Monopoles are especially notable in Burgundy, where most named vineyards are divided among many owners.",
    "subGroup": "labels-trade-and-format"
  },
  {
    "conceptId": "term:négociant",
    "term": "négociant",
    "definition": "a merchant who buys grapes, must, or wine and sells wine under its own name",
    "explanation": "A négociant may make, blend, age, and market wine without owning every vineyard that supplied it.",
    "subGroup": "labels-trade-and-format"
  },
  {
    "conceptId": "term:estate bottled",
    "term": "estate bottled",
    "definition": "wine produced and bottled by the estate from grapes it controls, subject to local legal definitions",
    "explanation": "Estate wording usually signals tighter control of growing and production, but the exact legal requirements depend on jurisdiction.",
    "subGroup": "labels-trade-and-format"
  },
  {
    "conceptId": "term:reduction",
    "term": "reduction",
    "definition": "aromas caused by limited oxygen exposure, sometimes resembling struck match or rotten egg",
    "explanation": "A little reduction may dissipate with air, while severe sulfur aromas can signal a cellar problem.",
    "subGroup": "cellar-oxygen-management"
  },
  {
    "conceptId": "term:aeration",
    "term": "aeration",
    "definition": "deliberately exposing wine to air",
    "explanation": "Controlled air exposure can open aromas, but excessive oxygen eventually risks oxidation.",
    "subGroup": "cellar-oxygen-management"
  },
  {
    "conceptId": "term:phenolics",
    "term": "phenolics",
    "definition": "a broad group of compounds including tannins, pigments, and many flavor-related substances",
    "explanation": "Phenolics influence color, bitterness, astringency, and aging behavior, especially in red wine.",
    "subGroup": "must-adjustments-and-grape-chemistry"
  },
  {
    "conceptId": "term:anthocyanins",
    "term": "anthocyanins",
    "definition": "the pigments responsible for much of a red grape skin's color",
    "explanation": "These red-blue pigments are extracted from skins and interact with tannins as red wine ages.",
    "subGroup": "must-adjustments-and-grape-chemistry"
  },
  {
    "conceptId": "term:brut",
    "term": "Brut",
    "definition": "a widely used dry sparkling-wine category with more sugar allowed than Extra Brut but less than Extra Dry",
    "explanation": "Brut is dry, but it generally allows more sugar than Extra Brut and less than Extra Dry.",
    "subGroup": "sparkling-sweetness"
  },
  {
    "conceptId": "term:extra brut",
    "term": "Extra Brut",
    "definition": "a very dry sparkling-wine category with less sugar than Brut but generally more than Brut Nature",
    "explanation": "Extra Brut signals a very low dosage range and a particularly dry sparkling-wine style.",
    "subGroup": "sparkling-sweetness"
  },
  {
    "conceptId": "term:demi-sec",
    "term": "Demi-Sec",
    "definition": "a sweet sparkling-wine category, sweeter than Extra Dry but less sweet than Doux",
    "explanation": "Demi-Sec contains noticeably more sugar than Brut and is often paired with fruit or lightly sweet desserts.",
    "subGroup": "sparkling-sweetness"
  },
  {
    "conceptId": "term:magnum",
    "term": "magnum",
    "definition": "a wine bottle holding 1.5 liters, equal to two standard bottles",
    "explanation": "A 1.5-liter magnum equals two standard bottles and can age wine slowly because it has less oxygen relative to its volume.",
    "subGroup": "bottle-format"
  }
];

// These comparable concepts improve distractors without adding more questions.
const TERM_DISTRACTOR_FACTS = [
  {
    conceptId: 'distractor:brut-nature',
    term: 'Brut Nature (Zero Dosage)',
    definition: 'a bone-dry sparkling-wine category with no added sugar in the dosage and less than 3 g/L of residual sugar',
    subGroup: 'sparkling-sweetness'
  },
  {
    conceptId: 'distractor:extra-dry',
    term: 'Extra Dry',
    definition: 'an off-dry sparkling-wine category that is slightly sweeter than Brut',
    subGroup: 'sparkling-sweetness'
  },
  {
    conceptId: 'distractor:doux',
    term: 'Doux',
    definition: 'the sweetest sparkling-wine category, containing more than 50 grams of sugar per liter',
    subGroup: 'sparkling-sweetness'
  },
  {
    conceptId: 'distractor:riddling',
    term: 'riddling',
    definition: 'gradually turning and tilting sparkling-wine bottles so yeast sediment collects in the neck',
    subGroup: 'sparkling-production'
  },
  {
    conceptId: 'distractor:disgorgement',
    term: 'disgorgement',
    definition: 'removing collected yeast sediment from the neck of a sparkling-wine bottle',
    subGroup: 'sparkling-production'
  },
  {
    conceptId: 'distractor:dosage',
    term: 'dosage',
    definition: 'adding a small amount of wine and usually sugar after disgorgement to set the final sweetness',
    subGroup: 'sparkling-production'
  },
  {
    conceptId: 'distractor:tank-method',
    term: 'tank method (Charmat)',
    definition: 'a sparkling-wine process in which the second fermentation takes place in a pressurized tank rather than individual bottles',
    subGroup: 'sparkling-production'
  },
  {
    conceptId: 'distractor:tannin',
    term: 'tannin',
    definition: 'the group of phenolic compounds that creates drying and astringent sensations',
    subGroup: 'tasting-sensory'
  },
  {
    conceptId: 'distractor:body',
    term: 'body',
    definition: 'the perceived weight and fullness of a wine in the mouth',
    subGroup: 'tasting-sensory'
  },
  {
    conceptId: 'distractor:bouquet',
    term: 'bouquet',
    definition: "a wine's developed aromas, especially those associated with fermentation and aging",
    subGroup: 'tasting-sensory'
  },
  {
    conceptId: 'distractor:finish',
    term: 'finish',
    definition: 'the flavors and sensations that linger after wine is swallowed or tasted',
    subGroup: 'tasting-sensory'
  },
  {
    conceptId: 'distractor:mouthfeel',
    term: 'mouthfeel',
    definition: 'the combined tactile sensations a wine creates in the mouth',
    subGroup: 'tasting-sensory'
  },
  {
    conceptId: 'distractor:double-blind-tasting',
    term: 'double-blind tasting',
    definition: "a tasting in which neither the server pouring the wine nor the taster knows the wine's identity",
    subGroup: 'tasting-format'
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

const chooseComparableDistractors = (items, item) =>
  items
    .filter((candidate) =>
      candidate.conceptId !== item.conceptId
      && candidate.subGroup === item.subGroup
    )
    .map((candidate) => ({
      candidate,
      rank: hashText(`${item.conceptId}|${candidate.conceptId}`)
    }))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 3)
    .map(({ candidate }) => candidate);

const placeAnswer = (correctAnswer, wrongAnswers, conceptId) => {
  const options = [...wrongAnswers];
  options.splice(hashText(conceptId) % 4, 0, correctAnswer);
  return options;
};

const capitalizeFirst = (str) =>
  str ? str.charAt(0).toUpperCase() + str.slice(1) : str;

const regionQuestions = REGION_QUESTIONS.map((item) => ({
  ...item,
  category: 'world-wine-regions',
  options: placeAnswer(item.correctAnswer, Object.keys(item.wrongAnswerExplanations), item.conceptId)
}));

const termPromptLead = {
  'cellar-production': 'A cellar note describes',
  'sparkling-production': 'During sparkling-wine production, a winemaker describes',
  'sparkling-sweetness': 'On a sparkling-wine label, a guest encounters',
  'cellar-oxygen-management': 'In the cellar, a winemaker describes',
  'must-adjustments-and-grape-chemistry': 'In the cellar, a winemaker describes',
  'tasting-sensory': 'At a guided tasting, the host describes',
  'tasting-format': 'At a guided tasting, the host describes',
  'labels-trade-and-format': 'On a label or trade sheet, a guest encounters',
  'bottle-format': 'In a discussion of bottle formats, a guest encounters'
};

const SPECIAL_TERM_CHOICES = {
  'whole-cluster fermentation': {
    wrongAnswers: [
      'destemmed-berry fermentation',
      'pre-fermentation cold soak',
      'intracellular carbonic maceration'
    ],
    explanations: {
      'destemmed-berry fermentation':
        'Destemmed-berry fermentation removes stems rather than keeping bunches intact.',
      'pre-fermentation cold soak':
        'A cold soak holds crushed fruit at low temperature before alcoholic fermentation.',
      'intracellular carbonic maceration':
        'Carbonic maceration begins inside intact berries in a carbon-dioxide-rich environment.'
    }
  },
  'Protected Designation of Origin': {
    wrongAnswers: [
      'Protected Geographical Indication',
      'Traditional Speciality Guaranteed',
      'Geographical indication without production rules'
    ],
    explanations: {
      'Protected Geographical Indication':
        'PGI also links a product to place, but generally requires a less complete connection than PDO.',
      'Traditional Speciality Guaranteed':
        'TSG protects a traditional recipe or production method rather than a defined geographic origin.',
      'Geographical indication without production rules':
        'A PDO includes defined origin and production requirements rather than place-name use alone.'
    }
  },
  magnum: {
    options: [
      'demi (half-bottle)',
      'jeroboam (double magnum)',
      'magnum',
      'split (piccolo)'
    ],
    wrongAnswers: [
      'demi (half-bottle)',
      'jeroboam (double magnum)',
      'split (piccolo)'
    ],
    explanations: {
      'demi (half-bottle)':
        'A demi or half-bottle holds 375 milliliters, equal to half of a standard 750-milliliter bottle.',
      'jeroboam (double magnum)':
        'A jeroboam holds 3.0 liters (four standard bottles) in sparkling wine and Burgundy, or 4.5 liters in still Bordeaux.',
      'split (piccolo)':
        'A split or piccolo holds 187.5 milliliters, equal to one-quarter of a standard bottle (a single-glass serving).'
    }
  }
};

const termQuestions = TERM_FACTS.map((item) => {
  const special = SPECIAL_TERM_CHOICES[item.term];
  const distractors = special
    ? []
    : chooseComparableDistractors(
      [...TERM_FACTS, ...TERM_DISTRACTOR_FACTS],
      item
    );
  const wrongAnswers = special
    ? special.wrongAnswers
    : distractors.map((candidate) => candidate.term);
  const wrongAnswerExplanations = special
    ? Object.fromEntries(
      Object.entries(special.explanations).map(([answer, explanation]) => [
        answer,
        capitalizeFirst(explanation)
      ])
    )
    : Object.fromEntries(
      distractors.map((candidate) => [
        candidate.term,
        capitalizeFirst(`${candidate.term} means ${candidate.definition}.`)
      ])
    );

  return {
    conceptId: item.conceptId,
    category: 'wine-language-and-production',
    question: `${termPromptLead[item.subGroup]} ${item.definition}. Which term fits?`,
    options: special?.options
      || placeAnswer(item.term, wrongAnswers, item.conceptId),
    correctAnswer: item.term,
    explanation: capitalizeFirst(
      `${item.term} means ${item.definition}. ${item.explanation}`
    ),
    wrongAnswerExplanations
  };
});

export const ADDITIONAL_WINE_QUESTIONS = [...regionQuestions, ...termQuestions];

