"""Generates app/data/nutrition.json and app/data/food_metadata.json.

This table is the editable source of truth for the bundled fallback database.
All nutrition values are APPROXIMATE typical values per 100 g of prepared food,
compiled from commonly published USDA / IFCT style references and rounded. They
are NOT laboratory-verified, and real dishes vary a lot by recipe and portion.

Run (from backend/):  python scripts/build_food_data.py
"""
import json
from pathlib import Path

OUT = Path(__file__).resolve().parent.parent / "app" / "data"
LABELS = Path(__file__).resolve().parent.parent.parent / "model" / "food_labels.json"

# key|kcal|protein|carbs|fat|sat_fat|fiber|sugar|sodium_mg|cholesterol_mg|serving_g|serving_label
NUTRITION = """
apple_pie|237|1.9|34|11|4.7|1.6|16|266|0|125|1 slice
baby_back_ribs|290|21|5|20|7|0|4|420|90|200|4 ribs
baklava|428|6.5|45|26|5|2.5|28|200|0|60|2 pieces
beef_carpaccio|150|20|1|7|3|0|0.5|70|55|100|1 plate
beef_tartare|190|19|2|11|4.5|0|0.5|120|75|120|1 portion
beet_salad|70|2|10|3|0.5|2.5|7|150|0|150|1 bowl
beignets|390|6|45|21|5|1.5|15|380|35|90|3 pieces
bibimbap|130|6|19|3.5|0.8|2|2.5|350|35|400|1 bowl
bread_pudding|220|6|30|9|4.5|1|18|230|70|180|1 portion
breakfast_burrito|220|10|22|10|4|2|2|520|120|250|1 burrito
bruschetta|190|5|24|8|1.2|2|3|380|0|100|2 pieces
caesar_salad|150|6|7|11|2.5|1.5|1.5|400|15|200|1 bowl
cannoli|340|6|38|18|9|1|22|130|35|90|1 piece
caprese_salad|170|10|3|13|6.5|0.8|2|300|30|150|1 plate
carrot_cake|415|4.5|52|22|4|1.5|38|330|40|110|1 slice
ceviche|90|14|5|1.5|0.3|1|2|400|50|150|1 bowl
cheesecake|321|5.5|26|23|10|0.4|22|438|90|125|1 slice
cheese_plate|380|22|3|31|19|0|1|650|95|80|1 plate
chicken_curry|150|13|6|8|2.5|1.5|3|380|55|250|1 bowl
chicken_quesadilla|270|15|24|12|5.5|1.5|1.5|600|50|200|1 quesadilla
chicken_wings|290|27|0.5|20|5.5|0|0|400|130|150|5 wings
chocolate_cake|370|5|50|17|5|2.5|36|370|50|100|1 slice
chocolate_mousse|225|4.5|24|13|8|1.5|20|60|90|120|1 cup
churros|420|5|47|22|8|1.5|12|300|20|70|3 churros
clam_chowder|85|4|9|3.5|1.5|0.5|1.5|360|10|250|1 bowl
club_sandwich|220|14|20|10|3|1.5|3|600|40|250|1 sandwich
crab_cakes|190|14|8|11|2|0.5|1|500|95|120|2 cakes
creme_brulee|270|3.5|22|19|11|0|20|45|215|120|1 ramekin
croque_madame|280|15|22|15|7|1|3|720|190|250|1 sandwich
cup_cakes|390|4|58|16|5|1|40|300|45|60|1 cupcake
deviled_eggs|190|9|2|16|4|0|1|300|330|60|2 halves
donuts|420|5|48|23|9|1.5|22|330|15|70|1 donut
dumplings|190|8|24|6|1.8|1.5|2|450|25|150|6 pieces
edamame|122|11|9|5|0.6|5|2|6|0|150|1 cup
eggs_benedict|240|12|14|15|6|0.8|1.5|600|260|220|1 plate
escargots|170|14|2|12|7|0|0|300|80|100|6 pieces
falafel|333|13|32|18|2.4|5|3|294|0|100|4 pieces
filet_mignon|220|26|0|12|5|0|0|60|80|170|1 steak
fish_and_chips|240|11|23|12|2.5|2|0.5|400|35|300|1 plate
foie_gras|460|11|5|44|15|0|3|400|150|50|1 slice
french_fries|312|3.4|41|15|2.3|3.8|0.3|210|0|120|1 medium serving
french_onion_soup|70|3|7|3|1.5|0.8|2.5|450|7|300|1 bowl
french_toast|230|7.5|25|11|3.5|0.8|9|400|115|130|2 slices
fried_calamari|175|15|8|9|2|0.3|0|270|260|150|1 plate
fried_rice|170|5|25|5.5|1|1|1|430|25|250|1 plate
frozen_yogurt|160|3.5|30|3|2|0|25|60|10|100|1 scoop
garlic_bread|350|8|45|15|5|2.5|3|600|10|60|2 slices
gnocchi|130|3|28|0.6|0.2|1.5|1|250|15|200|1 plate
greek_salad|100|3|6|8|3|1.5|3|280|10|200|1 bowl
grilled_cheese_sandwich|350|15|28|19|9|1.5|4|700|45|130|1 sandwich
grilled_salmon|206|22|0|12|2.5|0|0|60|60|150|1 fillet
guacamole|155|2|9|14|2|6.5|0.7|260|0|100|1/2 cup
gyoza|210|9|24|8.5|2.5|1.5|2|500|25|120|5 pieces
hamburger|250|13|25|11|4|1.2|5|430|40|200|1 burger
hot_and_sour_soup|40|3|4|1.5|0.4|0.5|1|480|15|250|1 bowl
hot_dog|290|10|24|17|6|1|4|700|40|150|1 hot dog
huevos_rancheros|150|7|14|7.5|2.2|3|2|350|115|300|1 plate
hummus|190|7|14|12|1.7|6|0.3|380|0|60|1/4 cup
ice_cream|207|3.5|24|11|6.8|0.7|21|80|44|100|2 scoops
lasagna|135|8|13|5.5|2.8|1.2|3|380|25|300|1 piece
lobster_bisque|110|5|7|7|4|0.3|2|450|35|250|1 bowl
lobster_roll_sandwich|230|14|22|10|2.5|1|3|500|50|200|1 roll
macaroni_and_cheese|180|8|20|8|4|0.9|3|450|22|250|1 bowl
macarons|420|7|58|17|4|2|52|50|60|40|3 macarons
miso_soup|35|2.5|4|1|0.2|0.6|1|420|0|240|1 bowl
mussels|172|24|7|4.5|0.8|0|0|370|56|150|1 portion
nachos|300|8|30|17|5|3|2|500|15|150|1 plate
omelette|154|10.6|0.6|11.7|3.6|0|0.5|155|410|120|1 omelette
onion_rings|410|4.5|41|25|5|2|4|450|0|100|6 rings
oysters|68|7|4|2.5|0.6|0|0|90|50|100|6 oysters
pad_thai|170|8|22|6|1.2|1.5|5|500|50|300|1 plate
paella|150|9|18|4.5|1|1|1|400|50|300|1 plate
pancakes|227|6.4|28|10|2.2|1|5|430|60|150|3 pancakes
panna_cotta|200|3|20|12|7.5|0|19|40|45|120|1 portion
peking_duck|337|19|0|28|9.7|0|0|70|84|150|1 portion
pho|55|4|7|1.2|0.4|0.4|1|260|8|500|1 bowl
pizza|266|11|33|10|4.5|2.3|3.6|598|17|107|1 slice
pork_chop|230|27|0|13|4.5|0|0|70|85|150|1 chop
poutine|220|6|23|12|5|2|1|450|15|300|1 portion
prime_rib|300|23|0|23|10|0|0|70|90|200|1 cut
pulled_pork_sandwich|240|16|24|9|3|1.2|9|600|40|200|1 sandwich
ramen|100|5|13|3.5|1.2|1|1|400|15|500|1 bowl
ravioli|175|8|25|5|2.2|2|3|380|45|200|1 plate
red_velvet_cake|360|4|50|16|4|0.8|34|330|45|110|1 slice
risotto|150|3.5|24|4.5|2|0.6|0.5|350|10|250|1 plate
samosa|262|4.5|28|15|3.5|2.5|2|420|0|80|1 samosa
sashimi|130|22|0|4|0.9|0|0|50|45|100|5 slices
scallops|110|21|3|1|0.2|0|0|350|40|100|4 scallops
seaweed_salad|100|2|15|3|0.5|3|10|500|0|100|1 small bowl
shrimp_and_grits|150|10|15|6|2.5|1|0.5|450|90|300|1 bowl
spaghetti_bolognese|130|7|16|4.5|1.8|1.5|3|320|20|300|1 plate
spaghetti_carbonara|190|8|22|8|3.2|1|1|350|45|300|1 plate
spring_rolls|200|5|22|10|1.8|1.5|2.5|400|5|100|2 rolls
steak|250|26|0|16|6.5|0|0|60|80|200|1 steak
strawberry_shortcake|250|3|34|11|6|1|22|200|35|150|1 portion
sushi|145|5.5|28|1.5|0.3|0.8|4|350|10|150|6 pieces
tacos|220|10|20|11|4|2.5|2|420|30|150|2 tacos
takoyaki|180|7|22|7|1.5|1|3|400|45|120|6 balls
tiramisu|240|4|26|14|8|0.5|18|60|105|120|1 portion
tuna_tartare|140|21|2|5|1|0.5|1|250|40|120|1 portion
waffles|291|7.9|33|14|2.7|1.8|8|500|60|75|1 waffle
""".strip().splitlines()

