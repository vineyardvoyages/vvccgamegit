import { ADDITIONAL_WINE_QUESTIONS } from './additionalQuestions';

const BASE_WINE_QUESTIONS = [
  {
    "question": "Which of the following is a red grape varietal?",
    "options": [
      "Chardonnay",
      "Sauvignon Blanc",
      "Merlot",
      "Pinot Grigio"
    ],
    "correctAnswer": "Merlot",
    "explanation": "Merlot is a popular red grape varietal known for its soft, approachable wines.",
    "wrongAnswerExplanations": {
      "Chardonnay": "Chardonnay is a white grape varietal, not red.",
      "Sauvignon Blanc": "Sauvignon Blanc is a white grape varietal known for its crisp, acidic character.",
      "Pinot Grigio": "Pinot Grigio (also called Pinot Gris) is a white grape varietal."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "What is 'terroir' in winemaking?",
    "options": [
      "The yeast strain naturally present on grape skins",
      "The natural environment—soil, topography, and climate—where grapes grow",
      "The legal aging rules set by a regional wine board",
      "The winter-pruning method used to control crop yield"
    ],
    "correctAnswer": "The natural environment—soil, topography, and climate—where grapes grow",
    "explanation": "Terroir is the combined influence of a site's climate, soil, topography, and other growing conditions on grapes and the wine they produce.",
    "wrongAnswerExplanations": {
      "The yeast strain naturally present on grape skins": "Native yeast can affect fermentation, but it is only one biological factor and does not define terroir.",
      "The legal aging rules set by a regional wine board": "Production rules belong to an appellation system rather than the natural environment.",
      "The winter-pruning method used to control crop yield": "Pruning is a vineyard practice, not the complete environmental setting described by terroir."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "Which two countries routinely trade places as the world's largest wine producer by annual volume?",
    "options": [
      "Italy and France",
      "Spain and Portugal",
      "United States and Argentina",
      "Germany and Austria"
    ],
    "correctAnswer": "Italy and France",
    "explanation": "Italy and France regularly occupy the top two positions, and weather can change which country leads in a particular harvest. France led in 2023, while Italy led in 2024.",
    "wrongAnswerExplanations": {
      "Spain and Portugal": "Spain is a major producer and has vast vineyard area, but this pair does not routinely hold both top production positions.",
      "United States and Argentina": "Both are important New World producers, but their annual volumes are below Italy and France.",
      "Germany and Austria": "These countries are renowned for quality wine but produce far less total volume than Italy and France."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which of the following is one of the three principal grapes used in Champagne?",
    "options": [
      "Pinot Noir",
      "Riesling",
      "Syrah",
      "Zinfandel"
    ],
    "correctAnswer": "Pinot Noir",
    "explanation": "Pinot Noir, Chardonnay, and Meunier are Champagne's three principal grape varieties. Pinot Noir contributes body and structure.",
    "wrongAnswerExplanations": {
      "Riesling": "Riesling is closely associated with Germany and Alsace and is not one of Champagne's three principal grapes.",
      "Syrah": "Syrah is central to many Rhône wines but is not one of Champagne's three principal grapes.",
      "Zinfandel": "Zinfandel is strongly associated with California and is not a principal Champagne grape."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which of these wines is typically dry and crisp, often with notes of green apple and citrus?",
    "options": [
      "Cabernet Sauvignon",
      "Chardonnay (oaked)",
      "Sauvignon Blanc",
      "Zinfandel"
    ],
    "correctAnswer": "Sauvignon Blanc",
    "explanation": "Sauvignon Blanc is known for its high acidity and aromatic profile, often featuring notes of green apple, lime, and herbaceousness.",
    "wrongAnswerExplanations": {
      "Cabernet Sauvignon": "Cabernet Sauvignon is a full-bodied red wine with darker fruit flavors and tannins.",
      "Chardonnay (oaked)": "Oaked Chardonnay is typically full-bodied with buttery, vanilla notes rather than crisp citrus.",
      "Zinfandel": "Zinfandel is typically a bold red wine with berry and spice flavors, not citrusy."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "The same wine ages for six months in a small oak barrel and in a large oak cask. Why can the smaller barrel impart more oak flavor?",
    "options": [
      "It keeps the wine colder throughout the aging period",
      "It gives each liter more contact with the wood",
      "It holds more wine in contact with the same amount of wood",
      "It maintains a higher pressure against the wood"
    ],
    "correctAnswer": "It gives each liter more contact with the wood",
    "explanation": "With similar wood and toast, a smaller barrel gives each liter of wine more wood surface to contact. That can increase flavor extraction.",
    "wrongAnswerExplanations": {
      "It keeps the wine colder throughout the aging period": "Barrel size does not automatically change cellar temperature.",
      "It holds more wine in contact with the same amount of wood": "The large cask holds more wine relative to its wood surface.",
      "It maintains a higher pressure against the wood": "A smaller barrel increases the wood surface per liter. Its size alone does not raise the pressure against the wood."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which classic region is especially associated with Cabernet Sauvignon-led blends from gravelly Left Bank vineyards?",
    "options": [
      "Bordeaux, France",
      "Napa Valley, California",
      "Barossa Valley, Australia",
      "Coonawarra, Australia"
    ],
    "correctAnswer": "Bordeaux, France",
    "explanation": "Cabernet Sauvignon is central to many Left Bank Bordeaux blends, where gravelly soils and maritime influence help define the style.",
    "wrongAnswerExplanations": {
      "Napa Valley, California": "Napa is famous for Cabernet Sauvignon, often as a varietal wine, but it does not have Bordeaux's Left Bank.",
      "Barossa Valley, Australia": "Barossa is best known for rich Shiraz, although Cabernet is also grown.",
      "Coonawarra, Australia": "Coonawarra is known for Cabernet on terra rossa soils, not Bordeaux's gravelly Left Bank."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "What is the ideal serving temperature for most red wines?",
    "options": [
      "Chilled (40-45°F)",
      "Room temperature (68-72°F)",
      "Cool (60-65°F)",
      "Warm (75-80°F)"
    ],
    "correctAnswer": "Cool (60-65°F)",
    "explanation": "Most red wines are best served slightly cooler than typical room temperature to highlight their fruit and acidity.",
    "wrongAnswerExplanations": {
      "Chilled (40-45°F)": "This temperature is too cold and would mute the wine's aromas and flavors.",
      "Room temperature (68-72°F)": "Modern room temperature is often too warm, making the wine taste flat and overly alcoholic.",
      "Warm (75-80°F)": "This temperature is too warm and would make the wine taste unbalanced with harsh alcohol."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which of these is a sparkling wine from Spain?",
    "options": [
      "Prosecco",
      "Champagne",
      "Cava",
      "Lambrusco"
    ],
    "correctAnswer": "Cava",
    "explanation": "Cava is a popular sparkling wine from Spain, produced using the traditional method, similar to Champagne.",
    "wrongAnswerExplanations": {
      "Prosecco": "Prosecco is a sparkling wine from Italy, not Spain.",
      "Champagne": "Champagne is a sparkling wine exclusively from the Champagne region of France.",
      "Lambrusco": "Lambrusco is a sparkling red wine from Italy, not Spain."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What does 'tannin' refer to in wine?",
    "options": [
      "Sweetness",
      "Acidity",
      "Bitterness and astringency",
      "Alcohol content"
    ],
    "correctAnswer": "Bitterness and astringency",
    "explanation": "Tannins are compounds that can make your mouth feel dry or grippy. They can also contribute bitterness and structure.",
    "wrongAnswerExplanations": {
      "Sweetness": "Sweetness in wine comes from residual sugar, not tannins.",
      "Acidity": "Acidity provides tartness and freshness, which is different from the dry, bitter sensation of tannins.",
      "Alcohol content": "Alcohol provides warmth and body, but tannins create the dry, mouth-puckering sensation."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "Which white grape is typically used to make dry, aromatic wines in the Loire Valley, France?",
    "options": [
      "Chardonnay",
      "Sauvignon Blanc",
      "Pinot Gris",
      "Riesling"
    ],
    "correctAnswer": "Sauvignon Blanc",
    "explanation": "Sauvignon Blanc is the key grape in regions like Sancerre and Pouilly-Fumé in the Loire Valley, producing crisp, mineral-driven wines.",
    "wrongAnswerExplanations": {
      "Chardonnay": "While Chardonnay grows in Loire Valley, it's not the primary grape for dry, aromatic wines there.",
      "Pinot Gris": "Pinot Gris is more associated with Alsace than the Loire Valley's aromatic wines.",
      "Riesling": "Riesling is primarily grown in Germany and Alsace, not the Loire Valley."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which fortified wine is produced in northern Portugal's Douro Valley?",
    "options": [
      "Sherry",
      "Port",
      "Madeira",
      "Marsala"
    ],
    "correctAnswer": "Port",
    "explanation": "Port is produced in Portugal's Douro Valley. Madeira is also Portuguese and fortified, but it comes from the Atlantic island of Madeira.",
    "wrongAnswerExplanations": {
      "Sherry": "Sherry comes from the Jerez area of Spain.",
      "Madeira": "Madeira is Portuguese fortified wine from Madeira Island rather than the Douro Valley.",
      "Marsala": "Marsala is a fortified wine from Sicily, Italy."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is the process of converting grape juice into wine called?",
    "options": [
      "Distillation",
      "Fermentation",
      "Maceration",
      "Clarification"
    ],
    "correctAnswer": "Fermentation",
    "explanation": "Fermentation is the chemical process by which yeast converts the sugars in grape juice into alcohol and carbon dioxide.",
    "wrongAnswerExplanations": {
      "Distillation": "Distillation is used to make spirits, not wine, by heating and cooling to concentrate alcohol.",
      "Maceration": "Maceration is the contact between grape skins and juice to extract color and flavor.",
      "Clarification": "Clarification removes sediment and particles from wine after fermentation is complete."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which red grape is known for its light body, high acidity, and red fruit flavors, often associated with Burgundy?",
    "options": [
      "Cabernet Sauvignon",
      "Merlot",
      "Pinot Noir",
      "Syrah"
    ],
    "correctAnswer": "Pinot Noir",
    "explanation": "Pinot Noir is a delicate red grape varietal that thrives in cooler climates and is the primary grape of Burgundy, France.",
    "wrongAnswerExplanations": {
      "Cabernet Sauvignon": "Cabernet Sauvignon is full-bodied with dark fruit flavors, not light-bodied like Pinot Noir.",
      "Merlot": "Merlot is medium to full-bodied with plush textures, different from Pinot Noir's delicate style.",
      "Syrah": "Syrah produces full-bodied, powerful wines with dark fruit and spice, opposite of Pinot Noir's elegance."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "The 'legs' or 'tears' on the inside of a swirled wine glass are influenced most directly by what?",
    "options": [
      "Alcohol and surface-tension effects",
      "The wine's acidity level",
      "The amount of tannin present",
      "The wine's geographic origin"
    ],
    "correctAnswer": "Alcohol and surface-tension effects",
    "explanation": "Wine legs form mainly through evaporation and surface-tension differences related to alcohol. They are not a dependable measure of wine quality.",
    "wrongAnswerExplanations": {
      "The wine's acidity level": "Acidity shapes freshness and tartness but is not the main cause of legs.",
      "The amount of tannin present": "Tannin creates a drying sensation; it does not drive the tears on the glass.",
      "The wine's geographic origin": "Origin can influence style, but it does not directly create legs."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which of these is a common fault in wine, often described as smelling like wet cardboard or moldy basement?",
    "options": [
      "Brettanomyces",
      "Cork taint (TCA)",
      "Oxidation",
      "Volatile Acidity"
    ],
    "correctAnswer": "Cork taint (TCA)",
    "explanation": "Cork taint, caused by TCA, is a common wine fault that imparts unpleasant musty or moldy aromas.",
    "wrongAnswerExplanations": {
      "Brettanomyces": "Brettanomyces creates barnyard, medicinal, or Band-Aid aromas, not wet cardboard smells.",
      "Oxidation": "Oxidation causes wines to smell like sherry, nuts, or bruised apples, not musty basement odors.",
      "Volatile Acidity": "Volatile acidity smells like vinegar or nail polish remover, not wet cardboard."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which type of wine is typically served with oysters?",
    "options": [
      "Cabernet Sauvignon",
      "Chardonnay (oaked)",
      "Sauvignon Blanc",
      "Merlot"
    ],
    "correctAnswer": "Sauvignon Blanc",
    "explanation": "Crisp, high-acid white wines like Sauvignon Blanc are excellent pairings for oysters, as they cut through the brininess.",
    "wrongAnswerExplanations": {
      "Cabernet Sauvignon": "This full-bodied red would overpower the delicate flavor of oysters.",
      "Chardonnay (oaked)": "Oaked Chardonnay's buttery richness would clash with oysters' briny, mineral character.",
      "Merlot": "This soft red wine would be too heavy and wouldn't complement oysters' oceanic flavors."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which noble rot-affected sweet wine, often described as 'liquid gold', comes from a specific region in Bordeaux?",
    "options": [
      "Tokaji",
      "Ice Wine",
      "Sauternes",
      "Port"
    ],
    "correctAnswer": "Sauternes",
    "explanation": "Sauternes is a highly prized sweet wine from the Bordeaux region of France, made from grapes affected by Botrytis cinerea (noble rot).",
    "wrongAnswerExplanations": {
      "Tokaji": "Tokaji is a noble rot wine from Hungary, not Bordeaux.",
      "Ice Wine": "Ice wine is made from frozen grapes, not noble rot, and comes from cool climates like Canada and Germany.",
      "Port": "Port is a fortified wine from Portugal, not a noble rot wine from Bordeaux."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is the primary grape used in the production of Chianti wine?",
    "options": [
      "Nebbiolo",
      "Barbera",
      "Sangiovese",
      "Montepulciano"
    ],
    "correctAnswer": "Sangiovese",
    "explanation": "Sangiovese is the signature red grape of Tuscany, Italy, and the primary component of Chianti wine.",
    "wrongAnswerExplanations": {
      "Nebbiolo": "Nebbiolo is the grape used in Barolo and Barbaresco from Piedmont, not Chianti.",
      "Barbera": "Barbera is another Piedmontese grape variety, not the main grape in Chianti.",
      "Montepulciano": "Montepulciano is used in wines from Abruzzo and other central Italian regions, not Chianti."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which wine glass shape is generally recommended for enjoying red wines?",
    "options": [
      "Tall, narrow Champagne flute",
      "Shallow, broad-rimmed coupe",
      "Small, narrow-mouthed Sherry copita",
      "Large, wide-bowled Bordeaux or Burgundy glass"
    ],
    "correctAnswer": "Large, wide-bowled Bordeaux or Burgundy glass",
    "explanation": "Larger, wider-bowled glasses like Bordeaux or Burgundy allow red wines to breathe and express their aromas fully.",
    "wrongAnswerExplanations": {
      "Tall, narrow Champagne flute": "A flute is designed to emphasize and preserve sparkling-wine bubbles.",
      "Shallow, broad-rimmed coupe": "A coupe is traditionally associated with sparkling wine or cocktails, not still red wine.",
      "Small, narrow-mouthed Sherry copita": "A copita concentrates aromas in fortified wines but is too small for most red wines."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What are the harmless, glass-like mineral crystals sometimes called 'wine diamonds'?",
    "options": [
      "Tartrate crystals",
      "Fine lees",
      "Fining agents",
      "Cork fragments"
    ],
    "correctAnswer": "Tartrate crystals",
    "explanation": "Tartrate crystals can form when potassium and tartaric acid precipitate, especially after chilling. They are harmless and do not indicate spoiled wine.",
    "wrongAnswerExplanations": {
      "Fine lees": "Lees are mainly spent yeast and other fine sediment rather than glass-like mineral crystals.",
      "Fining agents": "Fining agents are deliberately added to bind selected particles and are normally removed before bottling.",
      "Cork fragments": "Cork pieces are packaging debris, not naturally formed mineral crystals."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "This dark-skinned grape is famously called Shiraz in Australia and is known for producing full-bodied, spicy red wines in the Rhône Valley of France. What is its name?",
    "options": [
      "Pinot Noir",
      "Merlot",
      "Syrah",
      "Zinfandel"
    ],
    "correctAnswer": "Syrah",
    "explanation": "Syrah or Shiraz is a versatile dark-skinned grape known for producing powerful, peppery, and dark-fruited wines in both the Old and New World.",
    "wrongAnswerExplanations": {
      "Pinot Noir": "Pinot Noir produces light-bodied, elegant wines, not full-bodied spicy ones.",
      "Merlot": "Merlot creates softer, more approachable wines, not the bold, spicy character described.",
      "Zinfandel": "Zinfandel is primarily associated with California, not the Rhône Valley or Australia."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is vintage on a wine label?",
    "options": [
      "The year the wine was bottled",
      "The year the grapes were harvested",
      "The age of the winery",
      "The specific vineyard site"
    ],
    "correctAnswer": "The year the grapes were harvested",
    "explanation": "The vintage year on a wine label indicates when the grapes used to make that wine were picked.",
    "wrongAnswerExplanations": {
      "The year the wine was bottled": "Bottling year is different from vintage; wines can be bottled months or years after harvest.",
      "The age of the winery": "Vintage refers to the grape harvest year, not when the winery was established.",
      "The specific vineyard site": "Vineyard site information is separate from vintage dating."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "Two Chardonnays aged in the same kind of barrel smell equally toasty, but only one smells strongly buttery. Which cellar difference best explains that?",
    "options": [
      "A longer period of bottle storage",
      "A shorter soak on the grape skins",
      "More diacetyl from malolactic fermentation",
      "More sugar left after alcoholic fermentation"
    ],
    "correctAnswer": "More diacetyl from malolactic fermentation",
    "explanation": "Malolactic fermentation can produce diacetyl, a compound with a buttery aroma. The similar toast notes can come from the oak in both wines.",
    "wrongAnswerExplanations": {
      "A longer period of bottle storage": "Bottle age can bring developed aromas, but it does not account as directly for a strong buttery note.",
      "A shorter soak on the grape skins": "Skin contact affects extraction from the grapes. It is not the usual source of buttery diacetyl.",
      "More sugar left after alcoholic fermentation": "Residual sugar can taste sweet, but does not create a buttery aroma."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is the purpose of decanting wine?",
    "options": [
      "To preserve an opened bottle for several weeks",
      "To separate sediment and expose the wine to air",
      "To trigger secondary malolactic fermentation",
      "To reduce the wine's alcohol by volume"
    ],
    "correctAnswer": "To separate sediment and expose the wine to air",
    "explanation": "Decanting separates sediment from the wine and exposes the wine to oxygen, helping it open up and develop aromas.",
    "wrongAnswerExplanations": {
      "To preserve an opened bottle for several weeks": "A decanter increases air contact and is not intended for long-term preservation.",
      "To trigger secondary malolactic fermentation": "Malolactic fermentation is a cellar process and is not started by table-side decanting.",
      "To reduce the wine's alcohol by volume": "Normal decanting does not meaningfully lower alcohol."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which Italian wine is famous for being produced in the Piedmont region and made from Nebbiolo grapes?",
    "options": [
      "Chianti",
      "Prosecco",
      "Barolo",
      "Soave"
    ],
    "correctAnswer": "Barolo",
    "explanation": "Barolo is made from Nebbiolo in Italy’s Piedmont region.",
    "wrongAnswerExplanations": {
      "Chianti": "Chianti is from Tuscany and made primarily from Sangiovese, not Nebbiolo.",
      "Prosecco": "Prosecco is a sparkling wine made from Glera grapes, not Nebbiolo.",
      "Soave": "Soave is a white wine from Veneto made from Garganega grapes, not Nebbiolo."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What tasting term describes a wine with a subtle, barely noticeable hint of sweetness?",
    "options": [
      "Bone-dry",
      "Off-dry",
      "Fortified",
      "Oxidized"
    ],
    "correctAnswer": "Off-dry",
    "explanation": "An off-dry wine has a small amount of perceptible residual sugar—more than a dry wine, but far less than a dessert wine.",
    "wrongAnswerExplanations": {
      "Bone-dry": "Bone-dry indicates essentially no perceptible sweetness.",
      "Fortified": "Fortified means spirit was added; fortified wines can be dry or sweet.",
      "Oxidized": "Oxidized describes oxygen-related changes, not a sweetness level."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which region is known for producing high-quality Riesling wines?",
    "options": [
      "Bordeaux, France",
      "Mosel, Germany",
      "Napa Valley, USA",
      "Tuscany, Italy"
    ],
    "correctAnswer": "Mosel, Germany",
    "explanation": "The Mosel region in Germany is world-renowned for its crisp, aromatic, and often off-dry Riesling wines.",
    "wrongAnswerExplanations": {
      "Bordeaux, France": "Bordeaux is famous for red blends and sweet wines, not Riesling.",
      "Napa Valley, USA": "Napa Valley is known for Cabernet Sauvignon and Chardonnay, not primarily Riesling.",
      "Tuscany, Italy": "Tuscany is famous for Sangiovese-based wines like Chianti, not Riesling."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is the difference between red and white wine production?",
    "options": [
      "Red wine uses red grapes, white wine uses white grapes",
      "Red wine ferments with grape skins, white wine typically does not",
      "Red wine is aged in oak, white wine is not",
      "Red wine is always dry, white wine is always sweet"
    ],
    "correctAnswer": "Red wine ferments with grape skins, white wine typically does not",
    "explanation": "The key difference is that red wines get their color, tannins, and much of their flavor from fermenting with the grape skins, while white wines are usually pressed before fermentation.",
    "wrongAnswerExplanations": {
      "Red wine uses red grapes, white wine uses white grapes": "White wine can be made from red grapes if the skins are removed quickly.",
      "Red wine is aged in oak, white wine is not": "Both red and white wines can be aged in oak or not, depending on the style desired.",
      "Red wine is always dry, white wine is always sweet": "Both red and white wines can be dry or sweet depending on the winemaking process."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which of these is a common food pairing for Pinot Noir?",
    "options": [
      "Grilled steak",
      "Spicy Asian cuisine",
      "Salmon or duck",
      "Heavy cream sauces"
    ],
    "correctAnswer": "Salmon or duck",
    "explanation": "Pinot Noir's lighter body and red fruit notes make it an excellent match for fattier fish like salmon and poultry like duck.",
    "wrongAnswerExplanations": {
      "Grilled steak": "Grilled steak pairs better with fuller-bodied reds like Cabernet Sauvignon or Syrah.",
      "Spicy Asian cuisine": "Spicy foods typically pair better with off-dry whites or lighter, fruit-forward reds.",
      "Heavy cream sauces": "Heavy cream sauces usually pair better with fuller-bodied whites like oaked Chardonnay."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What is the term for the natural sugars remaining in wine after fermentation?",
    "options": [
      "Glucose",
      "Fructose",
      "Residual Sugar",
      "Sucrose"
    ],
    "correctAnswer": "Residual Sugar",
    "explanation": "Residual sugar (RS) refers to the grape sugars that are not converted into alcohol during fermentation, contributing to a wine's sweetness.",
    "wrongAnswerExplanations": {
      "Glucose": "While glucose is one type of sugar in grapes, 'residual sugar' is the general term used in winemaking.",
      "Fructose": "While fructose is another grape sugar, 'residual sugar' encompasses all remaining sugars.",
      "Sucrose": "Sucrose is table sugar, not the natural grape sugars found in wine."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "A southern Rhône red blend lists Grenache, Syrah, and Mourvèdre. What can the winemaker do if one lot tastes much firmer than the other two?",
    "options": [
      "Harvest all three grapes later the following year",
      "Age only the softest lot in new barrels",
      "Test smaller proportions of the firmer lot",
      "Add more of the firmer lot to soften the blend"
    ],
    "correctAnswer": "Test smaller proportions of the firmer lot",
    "explanation": "Tasting trial blends allows the winemaker to use less of the firmer lot and build the desired balance.",
    "wrongAnswerExplanations": {
      "Harvest all three grapes later the following year": "Next year’s picking decisions cannot change this year’s lots.",
      "Age only the softest lot in new barrels": "New wood may add structure. It does not give direct control over today’s blend proportions.",
      "Add more of the firmer lot to soften the blend": "Increasing the firmest lot is likely to increase its influence."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is the typical alcohol content of a dry table wine?",
    "options": [
      "2-5%",
      "8-10%",
      "11-15%",
      "18-20%"
    ],
    "correctAnswer": "11-15%",
    "explanation": "Most dry table wines fall within the 11-15% ABV (Alcohol by Volume) range.",
    "wrongAnswerExplanations": {
      "2-5%": "This is the alcohol range for beer, not wine.",
      "8-10%": "This is too low for most table wines, though some very light wines might reach 10%.",
      "18-20%": "This is the alcohol range for fortified wines like Port or Sherry, not table wines."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "Which of these is a common characteristic of a dry wine?",
    "options": [
      "High levels of mouth-drying tannin",
      "Little or no perceptible sweetness",
      "A high alcohol level from fortification",
      "Extended aging in new oak barrels"
    ],
    "correctAnswer": "Little or no perceptible sweetness",
    "explanation": "A dry wine is one in which all or most of the grape sugars have been converted to alcohol during fermentation, resulting in no perceptible sweetness.",
    "wrongAnswerExplanations": {
      "High levels of mouth-drying tannin": "Tannin can make wine feel dry in everyday speech, but wine-label dryness refers to sweetness.",
      "A high alcohol level from fortification": "Alcohol level does not determine whether a wine tastes dry or sweet.",
      "Extended aging in new oak barrels": "Oak can add flavor and texture but does not define sweetness."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is the name of the white wine region in Burgundy, France, famous for unoaked Chardonnay?",
    "options": [
      "Pouilly-Fumé",
      "Sancerre",
      "Chablis",
      "Vouvray"
    ],
    "correctAnswer": "Chablis",
    "explanation": "Chablis is a sub-region of Burgundy known for producing crisp, mineral-driven Chardonnay wines that are typically unoaked.",
    "wrongAnswerExplanations": {
      "Pouilly-Fumé": "Pouilly-Fumé is in the Loire Valley and known for Sauvignon Blanc, not Chardonnay.",
      "Sancerre": "Sancerre is also in the Loire Valley and famous for Sauvignon Blanc, not Chardonnay.",
      "Vouvray": "Vouvray is in the Loire Valley and known for Chenin Blanc, not Chardonnay."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which grape varietal is often described as having notes of blackcurrant, cedar, and tobacco?",
    "options": [
      "Pinot Noir",
      "Merlot",
      "Cabernet Sauvignon",
      "Zinfandel"
    ],
    "correctAnswer": "Cabernet Sauvignon",
    "explanation": "Cabernet Sauvignon is renowned for its classic aromas and flavors of blackcurrant (cassis), alongside herbal, cedar, and tobacco notes.",
    "wrongAnswerExplanations": {
      "Pinot Noir": "Pinot Noir typically shows red fruit flavors like cherry and strawberry, not blackcurrant and cedar.",
      "Merlot": "Merlot usually displays plum and chocolate notes, softer than Cabernet's structure.",
      "Zinfandel": "Zinfandel is known for jammy berry flavors and spice, not the structured cassis and cedar notes."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "A young red smells of fresh cherries. After years in a well-stored bottle, which change is most typical of a mature red?",
    "options": [
      "The wine develops a stronger green-grape aroma",
      "The wine gains additional fresh vanilla from oak",
      "The wine takes on a persistent spritz",
      "The wine develops dried-fruit or earthy aromas"
    ],
    "correctAnswer": "The wine develops dried-fruit or earthy aromas",
    "explanation": "As a red wine matures, fresh fruit often becomes less prominent and earthy, dried-fruit, or savory aromas may develop.",
    "wrongAnswerExplanations": {
      "The wine develops a stronger green-grape aroma": "Fresh-grape aromas are more typical of youth.",
      "The wine gains additional fresh vanilla from oak": "Wood can contribute vanilla before bottling. The sealed bottle has no wood to supply more.",
      "The wine takes on a persistent spritz": "Bottle age in a sound still wine does not ordinarily add fizz."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which type of wine is typically served as an aperitif (before a meal)?",
    "options": [
      "Sweet dessert wine",
      "Full-bodied red wine",
      "Dry sparkling wine",
      "Oaked Chardonnay"
    ],
    "correctAnswer": "Dry sparkling wine",
    "explanation": "Dry sparkling wines like Brut Champagne or Cava are excellent aperitifs, stimulating the palate without being too heavy.",
    "wrongAnswerExplanations": {
      "Sweet dessert wine": "Sweet wines are typically served with or after dessert, not as an aperitif.",
      "Full-bodied red wine": "Heavy reds would be too overwhelming before a meal and might dull the palate.",
      "Oaked Chardonnay": "While possible, the richness of oaked Chardonnay is less ideal than crisp sparkling wine."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What is a 'blend' in winemaking?",
    "options": [
      "Combining wines to create a desired style",
      "Adding water to lower alcohol after bottling",
      "Co-fermenting must with neutral grape spirit",
      "Aging one grape in two kinds of oak without combining lots"
    ],
    "correctAnswer": "Combining wines to create a desired style",
    "explanation": "A wine blend combines two or more different grape varietals to achieve a desired balance of flavors, aromas, and structure.",
    "wrongAnswerExplanations": {
      "Adding water to lower alcohol after bottling": "That is not the normal meaning of blending in winemaking.",
      "Co-fermenting must with neutral grape spirit": "Adding grape spirit is fortification, not blending.",
      "Aging one grape in two kinds of oak without combining lots": "Using different barrels becomes a blend only when the resulting lots are combined."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which combination commonly makes a wine feel fuller-bodied?",
    "options": [
      "Higher alcohol and greater extract",
      "Lower alcohol and very light extract",
      "Sharper acidity with no change in texture",
      "Paler color and an earlier harvest date"
    ],
    "correctAnswer": "Higher alcohol and greater extract",
    "explanation": "Alcohol, glycerol, dissolved compounds, and—in sweet wines—residual sugar can all contribute to a fuller, weightier mouthfeel.",
    "wrongAnswerExplanations": {
      "Lower alcohol and very light extract": "Those traits generally make a wine feel lighter rather than fuller.",
      "Sharper acidity with no change in texture": "Acidity adds freshness but does not by itself define full body.",
      "Paler color and an earlier harvest date": "Color alone does not determine body, and earlier harvest often produces lighter potential alcohol."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "How does an inert-gas wine preserver help protect an opened bottle?",
    "options": [
      "It forms a protective blanket that limits oxygen contact",
      "It filters tartrate crystals from the bottle",
      "It restarts fermentation to consume oxygen",
      "It permanently lowers the wine's serving temperature"
    ],
    "correctAnswer": "It forms a protective blanket that limits oxygen contact",
    "explanation": "An inert gas such as argon can displace air above the wine and slow oxidation without adding flavor.",
    "wrongAnswerExplanations": {
      "It filters tartrate crystals from the bottle": "Gas preservation does not remove sediment or crystals.",
      "It restarts fermentation to consume oxygen": "Preservation systems do not rely on restarting fermentation.",
      "It permanently lowers the wine's serving temperature": "Gas can protect against oxygen but does not control long-term temperature."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which of these is one of Alsace's four noble grapes and is especially prized for long-lived, dry white wines?",
    "options": [
      "Riesling",
      "Chenin Blanc",
      "Albariño",
      "Garganega"
    ],
    "correctAnswer": "Riesling",
    "explanation": "Riesling is one of the four grapes generally permitted for Alsace Grand Cru and can produce precise, ageworthy dry wines.",
    "wrongAnswerExplanations": {
      "Chenin Blanc": "Chenin Blanc is especially associated with France's Loire Valley.",
      "Albariño": "Albariño is most closely associated with Rías Baixas in Spain.",
      "Garganega": "Garganega is the principal white grape of Soave in Italy."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is the term for the practice of cultivating grapes for winemaking?",
    "options": [
      "Agriculture",
      "Horticulture",
      "Viticulture",
      "Vinification"
    ],
    "correctAnswer": "Viticulture",
    "explanation": "Viticulture is the science, production, and study of grapes, which primarily deals with grape cultivation for wine.",
    "wrongAnswerExplanations": {
      "Agriculture": "Agriculture is the broad practice of farming, not specific to grape growing.",
      "Horticulture": "Horticulture is the general cultivation of garden crops, not specific to wine grapes.",
      "Vinification": "Vinification is the process of making wine from grapes, not growing them."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "Which aroma can develop naturally in some bottle-aged Rieslings alongside their fruit notes?",
    "options": [
      "A hint of kerosene",
      "Freshly cracked black pepper",
      "Toasted coconut",
      "Fresh-cut green grass"
    ],
    "correctAnswer": "A hint of kerosene",
    "explanation": "Some Rieslings develop a petrol or kerosene note as they age. A grape-derived compound can cause it.",
    "wrongAnswerExplanations": {
      "Freshly cracked black pepper": "Black pepper is particularly associated with some Syrahs.",
      "Toasted coconut": "Coconut can come from oak aging. Aged Riesling’s distinctive aroma in this comparison comes from the grape.",
      "Fresh-cut green grass": "Green grass is more typical of a young, herbaceous white."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "What is the name of the sweet wine made from grapes frozen on the vine?",
    "options": [
      "Port",
      "Sherry",
      "Ice Wine",
      "Marsala"
    ],
    "correctAnswer": "Ice Wine",
    "explanation": "Ice wine or Eiswein is a type of dessert wine produced from grapes that have been frozen while still on the vine.",
    "wrongAnswerExplanations": {
      "Port": "Port is a fortified wine from Portugal, not made from frozen grapes.",
      "Sherry": "Sherry is a fortified wine from Spain, not made from frozen grapes.",
      "Marsala": "Marsala is a fortified wine from Sicily, not made from frozen grapes."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "Two red wines are called Super Tuscans. One is mostly Sangiovese and the other is mostly Cabernet Sauvignon. How can both fit the description?",
    "options": [
      "The term names a minimum barrel-aging period",
      "The term covers Tuscan reds made with different grape blends",
      "The term describes any Italian red wine with a high alcohol level",
      "The term is a protected name for wines from one town"
    ],
    "correctAnswer": "The term covers Tuscan reds made with different grape blends",
    "explanation": "Super Tuscan is an informal term for certain Tuscan reds. Tignanello leads with Sangiovese, while Sassicaia is Cabernet-based.",
    "wrongAnswerExplanations": {
      "The term names a minimum barrel-aging period": "The name does not set a shared barrel-aging rule.",
      "The term describes any Italian red wine with a high alcohol level": "It refers to a tradition in Tuscany, and alcohol level does not define it.",
      "The term is a protected name for wines from one town": "Specific wines may carry protected appellations. Super Tuscan itself is an informal term."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What does DOCG indicate on an Italian wine label?",
    "options": [
      "A protected designation with guaranteed controls",
      "A generic table wine without geographic rules",
      "A sparkling-wine sweetness level below Brut",
      "A vineyard site owned by a single producer"
    ],
    "correctAnswer": "A protected designation with guaranteed controls",
    "explanation": "DOCG means Denominazione di Origine Controllata e Garantita, an Italian designation with defined origin and production rules plus additional controls.",
    "wrongAnswerExplanations": {
      "A generic table wine without geographic rules": "Generic table-wine categories do not carry DOCG's protected origin and controls.",
      "A sparkling-wine sweetness level below Brut": "DOCG is an origin classification, not a sweetness term.",
      "A vineyard site owned by a single producer": "A single-owner site may be called a monopole; that is unrelated to DOCG."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "A light, fruity red has been sitting in a warm dining room. How should you adjust it before serving?",
    "options": [
      "Serve it at the warm room temperature",
      "Chill it to the temperature of an ice-cold beer",
      "Cool it briefly and serve it slightly chilled",
      "Warm it a little to bring out the fruit"
    ],
    "correctAnswer": "Cool it briefly and serve it slightly chilled",
    "explanation": "A brief chill can freshen a light red and make its fruit more vivid. Serve it cool enough to reduce the warmth without muting its aromas.",
    "wrongAnswerExplanations": {
      "Serve it at the warm room temperature": "A warm room can make the wine feel heavier and emphasize its alcohol.",
      "Chill it to the temperature of an ice-cold beer": "An ice-cold pour can mute the wine’s aroma and flavor.",
      "Warm it a little to bring out the fruit": "More warmth can accentuate the alcohol before it helps the fruit."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What is the term for the 'bouquet' of a wine?",
    "options": [
      "Aromas developed through fermentation and aging",
      "Fresh grape-derived fruit and floral aromas",
      "Sweetness perceived from residual grape sugar",
      "Tactile weight and fullness felt in the mouth"
    ],
    "correctAnswer": "Aromas developed through fermentation and aging",
    "explanation": "The bouquet refers to the complex aromas that develop in a wine as a result of fermentation and aging, particularly in the bottle.",
    "wrongAnswerExplanations": {
      "Fresh grape-derived fruit and floral aromas": "Those are commonly described as primary aromas rather than bouquet.",
      "Sweetness perceived from residual grape sugar": "Sweetness is a taste sensation, not bouquet.",
      "Tactile weight and fullness felt in the mouth": "That describes body, not bouquet."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Two pours from the same bottle of dry Chardonnay are served at different temperatures. Why might the ice-cold glass seem less expressive than the lightly chilled one?",
    "options": [
      "Fewer aroma compounds reach your nose from the colder glass",
      "The cold glass contains less alcohol than the warmer one",
      "Cooling turns some of the wine’s fruit aromas into sugar",
      "The warmer wine has gained aroma from brief bottle aging"
    ],
    "correctAnswer": "Fewer aroma compounds reach your nose from the colder glass",
    "explanation": "At a very cold temperature, fewer aroma compounds readily escape from the wine into the air. The aromas are often easier to smell as the wine warms slightly.",
    "wrongAnswerExplanations": {
      "The cold glass contains less alcohol than the warmer one": "Chilling does not remove the wine’s alcohol.",
      "Cooling turns some of the wine’s fruit aromas into sugar": "Temperature affects aroma release. It does not turn aromas into sugar.",
      "The warmer wine has gained aroma from brief bottle aging": "The two pours have the same bottle age. What differs is serving temperature."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which steady temperature is closest to a good target for long-term wine storage?",
    "options": [
      "40°F (4°C)",
      "55°F (13°C)",
      "65°F (18°C)",
      "72°F (22°C)"
    ],
    "correctAnswer": "55°F (13°C)",
    "explanation": "A stable 55°F (13°C) is within the commonly recommended 50–59°F (10–15°C) cellar range.",
    "wrongAnswerExplanations": {
      "40°F (4°C)": "A kitchen refrigerator is useful for short-term chilling. The ideal long-term storage range is warmer.",
      "65°F (18°C)": "That can be a red-wine serving temperature, but it is warmer than the usual long-term storage target.",
      "72°F (22°C)": "A room at 72°F is warmer than ideal for long-term storage."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which of these terms describes a wine with high acidity?",
    "options": [
      "Flabby",
      "Crisp",
      "Soft",
      "Round"
    ],
    "correctAnswer": "Crisp",
    "explanation": "A wine with high acidity is often described as crisp or tart, providing a refreshing sensation on the palate.",
    "wrongAnswerExplanations": {
      "Flabby": "Flabby describes wines with low acidity that lack structure and freshness.",
      "Soft": "Soft typically refers to wines with low tannins or acidity, the opposite of crisp.",
      "Round": "Round describes wines that are well-balanced and smooth, not necessarily high in acidity."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What is the purpose of sulfur dioxide (SO₂) in winemaking?",
    "options": [
      "To add sweetness",
      "To remove color",
      "As an antioxidant and antimicrobial agent",
      "To increase alcohol content"
    ],
    "correctAnswer": "As an antioxidant and antimicrobial agent",
    "explanation": "SO₂ is used in carefully controlled amounts to protect wine from oxidation and inhibit unwanted microbial growth.",
    "wrongAnswerExplanations": {
      "To add sweetness": "SO2 doesn't add sweetness; residual sugar provides sweetness in wine.",
      "To remove color": "SO2 doesn't remove color; it helps preserve the wine's existing characteristics.",
      "To increase alcohol content": "Alcohol comes from fermentation of sugars; SO2 doesn't affect alcohol levels."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which grape is used to make the famous sparkling wine Prosecco?",
    "options": [
      "Chardonnay",
      "Pinot Noir",
      "Glera",
      "Riesling"
    ],
    "correctAnswer": "Glera",
    "explanation": "Prosecco is an Italian sparkling wine made primarily from the Glera grape.",
    "wrongAnswerExplanations": {
      "Chardonnay": "Chardonnay is used in Champagne and other sparkling wines, but not Prosecco.",
      "Pinot Noir": "Pinot Noir is used in Champagne production but not in Prosecco.",
      "Riesling": "Riesling is used for still wines and some sparkling wines in Germany, not Prosecco."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is the term for a wine that has a strong, unpleasant smell of vinegar?",
    "options": [
      "Oxidized",
      "Corked",
      "Volatile Acidity",
      "Brettanomyces"
    ],
    "correctAnswer": "Volatile Acidity",
    "explanation": "Volatile acidity (VA) is a wine fault characterized by aromas of vinegar or nail polish remover, caused by acetic acid bacteria.",
    "wrongAnswerExplanations": {
      "Oxidized": "Oxidized wines smell like sherry, nuts, or bruised apples, not vinegar.",
      "Corked": "Corked wines smell musty or like wet cardboard, not vinegary.",
      "Brettanomyces": "Brettanomyces creates barnyard or medicinal aromas, not vinegar smells."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which wine is a classic match for a rich, sweet dark-chocolate torte?",
    "options": [
      "Napa Valley Cabernet Sauvignon",
      "Dry California Chardonnay",
      "Late-bottled vintage Port",
      "Brut sparkling wine"
    ],
    "correctAnswer": "Late-bottled vintage Port",
    "explanation": "A sweet Port can match both the dessert’s sweetness and its intensity. Ruby or late-bottled vintage Port often brings ripe dark-fruit flavors to the pairing.",
    "wrongAnswerExplanations": {
      "Napa Valley Cabernet Sauvignon": "A dry, tannic Cabernet can taste tougher next to a sweet dessert.",
      "Dry California Chardonnay": "A dry white is often overwhelmed by both the sugar and intensity of dark chocolate.",
      "Brut sparkling wine": "Brut sparkling wine can taste sharply tart next to a sweet torte."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What does 'non-vintage' (NV) mean on a sparkling wine label?",
    "options": [
      "It was aged for an unusually long time",
      "It blends wines from more than one harvest year",
      "It skipped secondary fermentation before bottling",
      "Its grapes came from outside a recognized appellation"
    ],
    "correctAnswer": "It blends wines from more than one harvest year",
    "explanation": "Non-vintage wines are blends of wines from multiple years, created to maintain a consistent house style.",
    "wrongAnswerExplanations": {
      "It was aged for an unusually long time": "Non-vintage describes the harvest years in the blend, not the wine's age.",
      "It skipped secondary fermentation before bottling": "Sparkling wines can be vintage or non-vintage regardless of the exact production method.",
      "Its grapes came from outside a recognized appellation": "Geographic origin and vintage status are separate label concepts."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "A winemaker wants to understand where the drying grip in a young red came from before it ever touched oak. Which parts of the grape are the main candidates?",
    "options": [
      "The clear juice and dissolved sugar",
      "The flesh and the water in the berries",
      "The pulp and the acids in the juice",
      "The skins and seeds, plus stems if used"
    ],
    "correctAnswer": "The skins and seeds, plus stems if used",
    "explanation": "Grape tannins come mainly from skins and seeds. Stems can contribute if they are included in the fermentation.",
    "wrongAnswerExplanations": {
      "The clear juice and dissolved sugar": "Sugar can affect sweetness and body, but it is not a source of tannin.",
      "The flesh and the water in the berries": "The solid grape parts are more important sources of tannin than the watery flesh.",
      "The pulp and the acids in the juice": "Juice acidity gives tartness. Tannin extraction comes primarily from solid grape parts."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which cellar technique moves clear wine into another vessel while leaving settled sediment behind?",
    "options": [
      "Racking",
      "Fining",
      "Filtration",
      "Disgorgement"
    ],
    "correctAnswer": "Racking",
    "explanation": "Racking gently transfers clear wine off its lees or other sediment. Fining and filtration clarify by different mechanisms.",
    "wrongAnswerExplanations": {
      "Fining": "Fining adds a binding agent that helps selected particles settle or become removable.",
      "Filtration": "Filtration passes wine through a medium that captures selected particles or microorganisms.",
      "Disgorgement": "Disgorgement ejects collected yeast sediment from a traditional-method sparkling-wine bottle."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which variety is ranked as the world's most widely planted wine grape in modern global vineyard-area studies?",
    "options": [
      "Merlot",
      "Airén",
      "Cabernet Sauvignon",
      "Chardonnay"
    ],
    "correctAnswer": "Cabernet Sauvignon",
    "explanation": "Cabernet Sauvignon overtook Airén in modern global wine-grape bearing-area rankings. Airén led around the start of this century, while Kyoho ranks above Cabernet Sauvignon only when table grapes and other non-wine uses are included.",
    "wrongAnswerExplanations": {
      "Merlot": "Merlot is among the world's most planted wine grapes, but it ranks behind Cabernet Sauvignon.",
      "Airén": "Airén was the leading wine grape around the start of this century, but it no longer holds the top position.",
      "Chardonnay": "Chardonnay is planted worldwide, but its total bearing area is smaller than Cabernet Sauvignon's."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "What is the famous fortified wine produced around Jerez, Spain?",
    "options": [
      "Port",
      "Madeira",
      "Sherry",
      "Marsala"
    ],
    "correctAnswer": "Sherry",
    "explanation": "Sherry is the fortified wine of the Jerez area. Major traditional styles such as Fino, Manzanilla, Amontillado, and Oloroso are dry, while other styles are sweet.",
    "wrongAnswerExplanations": {
      "Port": "Port is a fortified wine from Portugal, not Spain.",
      "Madeira": "Madeira is a fortified wine from the Portuguese island of Madeira.",
      "Marsala": "Marsala is a fortified wine from Sicily, Italy, not Spain."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which of these is a common aroma found in aged Pinot Noir?",
    "options": [
      "Green apple",
      "Citrus",
      "Forest floor or mushroom",
      "Tropical fruit"
    ],
    "correctAnswer": "Forest floor or mushroom",
    "explanation": "As Pinot Noir ages, it often develops complex tertiary aromas of forest floor, mushroom, and savory notes.",
    "wrongAnswerExplanations": {
      "Green apple": "Green apple is more characteristic of white wines like Sauvignon Blanc or young Chardonnay.",
      "Citrus": "Citrus notes are typical of white wines, not aged Pinot Noir.",
      "Tropical fruit": "Tropical fruit aromas are found in wines from warm climates or certain white varieties, not aged Pinot Noir."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What does 'balance' mean when describing a wine?",
    "options": [
      "Its sweetness, acidity, alcohol, fruit, and tannin feel harmonious",
      "Its bottle stands upright without leaning on the table",
      "Its color stays identical from rim to center",
      "Its label lists equal amounts of every grape variety"
    ],
    "correctAnswer": "Its sweetness, acidity, alcohol, fruit, and tannin feel harmonious",
    "explanation": "A balanced wine has no major structural element—such as acidity, sweetness, alcohol, fruit, or tannin—overwhelming the others.",
    "wrongAnswerExplanations": {
      "Its bottle stands upright without leaning on the table": "Physical bottle stability is unrelated to sensory balance.",
      "Its color stays identical from rim to center": "Color variation can offer clues about age, but it does not define balance.",
      "Its label lists equal amounts of every grape variety": "A blend can be balanced without equal proportions."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Four wines are about to be served. Which is normally poured the coldest?",
    "options": [
      "Barrel-aged Chardonnay",
      "Light Pinot Noir",
      "Sweet Icewine",
      "Full-bodied Cabernet Sauvignon"
    ],
    "correctAnswer": "Sweet Icewine",
    "explanation": "Icewine is typically served well chilled. The cool serving temperature keeps its concentrated sweetness feeling fresh.",
    "wrongAnswerExplanations": {
      "Barrel-aged Chardonnay": "Barrel-aged whites are generally served lightly chilled so their aromas can open up.",
      "Light Pinot Noir": "Pinot Noir can benefit from a slight chill, with a warmer serving target than Icewine.",
      "Full-bodied Cabernet Sauvignon": "A full-bodied Cabernet is usually served cool, but well above Icewine’s serving temperature."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which grape varietal is considered Virginia's signature white grape?",
    "options": [
      "Chardonnay",
      "Viognier",
      "Sauvignon Blanc",
      "Albariño"
    ],
    "correctAnswer": "Viognier",
    "explanation": "The Virginia Wine Board selected Viognier as a signature grape for its marketing in 2011. It is known for fragrant, often full-bodied white wines.",
    "wrongAnswerExplanations": {
      "Chardonnay": "Virginia grows Chardonnay widely, but the marketing initiative selected Viognier.",
      "Sauvignon Blanc": "Sauvignon Blanc is grown in Virginia but isn't the signature grape variety.",
      "Albariño": "Albariño is a newer variety showing promise in Virginia but isn't the signature grape."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Why do some Virginia vineyards use wind machines or helicopters on clear, calm nights in April?",
    "options": [
      "To mix warmer air from an inversion layer down into the vines and prevent spring frost damage",
      "To blow excess rainwater off ripe grape clusters right before autumn harvest",
      "To disperse fungal spores out of the vineyard canopy during July",
      "To pollinate grapevine flowers across adjacent vineyard blocks"
    ],
    "correctAnswer": "To mix warmer air from an inversion layer down into the vines and prevent spring frost damage",
    "explanation": "After bud break in spring, cold air can settle in low pockets on calm nights. Wind machines pull warmer air down from a temperature inversion layer to protect tender young shoots from freezing.",
    "wrongAnswerExplanations": {
      "To blow excess rainwater off ripe grape clusters right before autumn harvest": "April is the start of the growing season (bud break), months before autumn harvest.",
      "To disperse fungal spores out of the vineyard canopy during July": "Fungal management relies on canopy airflow and sprays, not April frost fans.",
      "To pollinate grapevine flowers across adjacent vineyard blocks": "Grapevines are primarily self-pollinating and flower later in spring."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "What is a common red grape varietal grown in Northern Virginia, known for its deep color and firm tannins?",
    "options": [
      "Pinot Noir",
      "Petit Verdot",
      "Gamay",
      "Zinfandel"
    ],
    "correctAnswer": "Petit Verdot",
    "explanation": "Petit Verdot, traditionally a blending grape in Bordeaux, has found success in Virginia as a standalone varietal, producing bold, structured wines.",
    "wrongAnswerExplanations": {
      "Pinot Noir": "Pinot Noir produces light-colored wines with soft tannins, opposite of the description.",
      "Gamay": "Gamay creates light, fruity wines, not deeply colored tannic wines.",
      "Zinfandel": "Zinfandel isn't commonly grown in Northern Virginia's climate."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which early U.S. president spent decades experimenting with European grapevines in Virginia and recorded a 1774 planting by Tuscan growers in his garden journal?",
    "options": [
      "George Washington",
      "Thomas Jefferson",
      "James Madison",
      "James Monroe"
    ],
    "correctAnswer": "Thomas Jefferson",
    "explanation": "Jefferson recorded the work of Tuscan growers in his garden journal in April 1774. He repeatedly tried to establish European grapevines at Monticello.",
    "wrongAnswerExplanations": {
      "George Washington": "Washington also experimented with grapes at Mount Vernon. The journal entry about the Tuscan growers belongs to Jefferson.",
      "James Madison": "Madison farmed at Montpelier. The 1774 planting took place at Jefferson’s estate.",
      "James Monroe": "Monroe later farmed near Jefferson in Virginia. Jefferson documented the work of the Tuscan growers."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which growing-season condition commonly challenges Northern Virginia vineyards?",
    "options": [
      "Warm humidity and frequent rainfall",
      "A completely rainless summer",
      "Year-round tropical heat",
      "Permanent winter frost"
    ],
    "correctAnswer": "Warm humidity and frequent rainfall",
    "explanation": "Northern Virginia's warm, humid growing season can increase fungal pressure, so airflow, canopy management, drainage, and timely vineyard work are important.",
    "wrongAnswerExplanations": {
      "A completely rainless summer": "Northern Virginia normally receives summer rainfall and is not a desert climate.",
      "Year-round tropical heat": "The region has four distinct seasons rather than tropical temperatures all year.",
      "Permanent winter frost": "Winter cold occurs, but frost is not permanent through the growing season."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "After several rainy days, a Virginia grower postpones driving heavy equipment through a vineyard. What can that protect?",
    "options": [
      "The open spaces in the soil that let roots get air",
      "The fruit’s sugar level before the next dry day",
      "The leaves’ ability to shed dew from their surfaces",
      "The berries’ natural color as they begin to ripen"
    ],
    "correctAnswer": "The open spaces in the soil that let roots get air",
    "explanation": "Heavy wheels can compact wet soil and leave deep ruts. Preserving pore space helps water and air reach the roots.",
    "wrongAnswerExplanations": {
      "The fruit’s sugar level before the next dry day": "Driving between the rows does not directly change the amount of sugar in the fruit.",
      "The leaves’ ability to shed dew from their surfaces": "Leaf wetness is a canopy issue. The heavy equipment mainly affects the wet ground.",
      "The berries’ natural color as they begin to ripen": "Color development depends on variety and ripening conditions."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which of these is a hybrid grape varietal sometimes grown in Virginia, known for its disease resistance?",
    "options": [
      "Cabernet Sauvignon",
      "Chardonnay",
      "Chambourcin",
      "Merlot"
    ],
    "correctAnswer": "Chambourcin",
    "explanation": "Chambourcin is a French-American hybrid grape that offers good disease resistance, making it suitable for Virginia's humid climate.",
    "wrongAnswerExplanations": {
      "Cabernet Sauvignon": "Cabernet Sauvignon is a European vinifera grape, not a hybrid.",
      "Chardonnay": "Chardonnay is a European vinifera grape, not a hybrid.",
      "Merlot": "Merlot is a European vinifera grape, not a hybrid."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A Virginia grower wants to estimate how ripe a vineyard block is. Which berries should go into the sample?",
    "options": [
      "Berries from the largest clusters in each row",
      "Berries from sunlit clusters near the row ends",
      "Berries from several rows and both sides of the vines",
      "Berries from the darkest clusters near the center"
    ],
    "correctAnswer": "Berries from several rows and both sides of the vines",
    "explanation": "Sampling several parts of the block and different exposures gives a better picture of the fruit the crew will pick.",
    "wrongAnswerExplanations": {
      "Berries from the largest clusters in each row": "Large clusters may develop differently from smaller ones.",
      "Berries from sunlit clusters near the row ends": "Exposed clusters at the ends can ripen differently from shaded fruit farther in.",
      "Berries from the darkest clusters near the center": "Choosing by color favors berries that already look ripe."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which type of wine is Virginia increasingly gaining recognition for, besides its still wines?",
    "options": [
      "Fortified wines",
      "Dessert wines",
      "Sparkling wines",
      "Organic wines"
    ],
    "correctAnswer": "Sparkling wines",
    "explanation": "Virginia's terroir and winemaking expertise are increasingly producing high-quality sparkling wines, often made using the traditional method.",
    "wrongAnswerExplanations": {
      "Fortified wines": "Virginia is not particularly known for fortified wine production.",
      "Dessert wines": "While some dessert wines are made, sparkling wines are gaining more widespread recognition.",
      "Organic wines": "While some organic wines are made, sparkling wines are a specific category gaining recognition."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which natural feature helps define the western side of Loudoun County's wine landscape?",
    "options": [
      "The Blue Ridge Mountains",
      "The Appalachian Plateau",
      "The Atlantic barrier islands",
      "The Great Dismal Swamp"
    ],
    "correctAnswer": "The Blue Ridge Mountains",
    "explanation": "The Blue Ridge Mountains form a dramatic western edge to Loudoun County and influence elevation, slope exposure, air movement, and local vineyard conditions.",
    "wrongAnswerExplanations": {
      "The Appalachian Plateau": "The Appalachian Plateau lies much farther west and does not define Loudoun's landscape.",
      "The Atlantic barrier islands": "Virginia's barrier islands are far east of Loudoun County.",
      "The Great Dismal Swamp": "The Great Dismal Swamp is in southeastern Virginia, not Loudoun."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "What is a common food pairing for Virginia ham?",
    "options": [
      "Bone-dry, heavily oaked Cabernet Sauvignon",
      "Rich, syrupy late-harvest Petit Manseng",
      "Crisp dry rosé or bright Cabernet Franc",
      "Sweet, fortified ruby Port"
    ],
    "correctAnswer": "Crisp dry rosé or bright Cabernet Franc",
    "explanation": "The saltiness and richness of Virginia ham pair well with a crisp dry rosé or a fruit-forward, slightly herbal Cabernet Franc.",
    "wrongAnswerExplanations": {
      "Bone-dry, heavily oaked Cabernet Sauvignon": "Heavy oak and firm tannin can dominate the ham's savory character.",
      "Rich, syrupy late-harvest Petit Manseng": "A concentrated dessert style is usually sweeter and heavier than this pairing needs.",
      "Sweet, fortified ruby Port": "Ruby Port is far sweeter and more alcoholic than a typical pairing for salty ham."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Two wineries pay the same rates for supplies and services. A Northern Virginia estate bottles 600 bottles per run and a larger winery bottles 6,000. Which expense costs the estate more per bottle?",
    "options": [
      "Setting up the bottling line, billed per run",
      "Buying bottles, billed per dozen",
      "Buying corks, billed per hundred",
      "Printing labels, billed per sheet of 50"
    ],
    "correctAnswer": "Setting up the bottling line, billed per run",
    "explanation": "A flat fee is spread across fewer bottles in a small run. A $600 setup costs $1 per bottle for 600 bottles, but just 10 cents each for 6,000.",
    "wrongAnswerExplanations": {
      "Buying bottles, billed per dozen": "Each dozen supplies twelve bottles at the same unit cost for either winery.",
      "Buying corks, billed per hundred": "Each bottle uses one cork, so the same unit price gives the same cost per bottle.",
      "Printing labels, billed per sheet of 50": "Each sheet provides 50 labels and both runs use complete sheets, so the unit cost is the same."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A Virginia grower sees leaf disease spreading through a vineyard before the grapes are ripe. Why does protecting healthy leaves still matter?",
    "options": [
      "Healthy leaves keep ripe berries from losing tartness",
      "Healthy leaves supply sugars that help grapes ripen",
      "Healthy leaves determine the color of the seeds",
      "Healthy leaves keep the soil from draining too quickly"
    ],
    "correctAnswer": "Healthy leaves supply sugars that help grapes ripen",
    "explanation": "Leaves make the sugars that support ripening. Losing too much healthy leaf area before harvest can slow development of the fruit.",
    "wrongAnswerExplanations": {
      "Healthy leaves keep ripe berries from losing tartness": "Acidity changes with ripeness and temperature. The primary role of leaves here is making sugars.",
      "Healthy leaves determine the color of the seeds": "Seed color changes as berries mature. It is not the main reason to protect the canopy.",
      "Healthy leaves keep the soil from draining too quickly": "Soil drainage depends mainly on the site and soil profile."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "What is a common practice in Virginia vineyards to manage humidity and promote air circulation?",
    "options": [
      "Dense planting",
      "Leaf pulling (canopy management)",
      "Deep irrigation",
      "Using plastic covers"
    ],
    "correctAnswer": "Leaf pulling (canopy management)",
    "explanation": "Canopy management, including leaf pulling, helps improve air circulation around grape clusters, reducing disease risk in humid climates.",
    "wrongAnswerExplanations": {
      "Dense planting": "Dense planting would reduce air circulation, not improve it.",
      "Deep irrigation": "Irrigation doesn't directly address air circulation issues.",
      "Using plastic covers": "Plastic covers would trap humidity, not reduce it."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which white grape varietal, known for its crispness, is gaining popularity in Virginia?",
    "options": [
      "Pinot Grigio",
      "Riesling",
      "Albariño",
      "Gewürztraminer"
    ],
    "correctAnswer": "Albariño",
    "explanation": "Albariño, a Spanish white grape, is showing promise in Virginia, producing vibrant, aromatic wines with good acidity.",
    "wrongAnswerExplanations": {
      "Pinot Grigio": "While grown, Pinot Grigio is not specifically noted as gaining popularity for its crispness.",
      "Riesling": "Riesling is grown but Albariño is the specific variety gaining recognition for its vibrant, crisp style.",
      "Gewürztraminer": "Gewürztraminer is not commonly associated with Virginia's emerging crisp white wines."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A Virginia wine lists Middleburg Virginia as its American Viticultural Area (AVA). Which claim about grape origin follows from that designation?",
    "options": [
      "At least 85% of the wine comes from grapes grown in the named area",
      "At least 85% of the wine comes from one vineyard in the area",
      "All the grapes come from land the winery owns in the area",
      "All the grapes were picked in the same year in the area"
    ],
    "correctAnswer": "At least 85% of the wine comes from grapes grown in the named area",
    "explanation": "Under federal rules, at least 85% of the wine must come from grapes grown within the named AVA. The designation also has a finishing-location requirement.",
    "wrongAnswerExplanations": {
      "At least 85% of the wine comes from one vineyard in the area": "The grapes can come from several vineyards within an AVA.",
      "All the grapes come from land the winery owns in the area": "An AVA designation by itself does not require winery-owned vineyards.",
      "All the grapes were picked in the same year in the area": "Vintage labeling is separate from the named growing area."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "What is a common challenge for Virginia vineyards during hurricane season?",
    "options": [
      "Rapid sugar spikes caused by intense sunshine",
      "Heavy rain, rot pressure, and wind damage",
      "Tartrate crystals forming inside unpicked berries",
      "Premature winter dormancy in vine roots"
    ],
    "correctAnswer": "Heavy rain, rot pressure, and wind damage",
    "explanation": "Hurricane season can bring heavy rains and strong winds, posing risks of rot and physical damage to vines and crops.",
    "wrongAnswerExplanations": {
      "Rapid sugar spikes caused by intense sunshine": "Hurricane systems are defined by clouds, rain, and wind rather than prolonged intense sunshine.",
      "Tartrate crystals forming inside unpicked berries": "Tartrate precipitation is a wine-stability issue, not a hurricane-season vineyard hazard.",
      "Premature winter dormancy in vine roots": "Hurricanes do not normally trigger winter dormancy."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which grape varietal is often blended with Cabernet Franc in Virginia to create Bordeaux-style red blends?",
    "options": [
      "Pinot Noir",
      "Merlot",
      "Syrah",
      "Grenache"
    ],
    "correctAnswer": "Merlot",
    "explanation": "Merlot is a common blending partner with Cabernet Franc (and sometimes Cabernet Sauvignon and Petit Verdot) in Virginia's Bordeaux-style red wines.",
    "wrongAnswerExplanations": {
      "Pinot Noir": "Pinot Noir is not typically used in Bordeaux-style blends.",
      "Syrah": "Syrah is more typical of Rhône-style blends. Merlot is a traditional Bordeaux partner for Cabernet Franc.",
      "Grenache": "Grenache is a common component of southern Rhône blends."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "What is the purpose of 'netting' in Virginia vineyards?",
    "options": [
      "To hold trunks upright in place of trellising",
      "To protect ripening grapes from birds and wildlife",
      "To prevent pollination between red and white varieties",
      "To collect rainwater for irrigation"
    ],
    "correctAnswer": "To protect ripening grapes from birds and wildlife",
    "explanation": "Netting is a common solution used by vineyards to prevent birds and other wildlife from consuming ripening grapes.",
    "wrongAnswerExplanations": {
      "To hold trunks upright in place of trellising": "Posts and trellis wires support vines; netting protects fruit.",
      "To prevent pollination between red and white varieties": "Wine grapes usually self-pollinate, and netting is not used to control grape color crosses.",
      "To collect rainwater for irrigation": "Vineyard nets are not rainwater-harvesting systems."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which grape is the primary variety in the wines from the 'Rioja' region?",
    "options": [
      "Tempranillo",
      "Grenache",
      "Cabernet Sauvignon",
      "Syrah"
    ],
    "correctAnswer": "Tempranillo",
    "explanation": "The Tempranillo grape is the backbone of most red wines from the Rioja region of Spain.",
    "wrongAnswerExplanations": {
      "Grenache": "Grenache is used in Rioja, but Tempranillo is the primary grape.",
      "Cabernet Sauvignon": "Cabernet Sauvignon is not traditionally used in Rioja wines.",
      "Syrah": "Syrah is not traditionally used in Rioja wines."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "In Portugal's Douro Valley, which style of Port is aged in smaller wooden barrels to develop golden-brown color and nutty, caramel, and dried-fruit notes?",
    "options": [
      "Ruby Port",
      "Tawny Port",
      "Late Bottled Vintage (LBV) Port",
      "Vintage Port"
    ],
    "correctAnswer": "Tawny Port",
    "explanation": "Tawny Port is aged oxidatively in wooden casks (pipes), turning a golden-amber color and developing nutty, caramel, and fig flavors.",
    "wrongAnswerExplanations": {
      "Ruby Port": "Ruby Port is aged largely in bulk tanks to preserve its bright red color and fresh berry fruit.",
      "Late Bottled Vintage (LBV) Port": "LBV Port comes from a single harvest year and is aged four to six years in large vats, retaining a dark ruby profile unless labeled otherwise.",
      "Vintage Port": "Vintage Port is bottled after only about two years in wood and ages primarily in the bottle rather than oxidatively in small casks."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which grape is widely considered the 'flagship' red varietal of Portugal, used in both Port and dry reds?",
    "options": [
      "Tempranillo",
      "Touriga Nacional",
      "Sangiovese",
      "Malbec"
    ],
    "correctAnswer": "Touriga Nacional",
    "explanation": "Touriga Nacional is prized for its small berries, deep color, and intense tannins, providing the backbone for Portugal's finest wines.",
    "wrongAnswerExplanations": {
      "Tempranillo": "Known as Tinta Roriz in Portugal, it is important but Touriga Nacional is the true flagship.",
      "Sangiovese": "This is the signature grape of Italy's Tuscany region.",
      "Malbec": "Malbec is the signature grape of Argentina."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Portugal is a leading source of a wine closure harvested from trees in regions such as Alentejo. Which part of the tree supplies the material?",
    "options": [
      "The heartwood",
      "The seed husk",
      "The outer bark",
      "The soft inner wood"
    ],
    "correctAnswer": "The outer bark",
    "explanation": "Natural cork is cut from the outer bark of the cork oak. The bark can regrow after skilled harvesting.",
    "wrongAnswerExplanations": {
      "The heartwood": "Heartwood is the older central wood. Cork is harvested without cutting down the tree.",
      "The seed husk": "Cork oak seeds are acorns. They do not provide the material for natural stoppers.",
      "The soft inner wood": "Cork comes from the bark rather than the trunk’s interior."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "In Portugal’s Douro Valley, what makes the region’s fractured rock useful to vines during dry summers?",
    "options": [
      "Cracks allow water to reach deeper roots",
      "Dark surfaces reflect heat away from the soil",
      "Thin layers keep rainwater near the surface",
      "Smooth rock faces slow evaporation from leaves"
    ],
    "correctAnswer": "Cracks allow water to reach deeper roots",
    "explanation": "Schist is a signature rock of the Douro. Water can seep between its layers to reach roots well below the surface.",
    "wrongAnswerExplanations": {
      "Dark surfaces reflect heat away from the soil": "Dark rock absorbs heat during the day.",
      "Thin layers keep rainwater near the surface": "Water can travel deep through the fractures, away from the rapidly drying surface.",
      "Smooth rock faces slow evaporation from leaves": "Water loss from leaves depends on conditions around the canopy."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "In the Alentejo region, what traditional vessels are often used for fermenting and aging 'Vinho de Talha'?",
    "options": [
      "Stainless steel tanks",
      "Small oak barriques",
      "Large clay amphorae",
      "Concrete eggs"
    ],
    "correctAnswer": "Large clay amphorae",
    "explanation": "Vinho de Talha refers to the 2,000-year-old tradition of making wine in large clay pots, a practice still preserved in Alentejo.",
    "wrongAnswerExplanations": {
      "Stainless steel tanks": "These are used for modern, temperature-controlled winemaking.",
      "Small oak barriques": "A French tradition used for imparting vanilla and spice flavors.",
      "Concrete eggs": "Concrete eggs are used in modern cellars. Traditional talha vessels are made from clay."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which bold red grape is considered Uruguay’s signature variety?",
    "options": [
      "Merlot",
      "Tannat",
      "Syrah",
      "Carmenere"
    ],
    "correctAnswer": "Tannat",
    "explanation": "Tannat is Uruguay’s flagship grape. It typically makes structured red wines with noticeable tannins.",
    "wrongAnswerExplanations": {
      "Merlot": "Grows well in Uruguay but is not the national signature.",
      "Syrah": "Common in the 'New World' but Tannat is Uruguay's claim to fame.",
      "Carmenere": "This is the signature grape of Uruguay's neighbor, Chile."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Uruguay’s wine regions are heavily influenced by their proximity to which body of water?",
    "options": [
      "Pacific Ocean",
      "Mediterranean Sea",
      "Atlantic Ocean",
      "Gulf of Mexico"
    ],
    "correctAnswer": "Atlantic Ocean",
    "explanation": "The Atlantic and the Rio de la Plata provide cooling breezes that create a maritime climate similar to Bordeaux.",
    "wrongAnswerExplanations": {
      "Pacific Ocean": "This influences Chile and California, but not Uruguay on the east coast.",
      "Mediterranean Sea": "This is located between Europe and Africa.",
      "Gulf of Mexico": "This is located in North America."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "A winery switches to lighter glass for its standard bottles. Which environmental benefit is most directly linked to the change?",
    "options": [
      "Lower electricity use in refrigerated cellars",
      "Lower emissions from glassmaking and transport",
      "Less water needed to rinse bottles before filling",
      "Less cardboard needed to separate bottles in a case"
    ],
    "correctAnswer": "Lower emissions from glassmaking and transport",
    "explanation": "Using less glass per bottle can reduce manufacturing energy and the fuel needed to move a shipment.",
    "wrongAnswerExplanations": {
      "Lower electricity use in refrigerated cellars": "Cellar cooling depends mainly on the space, insulation and temperature setting.",
      "Less water needed to rinse bottles before filling": "Rinsing depends on the equipment and bottle dimensions.",
      "Less cardboard needed to separate bottles in a case": "Lighter bottles can still require the same dividers and protection."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Compared to French Tannat, Uruguayan Tannat is generally described as being...",
    "options": [
      "More acidic and harsher",
      "Lower in alcohol",
      "Fruitier with softer tannins",
      "Exclusively sweet"
    ],
    "correctAnswer": "Fruitier with softer tannins",
    "explanation": "Uruguay's climate allows the grape to ripen fully, resulting in a more velvet-like texture compared to the rustic versions from Madiran, France.",
    "wrongAnswerExplanations": {
      "More acidic and harsher": "This describes Tannat grown in cooler, more traditional French climates.",
      "Lower in alcohol": "Warmer New World climates often lead to slightly higher alcohol.",
      "Exclusively sweet": "While some late-harvest versions exist, the vast majority is dry red wine."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "For decades, many Chilean vineyards thought they were growing Merlot, only to discover it was actually which 'lost' Bordeaux variety?",
    "options": [
      "Malbec",
      "Petit Verdot",
      "Carmenere",
      "Cabernet Franc"
    ],
    "correctAnswer": "Carmenere",
    "explanation": "DNA testing in 1994 revealed that much of Chile's Merlot was actually Carmenere, which had been nearly extinct in Europe.",
    "wrongAnswerExplanations": {
      "Malbec": "Malbec was never confused with Merlot in Chile on a large scale.",
      "Petit Verdot": "Used primarily as a blending grape, its leaf and berry shape are distinct.",
      "Cabernet Franc": "Though a parent of Merlot, it was not the subject of the famous Chilean mix-up."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Chile is one of the few wine-producing countries in the world that has never been affected by which vineyard-destroying pest?",
    "options": [
      "Glassy-winged Sharpshooter",
      "Phylloxera",
      "Spider Mites",
      "Mealybugs"
    ],
    "correctAnswer": "Phylloxera",
    "explanation": "Chile is recognized for remaining free of grape phylloxera. Many vineyards can grow vines on their own roots.",
    "wrongAnswerExplanations": {
      "Glassy-winged Sharpshooter": "Spreads Pierce's disease, primarily a concern in California.",
      "Spider Mites": "A common vineyard pest found in Chile and elsewhere.",
      "Mealybugs": "Commonly found in many global vineyards, including Chile."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "The Casablanca Valley in Chile is especially known for producing high-quality wines from which two cool-climate grapes?",
    "options": [
      "Cabernet and Merlot",
      "Sauvignon Blanc and Chardonnay",
      "Syrah and Malbec",
      "Zinfandel and Petite Sirah"
    ],
    "correctAnswer": "Sauvignon Blanc and Chardonnay",
    "explanation": "The Casablanca Valley's proximity to the Pacific Ocean provides the morning fog and cool breezes necessary for vibrant white wines.",
    "wrongAnswerExplanations": {
      "Cabernet and Merlot": "These prefer the warmer Maipo or Colchagua Valleys.",
      "Syrah and Malbec": "These generally require more heat than the Casablanca Valley offers.",
      "Zinfandel and Petite Sirah": "These are California specialties, rarely found in Casablanca."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is the primary cooling influence that allows Chilean grapes to maintain acidity despite the sunny climate?",
    "options": [
      "The Gulf Stream",
      "The Humboldt Current",
      "The Jet Stream",
      "The Monsoon"
    ],
    "correctAnswer": "The Humboldt Current",
    "explanation": "This cold ocean current brings icy water from Antarctica up the coast of Chile, creating cooling breezes that reach the inland valleys.",
    "wrongAnswerExplanations": {
      "The Gulf Stream": "This warm current influences the climate of Europe and the US East Coast.",
      "The Jet Stream": "A high-altitude air current that affects global weather patterns, not specific coastal cooling.",
      "The Monsoon": "A seasonal wind pattern associated with heavy rain in Asia."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Argentina is well known for Malbec. Which white grape is the country’s distinctive floral and aromatic specialty?",
    "options": [
      "Pinot Grigio",
      "Sauvignon Blanc",
      "Torrontés",
      "Chardonnay"
    ],
    "correctAnswer": "Torrontés",
    "explanation": "Torrontés Riojano is a South American cross of Muscat of Alexandria and Criolla Chica. Its floral aromas make it an Argentine specialty.",
    "wrongAnswerExplanations": {
      "Pinot Grigio": "Pinot Grigio is grown internationally and has a particularly strong association with Italy.",
      "Sauvignon Blanc": "Argentina grows Sauvignon Blanc, a grape also closely associated with the Loire Valley and New Zealand.",
      "Chardonnay": "Argentina also makes Chardonnay. The distinctive floral grape in this question is Torrontés."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "In Argentina, 'High Altitude' viticulture is essential. In which province would you find the celebrated Uco Valley?",
    "options": [
      "Salta",
      "San Juan",
      "Mendoza",
      "Patagonia"
    ],
    "correctAnswer": "Mendoza",
    "explanation": "The Uco Valley in Mendoza features some of the highest vineyards in the world, producing Malbecs with incredible color and acidity.",
    "wrongAnswerExplanations": {
      "Salta": "Located further north, Salta is famous for even higher altitude vineyards (like Cafayate).",
      "San Juan": "Argentina's second-largest wine region, known for Syrah and everyday wines.",
      "Patagonia": "The southernmost region, much cooler and lower in elevation than the Uco Valley."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "What is the primary source of water for irrigation in the desert-like wine regions of Mendoza?",
    "options": [
      "Desalinated ocean water",
      "Snowmelt from the Andes Mountains",
      "Local rainfall",
      "Deep underground salt aquifers"
    ],
    "correctAnswer": "Snowmelt from the Andes Mountains",
    "explanation": "Argentina's wine regions are rain shadows; they rely on a network of canals carrying pure snowmelt from the Andes peaks.",
    "wrongAnswerExplanations": {
      "Desalinated ocean water": "Mendoza is far inland and high elevation; ocean water is not accessible.",
      "Local rainfall": "Mendoza is extremely dry, receiving only about 8-10 inches of rain per year.",
      "Deep underground salt aquifers": "Salty water would damage the vines; fresh snowmelt is the preferred source."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Why can high-elevation vineyards help Malbec retain freshness in sunny Mendoza?",
    "options": [
      "Cooler nights slow acid loss in the grapes",
      "Thin air prevents grapes from developing color",
      "Mountain soils eliminate the need for irrigation",
      "Higher sites always receive more annual rainfall"
    ],
    "correctAnswer": "Cooler nights slow acid loss in the grapes",
    "explanation": "Mendoza's high vineyards can combine strong daytime sunlight with cool nights, helping grapes develop color and flavor while retaining acidity.",
    "wrongAnswerExplanations": {
      "Thin air prevents grapes from developing color": "Strong ultraviolet light at elevation can contribute to color development rather than prevent it.",
      "Mountain soils eliminate the need for irrigation": "Most Mendoza vineyards still depend on irrigation supplied largely by Andean snowmelt.",
      "Higher sites always receive more annual rainfall": "Elevation affects temperature, but Mendoza remains broadly dry and rain-shadowed."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "The Zonda is a significant climatic factor in Argentina. What exactly is it?",
    "options": [
      "A type of irrigation canal",
      "A fierce, hot, dry wind from the Andes",
      "A specific type of granite soil",
      "A traditional harvest festival"
    ],
    "correctAnswer": "A fierce, hot, dry wind from the Andes",
    "explanation": "The Zonda can reach high speeds and high temperatures, sometimes damaging flowering vines but also helping prevent grape diseases.",
    "wrongAnswerExplanations": {
      "A type of irrigation canal": "These are called 'Acequias' in Mendoza.",
      "A specific type of granite soil": "The name refers to a wind, rather than a vineyard soil.",
      "A traditional harvest festival": "The famous harvest festival in Mendoza is called 'Fiesta Nacional de la Vendimia'."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which white grape, a specialty of Southwest France, has become a notable success in Loudoun due to its thick skins and high acidity?",
    "options": [
      "Chardonnay",
      "Petit Manseng",
      "Chenin Blanc",
      "Viura"
    ],
    "correctAnswer": "Petit Manseng",
    "explanation": "In Virginia, Petit Manseng’s thick skins and loose clusters can help fruit stay sound while retaining bright acidity.",
    "wrongAnswerExplanations": {
      "Chardonnay": "A Burgundy native that is popular but more prone to rot in Virginia's humidity.",
      "Chenin Blanc": "The star of the Loire Valley, not typically associated with SW France or Loudoun's primary white specialties.",
      "Viura": "A Spanish white grape, common in Rioja but rare in Loudoun."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "The Cahors region of southwest France is the historic home of which famous red grape?",
    "options": [
      "Merlot",
      "Malbec",
      "Sangiovese",
      "Zinfandel"
    ],
    "correctAnswer": "Malbec",
    "explanation": "Malbec has deep roots in Cahors, where it traditionally produces dark, structured red wines and is sometimes locally called Côt or Auxerrois.",
    "wrongAnswerExplanations": {
      "Merlot": "Originates from Bordeaux, specifically the Libournais area.",
      "Sangiovese": "The signature red grape of Tuscany, Italy.",
      "Zinfandel": "Originally from Croatia, it is considered a California heritage grape."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "Which Bordeaux red grape is especially well suited to Virginia and often ripens more reliably than Cabernet Sauvignon?",
    "options": [
      "Cabernet Franc",
      "Malbec",
      "Carmenere",
      "Syrah"
    ],
    "correctAnswer": "Cabernet Franc",
    "explanation": "Cabernet Franc can ripen successfully in Virginia while retaining aromatic red-fruit and herbal complexity, making it an important grape across the state.",
    "wrongAnswerExplanations": {
      "Malbec": "Successful in Loudoun but generally secondary to Cabernet Franc in total acreage.",
      "Carmenere": "The 'lost' grape of Bordeaux that is now the signature of Chile.",
      "Syrah": "Common in the Rhône Valley, it can struggle with Loudoun's winter freezes."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Thomas Jefferson wrote about the wines he tasted in France in 1787. Why are his notes different from a modern critic’s account of a current release?",
    "options": [
      "They give laboratory measures of alcohol and sugar",
      "They predict which vines will ripen in Virginia today",
      "They document the wines and preferences of his era",
      "They give the exact recipe used by every producer he visited"
    ],
    "correctAnswer": "They document the wines and preferences of his era",
    "explanation": "Historical tasting notes record the wines and tastes of that period. They can tell us what a visitor encountered, without establishing how a wine now made in the same region will taste.",
    "wrongAnswerExplanations": {
      "They give laboratory measures of alcohol and sugar": "A travel diary is a first-person description, rather than a laboratory analysis.",
      "They predict which vines will ripen in Virginia today": "Modern Virginia ripening depends on grape variety, weather, and site.",
      "They give the exact recipe used by every producer he visited": "A visitor’s account does not document every step of winemaking for each producer."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A dry wine tastes a little flat next to pasta with a bright tomato sauce. What wine characteristic would be most useful to change?",
    "options": [
      "More oak flavor to match the tomatoes",
      "More acidity to keep the pairing fresh",
      "More alcohol to give the wine additional weight",
      "More tannin to balance the sauce"
    ],
    "correctAnswer": "More acidity to keep the pairing fresh",
    "explanation": "Food with noticeable acidity can make a low-acid wine feel dull. A comparably bright wine can still taste lively alongside the sauce.",
    "wrongAnswerExplanations": {
      "More oak flavor to match the tomatoes": "Oak can change aroma, but it does not solve the mismatch in acidity.",
      "More alcohol to give the wine additional weight": "Additional alcohol adds warmth or weight. It does not make the wine taste brighter.",
      "More tannin to balance the sauce": "Tannin creates grip. It does not replace freshness from acidity."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which red grape is especially associated with the clay-rich Right Bank of Bordeaux?",
    "options": [
      "Cabernet Sauvignon",
      "Merlot",
      "Syrah",
      "Pinot Noir"
    ],
    "correctAnswer": "Merlot",
    "explanation": "Merlot is central to Right Bank appellations such as Pomerol and Saint-Émilion, where clay-rich soils suit the variety.",
    "wrongAnswerExplanations": {
      "Cabernet Sauvignon": "Dominates the 'Left Bank' gravel soils of Bordeaux.",
      "Syrah": "Syrah is a signature grape of the northern Rhône.",
      "Pinot Noir": "Pinot Noir is more closely associated with Burgundy."
    },
    "category": "world-wine-regions"
  },
  {
    "question": "A Virginia winery grows both early-ripening and late-ripening red grapes. Why keep both in a difficult growing season?",
    "options": [
      "The winery can adjust its blend using the lots that ripened best",
      "The winery can pick every lot on one date without testing ripeness",
      "The winery can count on each lot having the same acidity",
      "The winery can keep all grapes on the vine until the latest lot is ready"
    ],
    "correctAnswer": "The winery can adjust its blend using the lots that ripened best",
    "explanation": "Different ripening schedules give growers more options if rain or cool weather affects one part of the harvest.",
    "wrongAnswerExplanations": {
      "The winery can pick every lot on one date without testing ripeness": "Different ripening times usually call for different harvest decisions.",
      "The winery can count on each lot having the same acidity": "Acidity varies with variety, weather, and harvest timing.",
      "The winery can keep all grapes on the vine until the latest lot is ready": "Holding early-ripening fruit that long may risk quality in a cool or wet season."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A sparkling-wine producer uses a large sealed tank for the second fermentation. Why are bubbles still present when the wine reaches the bottle?",
    "options": [
      "A chilled filter adds bubbles as the wine leaves the tank",
      "New yeast produces bubbles once the bottle reaches the shop",
      "The tank retains fermentation gas, and bottling holds it under pressure",
      "The tank lets gas escape so the wine can absorb air at bottling"
    ],
    "correctAnswer": "The tank retains fermentation gas, and bottling holds it under pressure",
    "explanation": "A sealed pressure tank retains the carbon dioxide made during fermentation. Bottling under pressure helps keep it dissolved.",
    "wrongAnswerExplanations": {
      "A chilled filter adds bubbles as the wine leaves the tank": "Filtration can remove particles. It does not generate carbon dioxide.",
      "New yeast produces bubbles once the bottle reaches the shop": "The tank method makes the bubbles in the tank before bottling.",
      "The tank lets gas escape so the wine can absorb air at bottling": "Venting the tank would let carbon dioxide escape. Air picked up at bottling does not provide the intended sparkle."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "A Virginia grower expects a few days of rain near harvest. Which decision best uses evidence from the vineyard?",
    "options": [
      "Use last year’s harvest date for every block",
      "Pick the block with the darkest berries first",
      "Pick the block with the highest yield first",
      "Compare fruit condition and ripeness block by block"
    ],
    "correctAnswer": "Compare fruit condition and ripeness block by block",
    "explanation": "Tasting berries and checking ripeness and fruit condition help the grower weigh the value of more time against the risk of rain and rot.",
    "wrongAnswerExplanations": {
      "Use last year’s harvest date for every block": "Growing seasons vary, so last year’s date is only a reference.",
      "Pick the block with the darkest berries first": "Color alone cannot tell the grower about acidity, flavor, or rot.",
      "Pick the block with the highest yield first": "Yield does not tell the grower which fruit is ready or at risk."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which Virginia red grape commonly shows spicy, peppery notes with aromas of plum, blackberry, violets, and tobacco?",
    "options": [
      "Cabernet Franc",
      "Pinot Noir",
      "Chambourcin",
      "Norton"
    ],
    "correctAnswer": "Cabernet Franc",
    "explanation": "Cabernet Franc has earned a strong reputation in Virginia and is known for its fruit, spice, floral, and tobacco characteristics.",
    "wrongAnswerExplanations": {
      "Pinot Noir": "Pinot Noir is generally associated with lighter-bodied wines and red-fruit aromas rather than Cabernet Franc's peppery Virginia profile.",
      "Chambourcin": "Chambourcin is a French-American hybrid known for berry flavors, herbal aromas, and crisp acidity.",
      "Norton": "Norton is a heritage Virginia grape known for deeply colored reds. The peppery, tobacco-like profile here points to Cabernet Franc."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Originally from Southwest France's Madiran region, which thick-skinned, high-tannin red grape has gained a strong following in Virginia for producing bold, ageworthy red wines?",
    "options": [
      "Tannat",
      "Gamay",
      "Pinot Noir",
      "Barbera"
    ],
    "correctAnswer": "Tannat",
    "explanation": "Tannat is a signature grape of Madiran in southwestern France. Virginia growers also use it for structured reds with firm tannins.",
    "wrongAnswerExplanations": {
      "Gamay": "Gamay is the light-bodied, low-tannin red grape of Beaujolais.",
      "Barbera": "Barbera is an Italian red grape prized primarily for bright acidity and low tannins rather than heavy tannic grip.",
      "Pinot Noir": "Pinot Noir typically has thinner skins and gentler tannins than Tannat."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Despite its aromas of stone fruit, pineapple, and orange blossom, how is Virginia Viognier usually made?",
    "options": [
      "Dry",
      "Fortified",
      "Sparkling",
      "Very sweet"
    ],
    "correctAnswer": "Dry",
    "explanation": "Viognier's intense fruit and floral aromas can suggest sweetness, but Virginia examples are usually produced in a dry style.",
    "wrongAnswerExplanations": {
      "Fortified": "Fortification involves adding a distilled spirit and is not the usual style for Virginia Viognier.",
      "Sparkling": "Virginia Viognier is generally produced as a still wine rather than a sparkling wine.",
      "Very sweet": "Its ripe aromas can suggest sweetness, but most Virginia Viognier is made dry."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which heritage American grape was introduced by a Richmond grower in the early 1800s and still appears on Virginia wine lists?",
    "options": [
      "Norton",
      "Cabernet Franc",
      "Chambourcin",
      "Petit Verdot"
    ],
    "correctAnswer": "Norton",
    "explanation": "Daniel Norborne Norton grew and introduced Norton from Richmond, Virginia. Modern genetic research identifies both North American and European ancestry.",
    "wrongAnswerExplanations": {
      "Cabernet Franc": "Cabernet Franc is a European variety widely grown in Virginia.",
      "Chambourcin": "Chambourcin is a French-American hybrid developed much later.",
      "Petit Verdot": "Petit Verdot is a European variety long associated with Bordeaux."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A Virginia winemaker wants a sweet version and a dry version from ripe Petit Manseng. Which decision directly controls how much grape sugar remains?",
    "options": [
      "How long the sealed bottles spend in the cellar",
      "Whether the harvested grapes are pressed by hand",
      "How far the fermentation is allowed to proceed",
      "What color glass the producer uses"
    ],
    "correctAnswer": "How far the fermentation is allowed to proceed",
    "explanation": "Fermenting the juice nearly to dryness uses most of its fermentable sugar. Ending fermentation earlier can retain more of the grape’s sugar.",
    "wrongAnswerExplanations": {
      "How long the sealed bottles spend in the cellar": "Bottle aging does not restore sugar that yeast has already consumed.",
      "Whether the harvested grapes are pressed by hand": "Pressing changes juice extraction, but it does not directly determine how far yeast will consume the sugar.",
      "What color glass the producer uses": "Glass color does not change the sugar left at bottling."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A northern Virginia grower is considering a cold-hardy white hybrid such as Vidal Blanc. What does winter hardiness help the grower manage?",
    "options": [
      "How quickly the chilled juice will start fermenting",
      "How well the dormant vine survives low temperatures",
      "How quickly berries cool after a summer shower",
      "How much acidity remains if the fruit is picked late"
    ],
    "correctAnswer": "How well the dormant vine survives low temperatures",
    "explanation": "Winter hardiness helps dormant vines and buds survive low temperatures. Tender new growth after budbreak can still be damaged by spring frost.",
    "wrongAnswerExplanations": {
      "How quickly the chilled juice will start fermenting": "Fermentation is managed at the winery. Winter hardiness concerns the vine.",
      "How quickly berries cool after a summer shower": "Summer fruit temperature depends on conditions around the clusters.",
      "How much acidity remains if the fruit is picked late": "Harvest acidity depends on variety, season, and ripeness. Winter hardiness describes cold tolerance."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "Which term can refer to a winemaker or a winery proprietor in U.S. wine usage?",
    "options": [
      "Sommelier",
      "Cooper",
      "Vintner",
      "Viticulturist"
    ],
    "correctAnswer": "Vintner",
    "explanation": "Vintner is a term used for a winemaker or winery proprietor. A viticulturist focuses on growing grapes.",
    "wrongAnswerExplanations": {
      "Sommelier": "A sommelier specializes in wine service, selection, education, and food pairing rather than wine production.",
      "Cooper": "A cooper is a craftsperson who makes and repairs wooden barrels.",
      "Viticulturist": "A viticulturist specializes in growing and managing grapevines in the vineyard."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is the primary purpose of swirling wine in a glass?",
    "options": [
      "To dissolve tartrate crystals into the wine",
      "To warm the bowl and soften tannins",
      "To aerate the wine and release aromas",
      "To separate residual sugar from alcohol"
    ],
    "correctAnswer": "To aerate the wine and release aromas",
    "explanation": "Swirling increases the wine's contact with air and helps volatile aromatic compounds rise from the glass, making the wine easier to smell.",
    "wrongAnswerExplanations": {
      "To dissolve tartrate crystals into the wine": "Swirling at the table does not reliably dissolve tartrate crystals.",
      "To warm the bowl and soften tannins": "Swirling may slightly change temperature, but aroma release is its main tasting purpose.",
      "To separate residual sugar from alcohol": "Sugar and alcohol are already dissolved and do not separate through swirling."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Which tasting term covers tactile sensations such as silky, creamy, grippy, or coarse?",
    "options": [
      "Mouthfeel",
      "Vintage",
      "Acidity",
      "Bouquet"
    ],
    "correctAnswer": "Mouthfeel",
    "explanation": "Mouthfeel describes the tactile impression of wine, including texture, viscosity, carbonation, warmth, and tannic grip.",
    "wrongAnswerExplanations": {
      "Vintage": "Vintage identifies the grape harvest year.",
      "Acidity": "Acidity contributes freshness and is one part of mouthfeel, but it does not cover every tactile sensation.",
      "Bouquet": "Bouquet describes developed aromas rather than texture."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What does 'palate' refer to in wine tasting?",
    "options": [
      "The wine's visual color and clarity",
      "The wine's aromas above the glass",
      "The flavors and textures perceived in the mouth",
      "The sensations that linger only after swallowing"
    ],
    "correctAnswer": "The flavors and textures perceived in the mouth",
    "explanation": "The palate encompasses the flavors, acidity, tannins, sweetness, alcohol, body, and texture perceived while tasting wine.",
    "wrongAnswerExplanations": {
      "The wine's visual color and clarity": "Those are appearance observations, not the palate.",
      "The wine's aromas above the glass": "Those belong to the nose or aroma assessment.",
      "The sensations that linger only after swallowing": "That narrower idea is the finish; palate covers the experience in the mouth."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What is the 'finish' of a wine?",
    "options": [
      "The dosage added before a sparkling wine is corked",
      "The flavors and sensations lingering after tasting",
      "The point when alcoholic fermentation stops",
      "The visual brightness and clarity in the glass"
    ],
    "correctAnswer": "The flavors and sensations lingering after tasting",
    "explanation": "The finish is the collection of flavors and sensations that remains after swallowing or spitting the wine; its length and character help describe wine quality.",
    "wrongAnswerExplanations": {
      "The dosage added before a sparkling wine is corked": "That final addition is dosage, not finish.",
      "The point when alcoholic fermentation stops": "Finish is a sensory term rather than a production milestone.",
      "The visual brightness and clarity in the glass": "Clarity describes appearance; finish describes what lingers on the palate."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "What is 'must' in winemaking?",
    "options": [
      "Freshly crushed juice with grape solids",
      "Finished wine spoiled by unwanted microbes",
      "Fine sediment left after fermentation and aging",
      "Toasted oak vessel used for wine maturation"
    ],
    "correctAnswer": "Freshly crushed juice with grape solids",
    "explanation": "Must is the unfermented mixture produced after grapes are crushed, generally including juice along with skins, seeds, and sometimes stems.",
    "wrongAnswerExplanations": {
      "Finished wine spoiled by unwanted microbes": "A spoiled wine is described by its specific fault, not as must.",
      "Fine sediment left after fermentation and aging": "That sediment is generally called lees.",
      "Toasted oak vessel used for wine maturation": "That is a barrel; must is grape material before or during early fermentation."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What does 'punching down' mean in red winemaking?",
    "options": [
      "Pressing fermented skins again for heavy press wine",
      "Pushing the floating cap back into fermenting juice",
      "Removing wine from sediment into a clean vessel",
      "Pumping wine from below and spraying it over the cap"
    ],
    "correctAnswer": "Pushing the floating cap back into fermenting juice",
    "explanation": "During red-wine fermentation, grape skins rise and form a cap. Punching it down keeps the skins wet and continues the extraction of color, flavor, and tannin.",
    "wrongAnswerExplanations": {
      "Pressing fermented skins again for heavy press wine": "That is pressing, which occurs after or near the end of fermentation.",
      "Removing wine from sediment into a clean vessel": "That is racking.",
      "Pumping wine from below and spraying it over the cap": "That is a pump-over, another cap-management technique."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is 'riddling' in sparkling wine production?",
    "options": [
      "Adding yeast and sugar for bottle fermentation",
      "Rotating bottles to collect yeast in their necks",
      "Freezing the neck and ejecting the yeast plug",
      "Adding wine and sugar after sediment removal"
    ],
    "correctAnswer": "Rotating bottles to collect yeast in their necks",
    "explanation": "In traditional-method sparkling-wine production, riddling gradually moves the spent yeast sediment into the bottle's neck so it can be removed.",
    "wrongAnswerExplanations": {
      "Adding yeast and sugar for bottle fermentation": "That addition is tirage.",
      "Freezing the neck and ejecting the yeast plug": "That removal step is disgorgement.",
      "Adding wine and sugar after sediment removal": "That final adjustment is dosage."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is 'disgorgement' in sparkling wine production?",
    "options": [
      "Rotating bottles to collect sediment in the neck",
      "Expelling the collected yeast sediment from the bottle",
      "Adding wine and sugar to balance the final style",
      "Aging on spent yeast to develop brioche aromas"
    ],
    "correctAnswer": "Expelling the collected yeast sediment from the bottle",
    "explanation": "After riddling, disgorgement removes the plug of yeast sediment from the bottle, leaving the sparkling wine clear before final corking.",
    "wrongAnswerExplanations": {
      "Rotating bottles to collect sediment in the neck": "That preparatory step is riddling.",
      "Adding wine and sugar to balance the final style": "That post-disgorgement addition is dosage.",
      "Aging on spent yeast to develop brioche aromas": "That flavor development is associated with lees aging and autolysis."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is the Brix scale used to measure?",
    "options": [
      "The acidity of finished wine",
      "The sugar content of grapes or juice",
      "The pressure in a sparkling-wine bottle",
      "The age of a grapevine"
    ],
    "correctAnswer": "The sugar content of grapes or juice",
    "explanation": "Degrees Brix measure dissolved sugar in grape juice and help growers and winemakers assess grape ripeness and potential alcohol.",
    "wrongAnswerExplanations": {
      "The acidity of finished wine": "Wine acidity is measured using pH and titratable-acidity testing rather than Brix.",
      "The pressure in a sparkling-wine bottle": "Bottle pressure is measured in units such as bars, not degrees Brix.",
      "The age of a grapevine": "Vine age is counted in years and is unrelated to the Brix scale."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is the period when grapes begin to change color and ripen called?",
    "options": [
      "Bud break",
      "Flowering",
      "Veraison",
      "Dormancy"
    ],
    "correctAnswer": "Veraison",
    "explanation": "Veraison marks the onset of ripening, when red grapes begin changing color and both red and white grapes soften and accumulate sugar.",
    "wrongAnswerExplanations": {
      "Bud break": "Bud break occurs earlier, when new shoots first emerge from dormant buds.",
      "Flowering": "Flowering is when grapevine flowers bloom and are pollinated, well before ripening begins.",
      "Dormancy": "Dormancy is the vine's winter resting period after the growing season."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "How was the phylloxera crisis addressed in European vineyards?",
    "options": [
      "Crossing French vines with thick-skinned Riesling",
      "Grafting European vines onto resistant American rootstocks",
      "Replanting only in water-retaining clay soils",
      "Heat-pasteurizing grape must before fermentation"
    ],
    "correctAnswer": "Grafting European vines onto resistant American rootstocks",
    "explanation": "European wine-grape varieties were grafted onto American rootstocks that could tolerate phylloxera, allowing the desired European fruit to grow on resistant roots.",
    "wrongAnswerExplanations": {
      "Crossing French vines with thick-skinned Riesling": "The widely adopted solution was grafting, not replacing European varieties with Riesling crosses.",
      "Replanting only in water-retaining clay soils": "Soil choice alone did not solve phylloxera across Europe.",
      "Heat-pasteurizing grape must before fermentation": "Phylloxera attacks vine roots in the vineyard, not grape must in the cellar."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which acid is generally the most important naturally occurring acid in wine grapes?",
    "options": [
      "Lactic acid",
      "Tartaric acid",
      "Acetic acid",
      "Carbonic acid"
    ],
    "correctAnswer": "Tartaric acid",
    "explanation": "Tartaric acid is the principal acid in wine grapes. It contributes freshness, helps stabilize a wine's pH, and remains important throughout winemaking.",
    "wrongAnswerExplanations": {
      "Lactic acid": "Lactic acid is produced mainly when malic acid is converted during malolactic fermentation.",
      "Acetic acid": "Acetic acid is a volatile acid; excessive amounts can make wine smell or taste vinegary.",
      "Carbonic acid": "Carbonic acid forms when carbon dioxide dissolves in liquid, but it is not the principal natural acid in grapes."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "question": "What happens during malolactic fermentation?",
    "options": [
      "Grape sugar is converted directly into alcohol",
      "Tannins are converted into sugar",
      "Carbon dioxide is injected into still wine",
      "Sharper malic acid is converted into softer lactic acid"
    ],
    "correctAnswer": "Sharper malic acid is converted into softer lactic acid",
    "explanation": "During malolactic fermentation, bacteria convert sharper malic acid into softer lactic acid, often giving the wine a rounder, creamier texture.",
    "wrongAnswerExplanations": {
      "Grape sugar is converted directly into alcohol": "Yeast performs alcoholic fermentation, which converts grape sugar into alcohol.",
      "Tannins are converted into sugar": "Tannins are structural compounds and are not converted into sugar during malolactic fermentation.",
      "Carbon dioxide is injected into still wine": "Malolactic fermentation is an acid conversion, not a carbonation technique."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "A winery wants a clear young wine to lose as little aroma as possible before bottling. Why might it check a small test sample before treating the whole tank?",
    "options": [
      "To see how the treatment affects clarity and flavor",
      "To determine which grape was planted in the vineyard",
      "To measure whether the wine can complete a second fermentation",
      "To reassess the average age of the barrels"
    ],
    "correctAnswer": "To see how the treatment affects clarity and flavor",
    "explanation": "A small trial lets the winemaker compare clarity and flavor before applying a treatment to the entire lot.",
    "wrongAnswerExplanations": {
      "To determine which grape was planted in the vineyard": "The producer’s vineyard and lot records identify the grape.",
      "To measure whether the wine can complete a second fermentation": "A separate fermentation trial could answer that, but this trial is about a clarification choice.",
      "To reassess the average age of the barrels": "Barrel records track barrel age. A clarification test compares results in the wine."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What does the winemaking term 'sur lie' mean?",
    "options": [
      "Aged in new, heavily toasted oak barrels",
      "Fermented with whole clusters and stems",
      "Aged in contact with fine yeast sediment",
      "Fortified with a distilled grape spirit"
    ],
    "correctAnswer": "Aged in contact with fine yeast sediment",
    "explanation": "Sur lie means 'on the lees.' The wine remains in contact with fine yeast sediment during aging, which can add body, texture, and bread-like complexity.",
    "wrongAnswerExplanations": {
      "Aged in new, heavily toasted oak barrels": "Oak aging and sur-lie aging are separate choices, although both can occur in one wine.",
      "Fermented with whole clusters and stems": "That describes whole-cluster fermentation.",
      "Fortified with a distilled grape spirit": "That describes fortification."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is a cooper?",
    "options": [
      "A professional wine buyer",
      "A vineyard irrigation specialist",
      "A craftsperson who makes and repairs wooden barrels",
      "A laboratory that tests grape sugar"
    ],
    "correctAnswer": "A craftsperson who makes and repairs wooden barrels",
    "explanation": "A cooper is a skilled craftsperson who constructs and repairs wooden barrels, including the oak barrels commonly used to ferment or age wine.",
    "wrongAnswerExplanations": {
      "A professional wine buyer": "A professional wine buyer selects and purchases wine but does not make barrels.",
      "A vineyard irrigation specialist": "Irrigation specialists manage water systems rather than barrel construction.",
      "A laboratory that tests grape sugar": "A cooper is a person and craft, not a wine laboratory."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is maceration in winemaking?",
    "options": [
      "Keeping juice in contact with skins to extract compounds",
      "Passing finished wine through a fine filtering medium",
      "Moving clear wine away from settled fermentation sediment",
      "Adding a binding agent to remove suspended particles"
    ],
    "correctAnswer": "Keeping juice in contact with skins to extract compounds",
    "explanation": "Maceration is the period when juice or fermenting must remains in contact with grape skins and other solids, allowing color, flavor, and tannin to be extracted.",
    "wrongAnswerExplanations": {
      "Passing finished wine through a fine filtering medium": "That is filtration.",
      "Moving clear wine away from settled fermentation sediment": "That is racking.",
      "Adding a binding agent to remove suspended particles": "That is fining."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is the 'cap' during red-wine fermentation?",
    "options": [
      "Protective foil covering the top of a bottle",
      "Mineral crystals collected at the tank bottom",
      "Yeast sediment gathered in a sparkling bottle neck",
      "Floating grape solids lifted by fermentation gas"
    ],
    "correctAnswer": "Floating grape solids lifted by fermentation gas",
    "explanation": "Carbon dioxide produced during fermentation pushes grape skins and other solids to the surface, where they form a cap that winemakers manage to support extraction.",
    "wrongAnswerExplanations": {
      "Protective foil covering the top of a bottle": "That is packaging, often called a capsule.",
      "Mineral crystals collected at the tank bottom": "Those may be tartrates, not a fermentation cap.",
      "Yeast sediment gathered in a sparkling bottle neck": "That deposit is collected through riddling."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What does a pump-over do during red-wine fermentation?",
    "options": [
      "Pressing fermented grape solids for a second wine",
      "Circulating fermenting wine over the floating cap",
      "Rinsing an empty barrel with pressurized water",
      "Increasing pressure during sparkling-wine fermentation"
    ],
    "correctAnswer": "Circulating fermenting wine over the floating cap",
    "explanation": "During a pump-over, fermenting wine is drawn from the bottom of the vessel and distributed over the cap to keep it wet and promote color, flavor, and tannin extraction.",
    "wrongAnswerExplanations": {
      "Pressing fermented grape solids for a second wine": "Pressing separates liquid from solids rather than circulating liquid over the cap.",
      "Rinsing an empty barrel with pressurized water": "That is sanitation, not a pump-over.",
      "Increasing pressure during sparkling-wine fermentation": "Pump-over is a red-wine extraction technique."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is the purpose of fining a wine?",
    "options": [
      "Adding nutrients to restart a stuck fermentation",
      "Adding sugar to raise potential alcohol before fermentation",
      "Adding a binding agent that carries particles out",
      "Adding spirit to stop fermentation and retain sweetness"
    ],
    "correctAnswer": "Adding a binding agent that carries particles out",
    "explanation": "Fining agents bind with selected particles or compounds so they settle or can be removed, helping clarify the wine or adjust traits such as excessive tannin.",
    "wrongAnswerExplanations": {
      "Adding nutrients to restart a stuck fermentation": "That is fermentation management, not fining.",
      "Adding sugar to raise potential alcohol before fermentation": "That is chaptalization where permitted.",
      "Adding spirit to stop fermentation and retain sweetness": "That is fortification."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is filtration in winemaking?",
    "options": [
      "Adding sugar before alcoholic fermentation begins",
      "Exposing finished wine to oxygen in an open tank",
      "Passing wine through media that remove selected material",
      "Combining finished wines from several harvest years"
    ],
    "correctAnswer": "Passing wine through media that remove selected material",
    "explanation": "Filtration passes wine through a medium that can remove suspended particles and, with sufficiently fine filtration, microorganisms before bottling.",
    "wrongAnswerExplanations": {
      "Adding sugar before alcoholic fermentation begins": "That is chaptalization where permitted.",
      "Exposing finished wine to oxygen in an open tank": "That is oxygen management, not filtration.",
      "Combining finished wines from several harvest years": "That is blending across vintages."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What makes carbonic maceration different from conventional fermentation?",
    "options": [
      "Aging wine exclusively in new oak barrels",
      "Starting fermentation inside intact berries under carbon dioxide",
      "Drying harvested grapes before crushing and fermentation",
      "Freezing finished wine to concentrate alcohol"
    ],
    "correctAnswer": "Starting fermentation inside intact berries under carbon dioxide",
    "explanation": "Carbonic maceration begins with intact grape berries in a carbon-dioxide-rich environment, encouraging fermentation inside the berries and often producing fresh, fruity wines.",
    "wrongAnswerExplanations": {
      "Aging wine exclusively in new oak barrels": "Oak aging is unrelated to carbonic maceration.",
      "Drying harvested grapes before crushing and fermentation": "Drying concentrates grapes but is a different technique.",
      "Freezing finished wine to concentrate alcohol": "That does not define carbonic maceration."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What does 'ullage' mean in a wine bottle or barrel?",
    "options": [
      "The empty space between the wine and the top of its container",
      "The sediment left after fermentation",
      "The sweetness level of the wine",
      "The legal name of a vineyard"
    ],
    "correctAnswer": "The empty space between the wine and the top of its container",
    "explanation": "Ullage is the unfilled space between the wine and the closure or top of a bottle, barrel, or tank. Excessive ullage can increase exposure to oxygen.",
    "wrongAnswerExplanations": {
      "The sediment left after fermentation": "Fermentation sediment is generally called lees.",
      "The sweetness level of the wine": "Wine sweetness is determined mainly by residual sugar, not ullage.",
      "The legal name of a vineyard": "Ullage describes headspace in a container and is not a vineyard designation."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is the 'angel's share' during barrel aging?",
    "options": [
      "Free-run juice draining before mechanical pressing",
      "A barrel sample taken for laboratory analysis",
      "Wine lost through evaporation during barrel aging",
      "Sediment removed during clarification before bottling"
    ],
    "correctAnswer": "Wine lost through evaporation during barrel aging",
    "explanation": "The angel's share is the small amount of wine that evaporates through a barrel during aging, gradually lowering the liquid level.",
    "wrongAnswerExplanations": {
      "Free-run juice draining before mechanical pressing": "That liquid is called free-run juice.",
      "A barrel sample taken for laboratory analysis": "A wine thief can draw a sample, but it is not the angel's share.",
      "Sediment removed during clarification before bottling": "Sediment removal is not evaporation."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What is dosage in traditional-method sparkling-wine production?",
    "options": [
      "Yeast sediment gathered in the bottle neck",
      "Wine-and-sugar mixture added after disgorgement",
      "Pressure reading measured before final corking",
      "First juice released during gentle grape pressing"
    ],
    "correctAnswer": "Wine-and-sugar mixture added after disgorgement",
    "explanation": "After disgorgement, a small dosage—typically wine with a measured amount of sugar—is added before final corking and helps determine the sparkling wine's sweetness level.",
    "wrongAnswerExplanations": {
      "Yeast sediment gathered in the bottle neck": "That deposit is removed during disgorgement.",
      "Pressure reading measured before final corking": "Pressure is measured separately and is not dosage.",
      "First juice released during gentle grape pressing": "That is a pressing fraction, not dosage."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "What defines a fortified wine?",
    "options": [
      "It is aged for at least ten years",
      "It contains no residual sugar",
      "It is fermented only in stainless steel",
      "A distilled spirit is added during production"
    ],
    "correctAnswer": "A distilled spirit is added during production",
    "explanation": "Fortified wine is made by adding a distilled spirit, usually grape spirit. The timing of the addition influences the wine's alcohol level and whether natural grape sugar remains.",
    "wrongAnswerExplanations": {
      "It is aged for at least ten years": "Some fortified wines are aged for long periods, but age does not define fortification.",
      "It contains no residual sugar": "Fortified wines range from dry to very sweet.",
      "It is fermented only in stainless steel": "The fermentation vessel does not determine whether a wine is fortified."
    },
    "category": "wine-language-and-production"
  },
  {
    "question": "Which flavor profile is most typical of Albariño?",
    "options": [
      "Bright acidity with citrus, peach, and saline notes",
      "Soft acidity with cocoa, cedar, and tobacco notes",
      "Firm tannin with blackberry and black-pepper notes",
      "Luscious sweetness with caramel and raisin notes"
    ],
    "correctAnswer": "Bright acidity with citrus, peach, and saline notes",
    "explanation": "Albariño is an aromatic white grape best known for lively acidity and flavors such as lemon, grapefruit, peach, and apricot, sometimes accompanied by a saline impression.",
    "wrongAnswerExplanations": {
      "Soft acidity with cocoa, cedar, and tobacco notes": "Those traits suggest an aged red rather than Albariño.",
      "Firm tannin with blackberry and black-pepper notes": "Albariño is a white grape and is not defined by heavy tannin.",
      "Luscious sweetness with caramel and raisin notes": "Albariño is most often made as a fresh, dry white."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "Why can Northern Virginia's rolling hills be beneficial vineyard sites?",
    "options": [
      "They trap warm, humid air around fruit clusters",
      "They improve airflow and help excess water drain",
      "They block cooling breezes and preserve afternoon heat",
      "They collect rainwater in low pockets around vine roots"
    ],
    "correctAnswer": "They improve airflow and help excess water drain",
    "explanation": "Northern Virginia's rolling terrain can provide good air and water drainage, helping move excess moisture and cool air away from vineyard sites.",
    "wrongAnswerExplanations": {
      "They trap warm, humid air around fruit clusters": "Trapped humidity increases disease pressure rather than benefiting vines.",
      "They block cooling breezes and preserve afternoon heat": "Exposed slopes can receive useful air movement instead of blocking every breeze.",
      "They collect rainwater in low pockets around vine roots": "Well-chosen slopes encourage drainage rather than waterlogging."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A shop highlights a gold medal for the 2021 vintage while selling the 2023 release of the same wine. What should you expect from the newer bottle?",
    "options": [
      "Expect similar ripeness because the vineyard is the same",
      "Expect the same blend because the producer kept the name",
      "Expect the same flavor once both vintages reach the same age",
      "Expect possible differences because growing conditions vary"
    ],
    "correctAnswer": "Expect possible differences because growing conditions vary",
    "explanation": "The award applies to the wine judged. Weather and harvest decisions can change the flavor of a later vintage.",
    "wrongAnswerExplanations": {
      "Expect similar ripeness because the vineyard is the same": "The same vineyard can experience a cooler or warmer growing season from one year to the next.",
      "Expect the same blend because the producer kept the name": "The winemaker can change the proportions of a blend between years.",
      "Expect the same flavor once both vintages reach the same age": "Equal time in the bottle cannot erase differences in the fruit at harvest."
    },
    "category": "tasting-and-service"
  },
  {
    "question": "A Virginia grower leaves some foliage around grape clusters on the hot afternoon side of a row. Why keep those leaves in place?",
    "options": [
      "To give sensitive clusters some protection from intense sunlight",
      "To make the grapes ripen faster than fully exposed fruit",
      "To make the soil drain more quickly after a storm",
      "To replace the need to watch for disease in the canopy"
    ],
    "correctAnswer": "To give sensitive clusters some protection from intense sunlight",
    "explanation": "Shade from leaves can lower the fruit’s exposure to intense sun and help limit sunburn. Growers balance shade with the need for airflow.",
    "wrongAnswerExplanations": {
      "To make the grapes ripen faster than fully exposed fruit": "Shade can slow warming. It does not normally speed ripening relative to direct sun.",
      "To make the soil drain more quickly after a storm": "Leaving foliage around fruit does not change soil drainage.",
      "To replace the need to watch for disease in the canopy": "A grower still needs to consider airflow, humidity, and disease."
    },
    "category": "virginia-and-local-terroir"
  },
  {
    "question": "A Loudoun vineyard has a valley floor and a nearby hillside. On a clear, calm spring night, which site is most likely to collect cold air?",
    "options": [
      "A low hollow with little air drainage",
      "A ridge exposed to passing breezes",
      "A midslope row above the valley floor",
      "A sloping field open at its lower end"
    ],
    "correctAnswer": "A low hollow with little air drainage",
    "explanation": "Cold air flows downhill and collects in low pockets, which raises frost risk for new shoots.",
    "wrongAnswerExplanations": {
      "A ridge exposed to passing breezes": "A breeze can mix warmer air into the cold layer.",
      "A midslope row above the valley floor": "Cold air often moves past a midslope row toward the valley floor.",
      "A sloping field open at its lower end": "An open lower end gives cold air a route downhill."
    },
    "category": "virginia-and-local-terroir"
  }
];

const PRACTICAL_WINE_QUESTIONS = [
  {
    "conceptId": "practical:cold-sparkling-wine",
    "question": "Two bottles of the same sparkling wine are opened without shaking. Why does the colder bottle usually foam less?",
    "options": [
      "Cooling makes bubbles rise too slowly to escape",
      "More of the gas stays dissolved in the colder wine",
      "Less of the gas can fit in the space above the colder wine",
      "Cooling makes the bottle seal admit a little outside air"
    ],
    "correctAnswer": "More of the gas stays dissolved in the colder wine",
    "explanation": "Carbon dioxide stays dissolved more readily at lower temperatures, so less gas rushes out when the bottle opens.",
    "wrongAnswerExplanations": {
      "Cooling makes bubbles rise too slowly to escape": "Bubble speed can affect the foam in a glass. How much gas escapes when the bottle opens depends mainly on how readily it leaves the liquid.",
      "Less of the gas can fit in the space above the colder wine": "The gas above the wine takes up the space available in both bottles. Temperature affects the balance between gas in that space and gas dissolved in the wine.",
      "Cooling makes the bottle seal admit a little outside air": "A sound seal keeps outside air out. The difference develops because temperature affects dissolved gas."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:opened-red-in-refrigerator",
    "question": "You opened a dry red on Tuesday and want a glass Wednesday. What does refrigerating the reclosed bottle do?",
    "options": [
      "Reverses the flavor changes from Tuesday’s opening",
      "Keeps the tannins tasting softer at serving temperature",
      "Slows the changes that make the wine lose freshness",
      "Reduces the wine’s alcohol while the cap is on"
    ],
    "correctAnswer": "Slows the changes that make the wine lose freshness",
    "explanation": "Cool temperatures slow reactions that dull the wine after opening. You can let the next pour warm a little before drinking it.",
    "wrongAnswerExplanations": {
      "Reverses the flavor changes from Tuesday’s opening": "Cooling slows further change. It cannot undo changes that already happened.",
      "Keeps the tannins tasting softer at serving temperature": "A cold red can taste firmer. Refrigeration is useful for preserving it overnight.",
      "Reduces the wine’s alcohol while the cap is on": "A reclosed bottle retains its alcohol. Cooling protects freshness without changing the wine’s strength."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:settling-sediment",
    "question": "An older red with visible sediment has been lying on its side. How would you prepare it for a clear pour tomorrow?",
    "options": [
      "Move it to the other side and keep it horizontal overnight",
      "Stand it upright a few minutes before the pour",
      "Store it neck-down tonight and right it tomorrow",
      "Stand it upright today and leave it undisturbed"
    ],
    "correctAnswer": "Stand it upright today and leave it undisturbed",
    "explanation": "Standing the bottle upright gives loose sediment time to collect at the base, where it can be left behind when pouring.",
    "wrongAnswerExplanations": {
      "Move it to the other side and keep it horizontal overnight": "Turning the bottle moves the deposit, but a horizontal bottle will not collect it at the base.",
      "Stand it upright a few minutes before the pour": "Fine particles can take hours to settle after a bottle changes position.",
      "Store it neck-down tonight and right it tomorrow": "Neck-down storage puts the sediment near the pouring opening."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:neutral-tasting-background",
    "question": "Two reds look similar in a dim restaurant. How could you compare their color more reliably?",
    "options": [
      "Tilt matching glasses over white paper under the same light",
      "Hold the glasses in front of a window to compare how dark they look",
      "Hold the glasses over a dark table to emphasize their deepest tones",
      "Pour both wines to the widest point of their respective glasses"
    ],
    "correctAnswer": "Tilt matching glasses over white paper under the same light",
    "explanation": "A neutral white background and even lighting make it easier to judge hue and depth at the thin edge of each tilted glass.",
    "wrongAnswerExplanations": {
      "Hold the glasses in front of a window to compare how dark they look": "Backlighting can make the wines look different as daylight and viewing angle shift.",
      "Hold the glasses over a dark table to emphasize their deepest tones": "A dark surface hides differences in the thinner, lighter-colored part of the wine.",
      "Pour both wines to the widest point of their respective glasses": "Different glass widths create different depths of wine, which can make identical reds look more or less intense."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:wine-flight",
    "question": "A tasting room offers a four-wine flight. What does that usually include?",
    "options": [
      "Four regular glasses of the same wine for the table",
      "One full glass of your choice from four listed wines",
      "Small pours of four wines, served as a set",
      "A carafe split among four glasses for sharing"
    ],
    "correctAnswer": "Small pours of four wines, served as a set",
    "explanation": "A flight is a set of small samples presented to taste and compare.",
    "wrongAnswerExplanations": {
      "Four regular glasses of the same wine for the table": "That’s a group order by the glass. A flight provides a selection to compare.",
      "One full glass of your choice from four listed wines": "That’s a single by-the-glass order with several choices.",
      "A carafe split among four glasses for sharing": "A carafe typically holds a single wine for pouring into glasses."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:smell-and-flavor",
    "question": "With your nose pinched, a sip still tastes tart but seems to lose its peach character. Why?",
    "options": [
      "Your tongue still senses acidity, while airflow to your nose is reduced",
      "Your nose senses acidity, while your tongue stops sensing fruit sugar",
      "The wine warms in your mouth, reducing the tartness you can smell",
      "Holding your nose lowers how much saliva mixes with the wine"
    ],
    "correctAnswer": "Your tongue still senses acidity, while airflow to your nose is reduced",
    "explanation": "Tartness is a basic taste. Much of the peach character comes from aromatic compounds reaching your nose from inside your mouth.",
    "wrongAnswerExplanations": {
      "Your nose senses acidity, while your tongue stops sensing fruit sugar": "Acidity is still tasted on the tongue. The impression of peach is largely aromatic.",
      "The wine warms in your mouth, reducing the tartness you can smell": "Wine can warm in the mouth, but this example still tastes tart. The missing peach character comes from reduced airflow.",
      "Holding your nose lowers how much saliva mixes with the wine": "The key change is how aromas travel from the mouth to the nose. Basic tastes can still come through."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:dessert-sweetness",
    "question": "A dry white tasted fruity on its own, then seemed sharp beside a sweet lemon tart. What is the best adjustment?",
    "options": [
      "Choose a drier white with more acidity",
      "Choose another dry white with stronger fruit aromas",
      "Choose a fuller-bodied white with the same level of sweetness",
      "Choose a white at least as sweet as the tart"
    ],
    "correctAnswer": "Choose a white at least as sweet as the tart",
    "explanation": "Sweet food can make a dry wine seem less fruity and less sweet. A wine at least as sweet as the dessert is a reliable starting point.",
    "wrongAnswerExplanations": {
      "Choose a drier white with more acidity": "More acidity can make the contrast feel even sharper if the wine is still drier than the dessert.",
      "Choose another dry white with stronger fruit aromas": "Fruit aroma can smell sweet, but it won’t supply the sweetness the pairing needs.",
      "Choose a fuller-bodied white with the same level of sweetness": "Body changes texture. It doesn’t address the difference in sweetness between the wine and the tart."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:chili-and-alcohol",
    "question": "Two dry whites have similar acidity and fruit. One is 11% alcohol and the other is 14.5%. Which is the better starting point for a dish with lots of chili heat?",
    "options": [
      "The 14.5% white, because extra alcohol softens the burn",
      "The 11% white, because it is less likely to intensify the burn",
      "The 11% white, because the alcohol level tells you it is sweeter",
      "The 14.5% white, because more body lowers the heat in each bite"
    ],
    "correctAnswer": "The 11% white, because it is less likely to intensify the burn",
    "explanation": "Lower alcohol usually adds less warmth to a pairing. Chili can make a higher-alcohol wine feel hotter.",
    "wrongAnswerExplanations": {
      "The 14.5% white, because extra alcohol softens the burn": "More alcohol can add to the burning sensation.",
      "The 11% white, because the alcohol level tells you it is sweeter": "Both wines are dry. The difference in alcohol tells you little about how much sugar is left.",
      "The 14.5% white, because more body lowers the heat in each bite": "A fuller body can match a rich dish. With chili, additional alcohol can still make the pairing feel hotter."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:salt-and-tannin",
    "question": "A firm red tastes less bitter with salted cheese than with the same cheese without added salt. What explains the change?",
    "options": [
      "The salt breaks down the wine’s tannins",
      "The salt makes the wine taste more acidic",
      "The salt makes the bitterness less noticeable",
      "The salt weakens all flavors by the same amount"
    ],
    "correctAnswer": "The salt makes the bitterness less noticeable",
    "explanation": "Salt can make bitterness seem less intense. The next sip may feel softer even though the wine in the glass hasn’t changed.",
    "wrongAnswerExplanations": {
      "The salt breaks down the wine’s tannins": "The short pairing changes how the wine is perceived. It does not chemically remove its tannins.",
      "The salt makes the wine taste more acidic": "Salt can soften perceived sharpness as well as bitterness.",
      "The salt weakens all flavors by the same amount": "The effects of salt vary across flavors. Fruit can stand out more even as bitterness fades."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:corkage",
    "question": "A restaurant allows you to bring a bottle for dinner and lists a corkage fee. What does the fee usually cover?",
    "options": [
      "Opening and serving the bottle you brought",
      "Table service for a bottle ordered from the wine list",
      "The first round of a tasting menu’s wine pairing",
      "Setting aside the restaurant’s unopened bottles for pickup"
    ],
    "correctAnswer": "Opening and serving the bottle you brought",
    "explanation": "Corkage is the restaurant’s charge for serving a bottle you bring. The fee can apply to bottles with screw caps, too.",
    "wrongAnswerExplanations": {
      "Table service for a bottle ordered from the wine list": "That service is normally part of the price of the restaurant’s bottle.",
      "The first round of a tasting menu’s wine pairing": "A wine pairing is a planned set of wines served with the courses. Corkage applies to wine you bring.",
      "Setting aside the restaurant’s unopened bottles for pickup": "Takeout wine, where offered, is a sale. Corkage concerns a bottle the guest supplies."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:dormant-pruning-buds",
    "question": "Why does a vineyard manager count the buds left on a vine when pruning it in winter?",
    "options": [
      "To estimate how many roots grew the previous summer",
      "To calculate how many years the vine can keep producing",
      "To predict the sugar level of each berry next season",
      "To manage how many shoots and clusters can grow next season"
    ],
    "correctAnswer": "To manage how many shoots and clusters can grow next season",
    "explanation": "Many retained buds develop into shoots. Some of those shoots will carry the next crop.",
    "wrongAnswerExplanations": {
      "To estimate how many roots grew the previous summer": "Counting buds on branches gives little information about the previous year’s roots.",
      "To calculate how many years the vine can keep producing": "A bud count helps set up the next season. It does not predict the vine’s production life.",
      "To predict the sugar level of each berry next season": "Berry sugar depends on growing conditions, fruit development, and harvest date."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:cover-crop-erosion",
    "question": "A vineyard on a slope plants grass between rows. What benefit is most likely during a heavy rain?",
    "options": [
      "The grass keeps the grape leaves from staying wet",
      "The grass helps keep topsoil from washing downhill",
      "The grass channels water rapidly down the rows",
      "The grass makes the grapevine roots absorb more water immediately"
    ],
    "correctAnswer": "The grass helps keep topsoil from washing downhill",
    "explanation": "Ground cover slows runoff, and its roots hold soil in place. That matters where rain can wash soil downhill.",
    "wrongAnswerExplanations": {
      "The grass keeps the grape leaves from staying wet": "Leaf wetness depends mainly on rain, humidity, and airflow around the canopy.",
      "The grass channels water rapidly down the rows": "Vegetative cover slows surface flow, making it less likely to carry soil away.",
      "The grass makes the grapevine roots absorb more water immediately": "Vines take up water over time. The grass primarily changes how rain reaches and moves across the soil."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:selective-hand-harvest",
    "question": "Ripe and underripe bunches are mixed on the same vines. What advantage does harvesting by hand offer in this situation?",
    "options": [
      "It makes underripe berries ripen more evenly after picking",
      "It makes the same day’s harvest finish sooner",
      "It lets the crew leave underripe bunches on the vine",
      "It sorts individual berries as each bunch is picked"
    ],
    "correctAnswer": "It lets the crew leave underripe bunches on the vine",
    "explanation": "A crew can pick bunches individually and return for the ones that need more time.",
    "wrongAnswerExplanations": {
      "It makes underripe berries ripen more evenly after picking": "Grapes do not keep ripening after they are picked.",
      "It makes the same day’s harvest finish sooner": "Machine harvesting is usually faster. Hand picking is useful when a crew needs to be selective.",
      "It sorts individual berries as each bunch is picked": "Picking selects whole bunches in this situation. Sorting berries within a picked bunch is a separate step."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:targeted-vineyard-watering",
    "question": "Why might a grower use drip lines instead of overhead sprinklers when water is limited?",
    "options": [
      "To put water in a smaller area around each vine",
      "To water the cover crop between rows and the vines equally",
      "To cool the leaves directly during the hottest part of the day",
      "To draw irrigation water from deeper underground"
    ],
    "correctAnswer": "To put water in a smaller area around each vine",
    "explanation": "Drip lines deliver small amounts of water near the vines’ roots. They wet less of the vineyard floor and avoid spraying the whole canopy.",
    "wrongAnswerExplanations": {
      "To water the cover crop between rows and the vines equally": "The area between rows usually gets less water from drip lines along the vines.",
      "To cool the leaves directly during the hottest part of the day": "Overhead sprinklers wet the leaves. Drip lines apply water near the ground.",
      "To draw irrigation water from deeper underground": "Both systems can use the same source. They differ in how water is applied."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:screwcap-cellaring",
    "question": "A shop stocks two reds under screw caps. What other information would best help you choose one to cellar?",
    "options": [
      "How much wine the producer bottled that year",
      "How long the wine has been stocked by that shop",
      "How much the bottle weighs compared with the other",
      "How earlier vintages of the same wine developed"
    ],
    "correctAnswer": "How earlier vintages of the same wine developed",
    "explanation": "A wine’s structure and a producer’s record of how that wine ages are stronger guides than closure type alone.",
    "wrongAnswerExplanations": {
      "How much wine the producer bottled that year": "Production volume does not establish whether the wine gains complexity with age.",
      "How long the wine has been stocked by that shop": "Time on a shop shelf does not establish the wine’s aging potential.",
      "How much the bottle weighs compared with the other": "Bottle weight is a packaging decision. It gives little evidence about how the wine will develop."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:used-oak-flavor",
    "question": "The same wine spends six months in two oak barrels of the same size, one new and one used for several vintages. Which is the most likely difference?",
    "options": [
      "The older barrel gives the wine more vanilla and toast",
      "The new barrel gives the wine more vanilla and toast",
      "Both barrels give equal oak flavor because they are the same size",
      "Both wines taste the same at six months and differ only after bottling"
    ],
    "correctAnswer": "The new barrel gives the wine more vanilla and toast",
    "explanation": "Fresh oak generally contributes more oak-derived aroma and flavor. Repeated use removes many of those compounds.",
    "wrongAnswerExplanations": {
      "The older barrel gives the wine more vanilla and toast": "A barrel typically gives up less of its oak flavor with each use.",
      "Both barrels give equal oak flavor because they are the same size": "Size affects how much wine touches wood. The age of the wood also matters.",
      "Both wines taste the same at six months and differ only after bottling": "Oak flavors can be extracted during the time in the barrel, before bottling."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:pale-rose-timing",
    "question": "A winemaker using dark-skinned grapes wants a paler rosé. Which change would usually help most?",
    "options": [
      "Ferment the separated juice at a cooler temperature",
      "Age the finished wine longer in a steel tank",
      "Separate the juice from the skins sooner",
      "Filter the finished wine through a finer filter"
    ],
    "correctAnswer": "Separate the juice from the skins sooner",
    "explanation": "The juice picks up most of its pigment from the skins. Shorter contact produces a paler wine, all else being equal.",
    "wrongAnswerExplanations": {
      "Ferment the separated juice at a cooler temperature": "A cooler fermentation changes its pace and can preserve aromas. It does not undo pigment extraction that has already happened.",
      "Age the finished wine longer in a steel tank": "Tank aging can change the hue somewhat. It is less direct than limiting extraction at the start.",
      "Filter the finished wine through a finer filter": "A normal wine filter removes suspended material. It is not the primary way to control the initial color."
    },
    "category": "grapes-and-wine-styles"
  },
  {
    "conceptId": "practical:tinted-bottle-light",
    "question": "Why might a winery choose amber glass instead of clear glass for a fresh white wine?",
    "options": [
      "To slow aroma damage caused by light",
      "To slow spoilage due to oxygen at the closure",
      "To slow the formation of crystals when chilled",
      "To slow warming once a bottle is taken from the fridge"
    ],
    "correctAnswer": "To slow aroma damage caused by light",
    "explanation": "Amber glass can protect the wine against light-driven reactions that cause off-aromas. White and sparkling wines are especially susceptible.",
    "wrongAnswerExplanations": {
      "To slow spoilage due to oxygen at the closure": "Oxygen at the neck depends on the closure and the headspace, rather than the bottle’s tint.",
      "To slow the formation of crystals when chilled": "Crystals reflect wine chemistry and temperature. They can form in bottles of any color.",
      "To slow warming once a bottle is taken from the fridge": "Glass tint is used for light protection. It does not make a refrigerated bottle stay meaningfully colder."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:restaurant-bottle-sample",
    "question": "A server offers a small first pour from the bottle you ordered. What are you primarily checking at that point?",
    "options": [
      "Whether the wine will improve once the food arrives",
      "Whether the wine matches the critic’s description exactly",
      "Whether the table likes this wine better than the other bottles on the list",
      "Whether the wine is sound before the table is served"
    ],
    "correctAnswer": "Whether the wine is sound before the table is served",
    "explanation": "The first taste lets you check that the wine is in sound condition. The label identifies the producer, wine, and vintage.",
    "wrongAnswerExplanations": {
      "Whether the wine will improve once the food arrives": "Pairing is a separate decision. The first sip checks the wine as served.",
      "Whether the wine matches the critic’s description exactly": "Tasting notes can vary. The service check is about the condition of this bottle.",
      "Whether the table likes this wine better than the other bottles on the list": "A first pour from an ordered bottle is different from a sample offered before choosing."
    },
    "category": "tasting-and-service"
  },
  {
    "conceptId": "practical:vacuum-alcohol-removal",
    "question": "A winery uses a vacuum to remove alcohol from a finished wine. Why use reduced pressure?",
    "options": [
      "It keeps alcohol in the liquid while removing the water first",
      "It allows alcohol to evaporate at a lower temperature",
      "It removes more alcohol by forcing liquid through a filter",
      "It uses pressure to make alcohol settle to the bottom"
    ],
    "correctAnswer": "It allows alcohol to evaporate at a lower temperature",
    "explanation": "Liquids evaporate at lower temperatures under reduced pressure. This lets the winery remove alcohol with less heat.",
    "wrongAnswerExplanations": {
      "It keeps alcohol in the liquid while removing the water first": "The winery is trying to remove alcohol. The process is set up to collect an alcohol-rich vapor.",
      "It removes more alcohol by forcing liquid through a filter": "Membrane filtration is another way to reduce alcohol. Vacuum evaporation relies on lower pressure to make vapor.",
      "It uses pressure to make alcohol settle to the bottom": "Alcohol is mixed throughout the wine. Reduced pressure helps separate it by evaporation."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:egg-whites-in-wine",
    "question": "A winemaker adds a little egg white to a red wine before bottling. What result is the winemaker aiming for?",
    "options": [
      "Adding extra body to the finished wine",
      "Reducing the acidity of the finished wine",
      "Softening the wine’s drying grip",
      "Giving the wine more color stability"
    ],
    "correctAnswer": "Softening the wine’s drying grip",
    "explanation": "Egg-white proteins bind with some tannins and help them settle. Removing those tannins can soften astringency.",
    "wrongAnswerExplanations": {
      "Adding extra body to the finished wine": "Egg-white proteins used this way are intended to settle out.",
      "Reducing the acidity of the finished wine": "Egg-white fining targets tannins, rather than materially lowering acidity.",
      "Giving the wine more color stability": "Egg-white fining is used to soften astringency. Stabilizing the wine’s color is a separate concern."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:bottle-lot-code",
    "question": "A customer reports a problem with one bottle. What can the small lot code printed near the base help the winery identify?",
    "options": [
      "The group of bottles made or packed in the same batch",
      "The store where that individual bottle was purchased",
      "The year the grapes were picked, regardless of bottling date",
      "The vineyard block where every grape in the bottle grew"
    ],
    "correctAnswer": "The group of bottles made or packed in the same batch",
    "explanation": "A lot code links the bottle to production records for a specific batch, so the winery can narrow down which other bottles to check.",
    "wrongAnswerExplanations": {
      "The store where that individual bottle was purchased": "A lot code usually covers many bottles that can be sold by different stores.",
      "The year the grapes were picked, regardless of bottling date": "The harvest year is the vintage. One vintage can be split across many lots.",
      "The vineyard block where every grape in the bottle grew": "The lot may include fruit from several places. The code identifies a batch the winery can trace in its records."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:cool-morning-harvest",
    "question": "A winery can pick the same ripe block at night or during the day. Why might the cellar team request the night pick?",
    "options": [
      "The bunches reach the winery with less surface moisture",
      "The grape skins release less pigment during pressing",
      "The juice arrives with much lower sugar levels",
      "The fruit reaches the winery at a lower temperature"
    ],
    "correctAnswer": "The fruit reaches the winery at a lower temperature",
    "explanation": "Cooler fruit retains less field heat. That can help protect freshness before processing and reduce the need for refrigeration.",
    "wrongAnswerExplanations": {
      "The bunches reach the winery with less surface moisture": "Dew can dampen fruit before sunrise. Picking at night does not guarantee drier bunches.",
      "The grape skins release less pigment during pressing": "Color extraction depends on contact with skins and the way the fruit is pressed.",
      "The juice arrives with much lower sugar levels": "Grape sugar builds over ripening. Picking the same block a few hours earlier does not reliably give much less sugar."
    },
    "category": "wine-language-and-production"
  },
  {
    "conceptId": "practical:washington-rain-shadow",
    "question": "Many wine vineyards in eastern Washington are much drier than the Seattle area. What best explains the difference?",
    "options": [
      "The Columbia River carries most of the Pacific moisture out of the region",
      "The Cascade Mountains intercept moist air from the Pacific",
      "A lower elevation east of the mountains keeps clouds from forming",
      "Summer winds from inland provide Seattle with most of its rainfall"
    ],
    "correctAnswer": "The Cascade Mountains intercept moist air from the Pacific",
    "explanation": "Moist Pacific air rises over the mountains and drops much of its rain on the west side. The east side lies in the resulting rain shadow.",
    "wrongAnswerExplanations": {
      "The Columbia River carries most of the Pacific moisture out of the region": "The river carries water, but it does not determine how much Pacific moisture falls from the air.",
      "A lower elevation east of the mountains keeps clouds from forming": "The key difference comes from where moist air rises and rains as it crosses the mountain ranges.",
      "Summer winds from inland provide Seattle with most of its rainfall": "Seattle’s moisture mainly arrives from the Pacific side. The inland vineyards sit beyond the mountains."
    },
    "category": "world-wine-regions"
  },
  {
    "conceptId": "practical:opposite-harvest-seasons",
    "question": "Two wineries usually harvest their reds in early fall, one in California and one in southern Australia. Which pair of months fits best?",
    "options": [
      "March in California and September in Australia",
      "September in both California and Australia",
      "September in California and March in Australia",
      "March in both California and Australia"
    ],
    "correctAnswer": "September in California and March in Australia",
    "explanation": "September is a typical California harvest month. March is also a typical harvest month in southern Australia, where the seasons are reversed.",
    "wrongAnswerExplanations": {
      "March in California and September in Australia": "That puts each harvest in the spring of its location.",
      "September in both California and Australia": "September can work for California, but it is spring in Australia.",
      "March in both California and Australia": "March fits southern Australia, but it is spring in California."
    },
    "category": "world-wine-regions"
  }
];

export const WINE_QUIZ_QUESTIONS = [
  ...BASE_WINE_QUESTIONS,
  ...ADDITIONAL_WINE_QUESTIONS,
  ...PRACTICAL_WINE_QUESTIONS
];