# Reference-only dishes: no image class in the model, but they have nutrition data
# and are used by the recommender (e.g. Samosa -> Pakora, Kachori).
EXTRA_NUTRITION = """
dosa|168|3.9|29|3.7|0.8|1.2|0.5|230|0|100|1 dosa
masala_dosa|175|4|26|6.5|1.2|1.8|1|320|0|200|1 masala dosa
rava_dosa|190|4|29|6.5|1.2|1.2|1|350|0|100|1 dosa
uttapam|175|5|27|5|1|2|1.5|300|0|150|1 uttapam
idli|130|4|26|0.5|0.1|1.2|0.5|240|0|100|2 idlis
appam|155|2.5|30|2.5|1.8|1|3|120|0|70|1 appam
medu_vada|270|9|22|16|2.5|3.5|1|500|0|80|2 vadas
chicken_biryani|165|9|20|5.5|1.5|1|1|400|30|300|1 plate
veg_pulao|140|3|23|4|0.8|1.5|1.5|320|0|200|1 plate
paneer_butter_masala|240|9|8|19|10|1.2|5|450|45|200|1 bowl
palak_paneer|165|8|5|12|6|2|1.5|380|25|200|1 bowl
paneer_tikka|230|14|6|16|8|1|2|450|45|120|5 pieces
butter_chicken|150|12|5|9|4|1|3|400|60|250|1 bowl
tandoori_chicken|175|25|3|7|1.8|0.3|1|450|100|150|2 pieces
dal_tadka|105|5.5|14|3.5|0.7|3.5|1.5|300|0|200|1 bowl
chole|165|7|22|5.5|0.8|6|3|400|0|200|1 bowl
rajma|130|6|19|3|0.5|5|2|350|0|200|1 bowl
pav_bhaji|150|3.8|21|5.5|2.5|3|4|500|10|250|1 plate
pani_puri|190|3|30|6.5|1|2|3|300|0|100|6 pieces
aloo_tikki|190|3|24|9|1.5|2.5|1|400|0|100|2 tikkis
pakora|290|7|26|17|2.5|3.5|1.5|500|0|80|5 pieces
kachori|380|7|42|21|5|3|2|450|0|70|1 kachori
dhokla|160|6|25|3.5|0.6|2|6|500|0|100|3 pieces
vada_pav|230|5|32|9|2|2|3|520|0|120|1 vada pav
gulab_jamun|300|5|48|11|5|0.3|38|70|15|80|2 pieces
jalebi|380|2.5|66|12|2.5|0.5|48|40|0|60|3 pieces
besan_ladoo|460|9|48|26|12|3|32|30|25|40|1 ladoo
rasgulla|190|5|35|3|1.9|0|30|50|12|100|2 pieces
kheer|135|3.5|21|4.2|2.5|0.2|15|50|15|150|1 bowl
kulfi|190|5|22|9|5.5|0.2|20|70|25|100|1 stick
roti|300|9.5|51|5.5|1|4.5|1|200|0|40|1 roti
naan|290|9|50|6|1.5|2|4|480|10|90|1 naan
paratha|320|7.5|45|12|3|3|1|420|5|80|1 paratha
poha|130|2.7|24|2.5|0.5|1.5|1.5|300|0|200|1 plate
upma|130|3|20|4.2|0.8|1.5|1.5|350|0|200|1 plate
""".strip().splitlines()

# key|Display name|cuisine|category|role|ingredients|description|related
META = """
apple_pie|Apple Pie|American|baked_dessert|dessert|apple,pastry,cinnamon,butter|A double-crust pastry filled with spiced, sweetened apples.|cheesecake,carrot_cake,bread_pudding,strawberry_shortcake
baby_back_ribs|Baby Back Ribs|American|grilled_meat|main|pork,barbecue sauce,spices|Slow-cooked pork ribs from the loin, usually glazed with barbecue sauce.|pulled_pork_sandwich,pork_chop,prime_rib,steak
baklava|Baklava|Middle Eastern|baked_dessert|dessert|phyllo,nuts,honey syrup,butter|Layered phyllo pastry with chopped nuts, soaked in honey or sugar syrup.|jalebi,gulab_jamun,cannoli,churros
beef_carpaccio|Beef Carpaccio|Italian|raw_meat|starter|raw beef,olive oil,parmesan,arugula|Paper-thin slices of raw beef dressed with oil, lemon and cheese.|beef_tartare,tuna_tartare,sashimi
beef_tartare|Beef Tartare|French|raw_meat|starter|raw beef,egg yolk,capers,shallot|Finely chopped raw beef seasoned with capers, shallot and egg yolk.|beef_carpaccio,tuna_tartare,steak
beet_salad|Beet Salad|Mediterranean|salad|salad|beetroot,goat cheese,walnuts,greens|Roasted or boiled beetroot, typically paired with cheese, nuts and greens.|greek_salad,caprese_salad,caesar_salad,seaweed_salad
beignets|Beignets|French|fried_dough|dessert|dough,powdered sugar,oil|Square fried dough pastries dusted generously with powdered sugar.|donuts,churros,jalebi,pancakes
bibimbap|Bibimbap|Korean|rice_dish|main|rice,vegetables,egg,gochujang|Korean rice bowl topped with seasoned vegetables, egg and chili paste.|fried_rice,paella,chicken_biryani,sushi
bread_pudding|Bread Pudding|British|custard_dessert|dessert|bread,milk,eggs,sugar|Baked dessert of bread soaked in sweet custard.|creme_brulee,apple_pie,french_toast,kheer
breakfast_burrito|Breakfast Burrito|Mexican|mexican|breakfast|tortilla,eggs,cheese,potato|A flour tortilla rolled around scrambled eggs, cheese and fillings.|huevos_rancheros,tacos,chicken_quesadilla,omelette
bruschetta|Bruschetta|Italian|appetizer|starter|bread,tomato,basil,olive oil|Grilled bread topped with fresh tomato, garlic and basil.|garlic_bread,caprese_salad,hummus,guacamole
caesar_salad|Caesar Salad|American|salad|salad|romaine,croutons,parmesan,dressing|Romaine lettuce with croutons, parmesan and a creamy anchovy dressing.|greek_salad,caprese_salad,beet_salad,club_sandwich
cannoli|Cannoli|Italian|baked_dessert|dessert|pastry shell,ricotta,sugar|Crisp fried pastry tubes filled with sweet ricotta cream.|tiramisu,churros,baklava,cheesecake
caprese_salad|Caprese Salad|Italian|salad|salad|mozzarella,tomato,basil,olive oil|Sliced tomato and fresh mozzarella with basil and olive oil.|greek_salad,bruschetta,beet_salad,caesar_salad
carrot_cake|Carrot Cake|American|baked_dessert|dessert|carrot,flour,walnuts,cream cheese|Spiced cake made with grated carrot, often finished with cream cheese frosting.|red_velvet_cake,chocolate_cake,cheesecake,cup_cakes
ceviche|Ceviche|Peruvian|raw_seafood|starter|raw fish,lime,onion,chili|Raw fish cured in citrus juice with onion, chili and herbs.|tuna_tartare,sashimi,oysters,scallops
cheesecake|Cheesecake|American|baked_dessert|dessert|cream cheese,biscuit base,eggs,sugar|A rich, creamy dessert on a crumb base.|tiramisu,creme_brulee,carrot_cake,panna_cotta
cheese_plate|Cheese Plate|French|appetizer|starter|assorted cheese,fruit,nuts,crackers|An assortment of cheeses served with fruit, nuts and crackers.|foie_gras,bruschetta,hummus,caprese_salad
chicken_curry|Chicken Curry|Indian|curry|main|chicken,onion,tomato,spices|Chicken simmered in a spiced onion-tomato gravy.|butter_chicken,chicken_biryani,tandoori_chicken,dal_tadka,paneer_butter_masala
chicken_quesadilla|Chicken Quesadilla|Mexican|mexican|main|tortilla,chicken,cheese|A folded, griddled tortilla filled with chicken and melted cheese.|tacos,nachos,breakfast_burrito,grilled_cheese_sandwich
chicken_wings|Chicken Wings|American|fried_snack|starter|chicken wings,hot sauce,butter|Chicken wings fried or baked and tossed in sauce.|tandoori_chicken,onion_rings,french_fries,nachos
chocolate_cake|Chocolate Cake|American|baked_dessert|dessert|flour,cocoa,sugar,eggs|Layered or single sponge cake made with cocoa and chocolate.|red_velvet_cake,cup_cakes,chocolate_mousse,carrot_cake
chocolate_mousse|Chocolate Mousse|French|custard_dessert|dessert|chocolate,cream,eggs|Airy chilled dessert of whipped chocolate, cream and eggs.|chocolate_cake,panna_cotta,creme_brulee,tiramisu
churros|Churros|Spanish|fried_dough|dessert|dough,sugar,cinnamon,oil|Fried dough sticks rolled in cinnamon sugar.|donuts,beignets,jalebi,waffles
clam_chowder|Clam Chowder|American|soup|soup|clams,potato,cream,bacon|Thick, creamy soup of clams and potatoes.|lobster_bisque,french_onion_soup,hot_and_sour_soup,miso_soup
club_sandwich|Club Sandwich|American|sandwich|main|toast,turkey,bacon,lettuce|A triple-layer toasted sandwich with poultry, bacon and salad.|grilled_cheese_sandwich,lobster_roll_sandwich,hamburger,croque_madame
crab_cakes|Crab Cakes|American|cooked_seafood|starter|crab meat,breadcrumbs,egg|Pan-fried patties of crab meat bound with breadcrumbs.|fried_calamari,mussels,scallops,fish_and_chips
creme_brulee|Crème Brûlée|French|custard_dessert|dessert|cream,egg yolk,sugar|Rich vanilla custard topped with a brittle caramelized sugar crust.|panna_cotta,chocolate_mousse,tiramisu,bread_pudding
croque_madame|Croque Madame|French|sandwich|main|ham,cheese,bechamel,fried egg|A grilled ham-and-cheese sandwich topped with a fried egg.|grilled_cheese_sandwich,club_sandwich,eggs_benedict,french_toast
cup_cakes|Cupcakes|American|baked_dessert|dessert|flour,butter,sugar,frosting|Individual-sized cakes topped with frosting.|chocolate_cake,red_velvet_cake,macarons,carrot_cake
deviled_eggs|Deviled Eggs|American|egg_dish|starter|boiled egg,mayonnaise,mustard|Halved boiled eggs with a seasoned, creamy yolk filling.|omelette,eggs_benedict,caprese_salad
donuts|Donuts|American|fried_dough|dessert|dough,sugar glaze,oil|Ring-shaped fried dough, typically glazed or frosted.|beignets,churros,cup_cakes,jalebi
dumplings|Dumplings|Chinese|dumpling|starter|dough wrapper,pork,cabbage,ginger|Filled dough parcels, steamed, boiled or pan-fried.|gyoza,ravioli,takoyaki,spring_rolls
edamame|Edamame|Japanese|appetizer|starter|young soybeans,salt|Young soybeans in the pod, boiled or steamed and lightly salted.|hummus,seaweed_salad,miso_soup,falafel
eggs_benedict|Eggs Benedict|American|egg_dish|breakfast|poached egg,English muffin,ham,hollandaise|Poached eggs on a muffin with ham and hollandaise sauce.|croque_madame,omelette,huevos_rancheros,french_toast
escargots|Escargots|French|appetizer|starter|snails,garlic,parsley,butter|Snails baked in garlic and herb butter.|mussels,oysters,foie_gras,scallops
falafel|Falafel|Middle Eastern|fried_snack|snack|chickpeas,herbs,spices|Deep-fried balls of ground chickpeas and herbs.|hummus,samosa,medu_vada,pakora,aloo_tikki
filet_mignon|Filet Mignon|French|grilled_meat|main|beef tenderloin,butter|A tender, lean cut of beef from the tenderloin.|steak,prime_rib,pork_chop,beef_carpaccio
fish_and_chips|Fish and Chips|British|cooked_seafood|main|battered fish,potato,oil|Battered, fried fish served with thick-cut fried potatoes.|fried_calamari,french_fries,crab_cakes,onion_rings
foie_gras|Foie Gras|French|appetizer|starter|duck or goose liver|A rich delicacy made from the fattened liver of duck or goose.|cheese_plate,escargots,beef_tartare
french_fries|French Fries|American|fried_snack|side|potato,oil,salt|Strips of potato deep-fried until crisp.|onion_rings,poutine,nachos,samosa
french_onion_soup|French Onion Soup|French|soup|soup|onion,beef broth,bread,gruyere|Caramelized onion soup finished with toasted bread and melted cheese.|clam_chowder,lobster_bisque,hot_and_sour_soup,miso_soup
french_toast|French Toast|French|breakfast_griddle|breakfast|bread,egg,milk,cinnamon|Bread soaked in egg and milk, then pan-fried.|pancakes,waffles,bread_pudding,croque_madame
fried_calamari|Fried Calamari|Italian|cooked_seafood|starter|squid,flour,oil|Squid rings coated and deep-fried until crisp.|crab_cakes,onion_rings,fish_and_chips,mussels
fried_rice|Fried Rice|Chinese|rice_dish|main|rice,egg,vegetables,soy sauce|Stir-fried rice with egg, vegetables and soy sauce.|bibimbap,paella,chicken_biryani,veg_pulao,pad_thai
frozen_yogurt|Frozen Yogurt|American|frozen_dessert|dessert|yogurt,sugar,milk|A tangy frozen dessert made from yogurt.|ice_cream,kulfi,panna_cotta
garlic_bread|Garlic Bread|Italian|appetizer|side|bread,garlic,butter,parsley|Bread toasted with garlic butter.|bruschetta,naan,paratha,pizza
gnocchi|Gnocchi|Italian|pasta|main|potato,flour,egg|Soft Italian dumplings made from potato and flour.|ravioli,risotto,lasagna,spaghetti_carbonara
greek_salad|Greek Salad|Greek|salad|salad|tomato,cucumber,feta,olives|Tomato, cucumber, onion, olives and feta with olive oil.|caprese_salad,beet_salad,caesar_salad,seaweed_salad
grilled_cheese_sandwich|Grilled Cheese Sandwich|American|sandwich|main|bread,cheese,butter|Cheese melted between slices of buttered, griddled bread.|croque_madame,club_sandwich,chicken_quesadilla,hamburger
grilled_salmon|Grilled Salmon|International|cooked_seafood|main|salmon,olive oil,lemon|A grilled salmon fillet, naturally rich in protein.|sashimi,scallops,mussels,steak
guacamole|Guacamole|Mexican|appetizer|starter|avocado,lime,onion,coriander|Mashed avocado with lime, onion, chili and coriander.|hummus,nachos,bruschetta,edamame
gyoza|Gyoza|Japanese|dumpling|starter|dough wrapper,pork,cabbage,garlic|Japanese pan-fried dumplings with a crisp base.|dumplings,takoyaki,spring_rolls,ravioli
hamburger|Hamburger|American|sandwich|main|bun,beef patty,lettuce,tomato|A ground beef patty served in a bun.|hot_dog,club_sandwich,pulled_pork_sandwich,grilled_cheese_sandwich
hot_and_sour_soup|Hot and Sour Soup|Chinese|soup|soup|tofu,mushrooms,vinegar,pepper|A peppery, tangy Chinese soup with tofu and mushrooms.|miso_soup,pho,french_onion_soup,ramen
hot_dog|Hot Dog|American|sandwich|main|sausage,bun,mustard|A grilled or steamed sausage served in a soft bun.|hamburger,pulled_pork_sandwich,club_sandwich,nachos
huevos_rancheros|Huevos Rancheros|Mexican|egg_dish|breakfast|fried eggs,tortilla,salsa,beans|Fried eggs on tortillas with tomato-chili salsa and beans.|breakfast_burrito,eggs_benedict,omelette,tacos
hummus|Hummus|Middle Eastern|appetizer|starter|chickpeas,tahini,lemon,garlic|A smooth dip of chickpeas, tahini, lemon and garlic.|guacamole,falafel,edamame,bruschetta
ice_cream|Ice Cream|International|frozen_dessert|dessert|milk,cream,sugar|A churned frozen dessert of milk, cream and sugar.|frozen_yogurt,kulfi,tiramisu,panna_cotta
lasagna|Lasagna|Italian|pasta|main|pasta sheets,meat sauce,bechamel,cheese|Layers of pasta, sauce and cheese baked together.|spaghetti_bolognese,ravioli,macaroni_and_cheese,gnocchi
lobster_bisque|Lobster Bisque|French|soup|soup|lobster,cream,brandy,tomato|A smooth, creamy soup made from lobster stock.|clam_chowder,french_onion_soup,miso_soup
lobster_roll_sandwich|Lobster Roll|American|sandwich|main|lobster,bun,butter or mayo|Lobster meat served in a toasted split-top roll.|crab_cakes,club_sandwich,hamburger,hot_dog
macaroni_and_cheese|Macaroni and Cheese|American|pasta|main|macaroni,cheese,milk,butter|Elbow pasta in a creamy cheese sauce.|lasagna,spaghetti_carbonara,gnocchi,grilled_cheese_sandwich
macarons|Macarons|French|baked_dessert|dessert|almond flour,sugar,egg white,ganache|Delicate almond meringue sandwiches with a creamy filling.|cup_cakes,cannoli,chocolate_mousse
miso_soup|Miso Soup|Japanese|soup|soup|miso,dashi,tofu,seaweed|A light Japanese broth made from fermented soybean paste.|hot_and_sour_soup,pho,ramen,edamame
mussels|Mussels|French|cooked_seafood|starter|mussels,white wine,garlic|Steamed mussels, often in a garlic and wine broth.|scallops,oysters,escargots,crab_cakes
nachos|Nachos|Mexican|mexican|snack|tortilla chips,cheese,salsa,beans|Crisp tortilla chips topped with melted cheese and toppings.|tacos,chicken_quesadilla,guacamole,french_fries
omelette|Omelette|French|egg_dish|breakfast|eggs,butter,cheese,herbs|Beaten eggs cooked flat and folded over a filling.|eggs_benedict,huevos_rancheros,breakfast_burrito,deviled_eggs
onion_rings|Onion Rings|American|fried_snack|side|onion,batter,oil|Battered onion slices deep-fried until golden.|french_fries,fried_calamari,pakora,chicken_wings
oysters|Oysters|International|raw_seafood|starter|oysters,lemon|Shellfish served raw on ice or cooked.|ceviche,scallops,mussels,sashimi
pad_thai|Pad Thai|Thai|noodle_dish|main|rice noodles,egg,peanuts,tamarind|Stir-fried rice noodles with egg, peanuts and tamarind sauce.|fried_rice,ramen,pho,bibimbap
paella|Paella|Spanish|rice_dish|main|rice,saffron,seafood,vegetables|Saffron rice cooked with seafood, meat and vegetables.|risotto,fried_rice,chicken_biryani,bibimbap
pancakes|Pancakes|American|breakfast_griddle|breakfast|flour,milk,egg,syrup|Soft griddled batter cakes, usually stacked.|waffles,french_toast,uttapam,dosa
panna_cotta|Panna Cotta|Italian|custard_dessert|dessert|cream,sugar,gelatin|A lightly set, chilled Italian cream dessert.|creme_brulee,chocolate_mousse,kheer,tiramisu
peking_duck|Peking Duck|Chinese|poultry|main|roast duck,pancakes,hoisin,scallion|Crisp-skinned roast duck served with thin pancakes and hoisin.|chicken_wings,tandoori_chicken,pork_chop
pho|Pho|Vietnamese|soup|soup|rice noodles,beef broth,herbs|Vietnamese noodle soup in an aromatic beef or chicken broth.|ramen,miso_soup,hot_and_sour_soup,pad_thai
pizza|Pizza|Italian|pizza|main|dough,tomato sauce,mozzarella|Flatbread baked with tomato sauce and cheese.|garlic_bread,lasagna,naan,grilled_cheese_sandwich
pork_chop|Pork Chop|American|grilled_meat|main|pork loin,herbs|A cut of pork from the loin, grilled or pan-seared.|steak,baby_back_ribs,filet_mignon,prime_rib
poutine|Poutine|Canadian|fried_snack|main|french fries,cheese curds,gravy|Fries topped with cheese curds and hot gravy.|french_fries,nachos,onion_rings
prime_rib|Prime Rib|American|grilled_meat|main|beef rib roast,herbs|Slow-roasted beef rib cut.|steak,filet_mignon,pork_chop,baby_back_ribs
pulled_pork_sandwich|Pulled Pork Sandwich|American|sandwich|main|pulled pork,bun,barbecue sauce,slaw|Slow-cooked shredded pork piled on a bun.|hamburger,hot_dog,baby_back_ribs,club_sandwich
ramen|Ramen|Japanese|noodle_dish|soup|wheat noodles,broth,egg,pork|Japanese wheat noodles in a savory broth with toppings.|pho,miso_soup,pad_thai,hot_and_sour_soup
ravioli|Ravioli|Italian|pasta|main|pasta,ricotta,spinach|Stuffed pasta squares served with sauce.|gnocchi,lasagna,dumplings,spaghetti_bolognese
red_velvet_cake|Red Velvet Cake|American|baked_dessert|dessert|flour,cocoa,buttermilk,cream cheese|A mildly cocoa-flavored red sponge with cream cheese frosting.|chocolate_cake,carrot_cake,cup_cakes,cheesecake
risotto|Risotto|Italian|rice_dish|main|arborio rice,broth,parmesan|Creamy Italian rice slowly cooked in broth.|paella,fried_rice,gnocchi,veg_pulao
samosa|Samosa|Indian|fried_snack|snack|pastry,spiced potato,peas|A crisp, triangular pastry stuffed with spiced potato and peas.|pakora,kachori,aloo_tikki,spring_rolls,falafel
sashimi|Sashimi|Japanese|raw_seafood|starter|raw fish|Thin slices of fresh raw fish served without rice.|sushi,tuna_tartare,ceviche,oysters
scallops|Scallops|International|cooked_seafood|main|sea scallops,butter|Seared sea scallops, tender and lightly sweet.|mussels,oysters,grilled_salmon,crab_cakes
seaweed_salad|Seaweed Salad|Japanese|salad|salad|wakame,sesame,vinegar|Marinated seaweed with sesame dressing.|edamame,greek_salad,beet_salad,miso_soup
shrimp_and_grits|Shrimp and Grits|American|cooked_seafood|main|shrimp,corn grits,bacon|Sautéed shrimp over creamy stone-ground grits.|risotto,mussels,crab_cakes,paella
spaghetti_bolognese|Spaghetti Bolognese|Italian|pasta|main|spaghetti,beef,tomato,onion|Spaghetti with a slow-cooked meat and tomato sauce.|lasagna,spaghetti_carbonara,ravioli,gnocchi
spaghetti_carbonara|Spaghetti Carbonara|Italian|pasta|main|spaghetti,egg,pecorino,guanciale|Spaghetti in a sauce of egg, cheese and cured pork.|spaghetti_bolognese,macaroni_and_cheese,gnocchi,lasagna
spring_rolls|Spring Rolls|Chinese|fried_snack|starter|wrapper,vegetables,glass noodles|Crisp rolls filled with vegetables, served with dipping sauce.|samosa,gyoza,dumplings,pakora
steak|Steak|American|grilled_meat|main|beef,salt,pepper|A grilled or pan-seared cut of beef.|filet_mignon,prime_rib,pork_chop,baby_back_ribs
strawberry_shortcake|Strawberry Shortcake|American|baked_dessert|dessert|biscuit,strawberry,whipped cream|Biscuit or sponge layered with strawberries and cream.|cheesecake,apple_pie,red_velvet_cake,panna_cotta
sushi|Sushi|Japanese|raw_seafood|main|vinegared rice,fish,nori|Vinegared rice paired with fish, vegetables or egg.|sashimi,bibimbap,tuna_tartare,seaweed_salad
tacos|Tacos|Mexican|mexican|main|tortilla,meat,salsa,onion|Folded tortillas filled with meat, vegetables and salsa.|chicken_quesadilla,nachos,breakfast_burrito,huevos_rancheros
takoyaki|Takoyaki|Japanese|fried_snack|snack|octopus,batter,bonito flakes|Ball-shaped Japanese snack with octopus inside.|gyoza,dumplings,fried_calamari,spring_rolls
tiramisu|Tiramisu|Italian|custard_dessert|dessert|mascarpone,espresso,ladyfingers,cocoa|Coffee-soaked ladyfingers layered with mascarpone cream.|cheesecake,panna_cotta,chocolate_mousse,cannoli
tuna_tartare|Tuna Tartare|International|raw_seafood|starter|raw tuna,avocado,sesame,soy|Diced raw tuna with a light dressing.|sashimi,ceviche,beef_tartare,sushi
waffles|Waffles|Belgian|breakfast_griddle|breakfast|flour,egg,milk,butter|Crisp, gridded batter cakes with deep pockets.|pancakes,french_toast,churros,donuts
dosa|Dosa|Indian|south_indian|breakfast|rice,urad dal|A thin, crisp fermented rice-and-lentil crepe from South India.|idli,uttapam,rava_dosa,masala_dosa,appam
masala_dosa|Masala Dosa|Indian|south_indian|breakfast|rice,urad dal,potato filling|A crisp dosa filled with spiced potato.|dosa,uttapam,rava_dosa,idli
rava_dosa|Rava Dosa|Indian|south_indian|breakfast|semolina,rice flour,onion|A lacy, crisp crepe made from semolina and rice flour.|dosa,uttapam,masala_dosa,upma
uttapam|Uttapam|Indian|south_indian|breakfast|rice,urad dal,onion,tomato|A thick, soft savory pancake topped with vegetables.|dosa,idli,pancakes,appam
idli|Idli|Indian|south_indian|breakfast|rice,urad dal|Soft steamed cakes of fermented rice and lentil batter.|dosa,uttapam,upma,dhokla,appam
appam|Appam|Indian|south_indian|breakfast|rice,coconut,yeast|A lacy-edged rice-and-coconut pancake from Kerala.|dosa,idli,uttapam
medu_vada|Medu Vada|Indian|fried_snack|snack|urad dal,pepper,curry leaves|Crisp, ring-shaped fritters made from urad dal.|samosa,pakora,falafel,kachori,idli
chicken_biryani|Chicken Biryani|Indian|rice_dish|main|basmati rice,chicken,saffron,spices|Layered, fragrant rice cooked with spiced chicken.|veg_pulao,fried_rice,paella,butter_chicken,chicken_curry
veg_pulao|Vegetable Pulao|Indian|rice_dish|main|basmati rice,vegetables,whole spices|Mildly spiced rice cooked with vegetables.|chicken_biryani,fried_rice,risotto,poha
paneer_butter_masala|Paneer Butter Masala|Indian|curry|main|paneer,tomato,butter,cream|Paneer cubes in a creamy tomato-butter gravy.|palak_paneer,paneer_tikka,butter_chicken,dal_tadka,chole
palak_paneer|Palak Paneer|Indian|curry|main|paneer,spinach,onion,spices|Paneer in a smooth spiced spinach gravy.|paneer_butter_masala,paneer_tikka,dal_tadka,chole
paneer_tikka|Paneer Tikka|Indian|tandoor|starter|paneer,yogurt,spices,peppers|Marinated paneer cubes grilled in a tandoor.|tandoori_chicken,paneer_butter_masala,palak_paneer
butter_chicken|Butter Chicken|Indian|curry|main|chicken,tomato,butter,cream|Tandoori chicken in a mild, creamy tomato gravy.|chicken_curry,paneer_butter_masala,tandoori_chicken,chicken_biryani
tandoori_chicken|Tandoori Chicken|Indian|tandoor|main|chicken,yogurt,spices|Yogurt-marinated chicken roasted at high heat.|butter_chicken,chicken_curry,paneer_tikka,chicken_wings
dal_tadka|Dal Tadka|Indian|curry|main|lentils,garlic,cumin,ghee|Cooked lentils finished with a tempering of spices.|chole,rajma,palak_paneer,chicken_curry
chole|Chole|Indian|curry|main|chickpeas,onion,tomato,spices|Chickpeas simmered in a tangy, spiced gravy.|rajma,dal_tadka,paneer_butter_masala,hummus
rajma|Rajma|Indian|curry|main|kidney beans,onion,tomato,spices|Kidney beans in a thick spiced tomato gravy.|chole,dal_tadka,palak_paneer
pav_bhaji|Pav Bhaji|Indian|street_food|main|mixed vegetables,butter,pav buns|Buttery spiced vegetable mash served with soft bread rolls.|vada_pav,pani_puri,aloo_tikki,hamburger
pani_puri|Pani Puri|Indian|street_food|snack|puri,spiced water,chickpeas,potato|Crisp hollow shells filled with spiced water and potato.|aloo_tikki,pav_bhaji,samosa,kachori
aloo_tikki|Aloo Tikki|Indian|street_food|snack|potato,spices,peas|Pan-fried spiced potato patties.|samosa,pakora,kachori,pani_puri,falafel
pakora|Pakora|Indian|fried_snack|snack|gram flour,onion,spices|Vegetable fritters in a spiced gram flour batter.|samosa,kachori,onion_rings,medu_vada,aloo_tikki
kachori|Kachori|Indian|fried_snack|snack|flour,lentil filling,spices|A round, flaky fried pastry with spiced lentil filling.|samosa,pakora,aloo_tikki,medu_vada
dhokla|Dhokla|Indian|street_food|snack|gram flour,yogurt,mustard seeds|A soft, steamed savory cake from Gujarat.|idli,upma,poha,pakora
vada_pav|Vada Pav|Indian|street_food|snack|potato fritter,bun,chutney|A spiced potato fritter in a bun.|pav_bhaji,aloo_tikki,samosa,hamburger
gulab_jamun|Gulab Jamun|Indian|indian_sweet|dessert|milk solids,sugar syrup,cardamom|Soft milk-solid dumplings soaked in rose-cardamom syrup.|rasgulla,jalebi,besan_ladoo,kheer,baklava
jalebi|Jalebi|Indian|indian_sweet|dessert|flour,sugar syrup,saffron|Crisp, spiral-shaped fried batter soaked in sugar syrup.|gulab_jamun,besan_ladoo,rasgulla,churros,beignets
besan_ladoo|Besan Ladoo|Indian|indian_sweet|dessert|gram flour,ghee,sugar|Round sweet balls of roasted gram flour, ghee and sugar.|gulab_jamun,jalebi,rasgulla,kheer
rasgulla|Rasgulla|Indian|indian_sweet|dessert|chhena,sugar syrup|Spongy cottage-cheese balls in light sugar syrup.|gulab_jamun,jalebi,kheer,besan_ladoo
kheer|Kheer|Indian|indian_sweet|dessert|rice,milk,sugar,cardamom|Slow-cooked rice pudding with milk and cardamom.|rasgulla,gulab_jamun,panna_cotta,bread_pudding
kulfi|Kulfi|Indian|frozen_dessert|dessert|milk,sugar,pistachio,cardamom|Dense Indian frozen dessert made from reduced milk.|ice_cream,frozen_yogurt,kheer
roti|Roti|Indian|indian_bread|side|whole wheat flour,water|Unleavened whole-wheat flatbread.|naan,paratha,dosa,garlic_bread
naan|Naan|Indian|indian_bread|side|refined flour,yogurt,yeast|Soft leavened flatbread baked in a tandoor.|roti,paratha,garlic_bread,pizza
paratha|Paratha|Indian|indian_bread|breakfast|whole wheat flour,ghee|Layered, pan-fried flatbread, plain or stuffed.|roti,naan,garlic_bread,dosa
poha|Poha|Indian|south_indian|breakfast|flattened rice,onion,peanuts,turmeric|Lightly spiced flattened rice, a popular breakfast.|upma,veg_pulao,idli
upma|Upma|Indian|south_indian|breakfast|semolina,onion,mustard seeds|Savory porridge-like dish of roasted semolina.|poha,idli,rava_dosa
""".strip().splitlines()


def build():
    nutr = {}
    for line in NUTRITION + EXTRA_NUTRITION:
        k, kcal, p, c, f, sf, fi, su, na, ch, sg, sl = line.split("|")
        nutr[k] = {
            "calories": float(kcal), "protein_g": float(p), "carbs_g": float(c),
            "fat_g": float(f), "saturated_fat_g": float(sf), "fiber_g": float(fi),
            "sugar_g": float(su), "sodium_mg": float(na), "cholesterol_mg": float(ch),
            "serving_g": float(sg), "serving_label": sl,
        }
    labels = json.loads(LABELS.read_text())
    meta = {}
    for line in META:
        k, name, cuisine, cat, role, ing, desc, rel = line.split("|")
        meta[k] = {
            "display_name": name, "cuisine": cuisine, "category": cat, "role": role,
            "ingredients": ing.split(","), "description": desc,
            "related": rel.split(","), "classifiable": k in labels,
        }
    # integrity checks
    assert not [l for l in labels if l not in meta], "labels without metadata"
    assert not [l for l in labels if l not in nutr], "labels without nutrition"
    for k in nutr:
        assert k in meta, f"nutrition without metadata: {k}"
    for k, m in meta.items():
        assert k in nutr, f"metadata without nutrition: {k}"
        for r in m["related"]:
            assert r in meta, f"{k}: unknown related '{r}'"
    for k, v in nutr.items():  # sanity: macro-derived kcal should be near listed kcal
        est = 4 * v["protein_g"] + 4 * v["carbs_g"] + 9 * v["fat_g"]
        if abs(est - v["calories"]) > 0.25 * v["calories"] + 25:
            print(f"warn: {k} listed {v['calories']} kcal vs macro-derived {est:.0f}")
    doc = {
        "_notice": ("APPROXIMATE typical values per 100 g of prepared food. Not laboratory "
                    "verified; real dishes vary widely by recipe, brand and portion size."),
        "_unit_basis": "per_100g",
        "foods": nutr,
    }
    OUT.mkdir(parents=True, exist_ok=True)
    (OUT / "nutrition.json").write_text(json.dumps(doc, indent=1, ensure_ascii=False), encoding="utf-8")
    (OUT / "food_metadata.json").write_text(json.dumps(meta, indent=1, ensure_ascii=False), encoding="utf-8")
    print(f"nutrition: {len(nutr)} foods ({len(labels)} classifiable + {len(nutr)-len(labels)} reference); metadata: {len(meta)}")


if __name__ == "__main__":
    build()
