let list = [
  {
    year: -3300000,
    invention: "Earliest stone tools found in modern day Kenya and Ethiopia",
  },
  {
    year: -2300000,
    invention: "Earliest likely control of fire and cooking",
  },
  {
    year: -1760000,
    invention: "Advanced stone tools in Kenya",
  },
  {
    year: -1500000,
    invention: "Bone tools in Africa",
  },
  {
    year: -900000,
    invention: "Boats",
  },
  {
    year: -500000,
    invention: "Hafting in South Africa (you can look up images)",
  },
  {
    year: -400000,
    invention: "Woodworking construction in Zambia",
  },
  {
    year: -400000,
    invention: "Pigments in Zambia",
  },
  {
    year: -400000,
    invention: "Spears in Germany",
  },
  {
    year: -320000,
    invention:
      "The trade and long-distance transportation of resources (e.g. obsidian), use of pigments, and possible making of projectile points in Kenya",
  },
  {
    year: -279000,
    invention: "Early stone-tipped projectile weapons in Ethiopia",
  },
  {
    year: -200000,
    invention:
      "Glue in Central Italy. More complicated compound adhesives were later made in South Africa",
  },
  {
    year: -200000,
    invention: "Beds in South Africa",
  },
  {
    year: -200000,
    invention: "Estimated origin of spoken language",
  },
  {
    year: -170000,
    invention: "Clothing",
  },
  {
    year: -164000,
    invention: "Heat treating of stone blades in South Africa",
  },
  {
    year: -135000,
    invention: "Beads in Israel and Algeria",
  },
  {
    year: -100000,
    invention: "Compound paints made in South Africa",
  },
  {
    year: -100000,
    invention: "Funerals (in the form of burial) in Israel",
  },
  {
    year: -90000,
    invention: "Harpoons in the Democratic Republic of the Congo",
  },
  {
    year: -70000,
    invention:
      "Oldest arrows (and evidence of bow-and-arrow technology) and oldest needle in South Africa",
  },
  {
    year: -60000,
    invention: "Cave Painting in Spain",
  },
  {
    year: -53800,
    invention: "Representational and Narrative cave art in Indonesia",
  },
  {
    year: -47000,
    invention:
      "Ground stone tools. Fragments of an axe in Australia date to this time period, more appear later in Japan",
  },
  {
    year: -45000,
    invention:
      "The oldest-known mines in the world are from Eswatini, and extracted hematite for the production of the red pigment ochre",
  },
  {
    year: -43000,
    invention:
      "Earliest evidence of shoes, suggested by changes in foot bone morphology in China. The earliest physical shoes found are bark sandals in the US.",
  },
  {
    year: -42000,
    invention: "Tally sticks in Eswatini (animal bones with notches to record information) (you can look it up)",
  },
  {
    year: -40000,
    invention: "Flute in Germany",
  },
  {
    year: -35000,
    invention: "Mortar and pestle in Southwest Asia",
  },
  {
    year: -34000,
    invention:
      "Weaving – Indirect evidence from Czechia and Georgia. The earliest actual piece of woven cloth was found in Turkey.",
  },
  {
    year: -31000,
    invention: "Star chart in France and Spain",
  },
  {
    year: -26000,
    invention: "Rope",
  },
  {
    year: -24000,
    invention: "Ceramics in Europe",
  },
  {
    year: -21000,
    invention: "Domestication of the dog in Siberia",
  },
  {
    year: -20000,
    invention: "Fishing hook in Okinawa Island in modern day Japan",
  },
  /*{
    year: -17000,
    invention: "Bullroarer in Ukraine (you can look it up)",
  },*/
  {
    year: -13000,
    invention: "Pottery in China",
  },
  {
    year: -12500,
    invention: "Bread in Jordan",
  },
  {
    year: -10000,
    invention: "Agriculture in the Fertile Crescent"
  },
  {
    year: -10000,
    invention: "Domestication of sheep in Southwest Asia (followed shortly by pigs, goats and cattle)"
  },
  {
    year: -9000,
    invention: "Domestication of rice in China"
  },
  {
    year: -9000,
    invention: "Oldest known surviving building – Göbekli Tepe, in Turkey"
  },
  {
    year: -9000,
    invention: "Mudbricks and clay mortar in Jericho"
  },
  {
    year: -8400,
    invention: "Oldest known water well in Cyprus"
  },
  {
    year: -8000,
    invention: "Proto-city – large permanent settlements in Palestine and Turkey"
  },
  {
    year: -7000,
    invention: "Alcohol fermentation – specifically mead, in China"
  },
  {
    year: -7000,
    invention: "Sled dog and dog sled in Siberia"
  },
  {
    year: -7000,
    invention: "Tanned leather in Pakistan"
  },
  {
    year: -6500,
    invention: "Evidence of lead smelting in Turkey"
  },
  {
    year: -6000,
    invention: "Kiln in Mesopotamia (you can look it up)"
  },
  {
    year: -6000,
    invention: "Irrigation in Iran"
  },
  {
    year: -6000,
    invention: "Proto-writing in present day Egypt, Iraq, Romania, China, India and Pakistan"
  },
  {
    year: -5500,
    invention: "Oldest evidence of cheese found, in Poland and Croatia"
  },
  {
    year: -5500,
    invention: "Sailing pottery depictions of sail boats in Mesopotamia and later ancient Egypt"
  },
  {
    year: -5000,
    invention: "Copper smelting in Serbia"
  },
  {
    year: -5000,
    invention: "Seawall in Israel"
  },
  {
    year: -5000,
    invention: "Lacquer in China (you can look it up)"
  },
  {
    year: -5000,
    invention: "Cotton thread in Pakistan, connecting the copper beads of a bracelet"
  },
  {
    year: -5000,
    invention: "Rowing oars in China"
  },
  {
    year: -4650,
    invention: "Copper-tin bronze found in Serbia, believed to be produced from smelting a natural tin baring copper ore"
  },
  {
    year: -4500,
    invention: "Lost-wax casting in Israel and the Indus Valley"
  },
  {
    year: -4400,
    invention: "Fired bricks in China"
  },
  {
    year: -4000,
    invention: "Probable time period of the first diamond-mines in the world, in Southern India."
  },
  {
    year: -4000,
    invention: "Paved roads, in and around a Mesopotamian city"
  },
  {
    year: -4000,
    invention: "Plumbing. The earliest pipes were made of clay and are found in Babylonia"
  },
  {
    year: -4000,
    invention: "Wheel: Oldest evidence of wheels are found in the countries of Ukraine, Poland, and Germany"
  },
  {
    year: -3630,
    invention: "Silk garments in China"
  },
  {
    year: -3500,
    invention: "Probable first domestication of the horse in the Eurasian Steppes"
  },
  {
    year: -3500,
    invention: "Wine as general anesthesia in Sumer"
  },
  {
    year: -3500,
    invention: "Seal (emblem) invented in southern Mesopotamia and later in Iran"
  },
  {
    year: -3500,
    invention: "Ploughing in Czechia. Later evidence has also been found in the Indus valley"
  },
  {
    year: -3400,
    invention: "Tattoos in southern Europe"
  },
  {
    year: -3250,
    invention: "Writing in Sumer and Egypt"
  },
  {
    year: -3300,
    invention: "The first documented swords. They have been found in Turkey and are made from arsenical bronze. Some of them are inlaid with silver"
  },
  {
    year: -3300,
    invention: "City in Sumer, Mesopotamia"
  },
  {
    year: -3250,
    invention: "One of the earliest known confirmed hats was worn by a man whose body (including his hat) was found frozen in a mountain between Austria and Italy. He was found wearing a bearskin cap with a chin strap, made of several hides stitched together, essentially resembling a Russian fur hat without the flaps"
  },
  {
    year: -3200,
    invention: "Dry latrines in Sumer, with later dry squat toilets, that added raised fired brick foot platforms, and pedestal toilets, all over clay pipe constructed drains"
  },
  {
    year: -3200,
    invention: "Earliest actual wheel ever found, made of wood in Slovenia"
  },
  {
    year: -3000,
    invention: "Devices functionally equivalent to dice, in the form of flat two-sided throwsticks, are seen in the Egyptian game of Senet. The oldest known dice resembling modern ones were later used in a backgammon-like game set in Iran. Later still, terracotta dice were used in the Indus Valley"
  },
  {
    year: -3000,
    invention: "Tin extraction in Central Asia"
  },
  {
    year: -3000,
    invention: "Papyrus in Egypt"
  },
  {
    year: -3000,
    invention: "Reservoir in the Indus Valley"
  },
  {
    year: -3000,
    invention: "Receipt in Ancient Mesopotamia"
  },
  {
    year: -3000,
    invention: "Prosthesis first documented in the Near East, in Egypt and Iran, specifically for an eye prosthetics, the eye found in Iran was likely made of bitumen paste that was covered with a thin layer of gold"
  },
  {
    year: -3000,
    invention: "Rhinoplasty in Egypt"
  },
  {
    year: -2650,
    invention: "Ruler, a measuring rod made of copper, in Sumer"
  },
  {
    year: -2600,
    invention: "Planned city in Indus Valley"
  },
  {
    year: -2600,
    invention: "Public sewage and sanitation systems in the Indus Valley"
  },
  {
    year: -2600,
    invention: "Public bath in Indus Valley"
  },
  {
    year: -2600,
    invention: "Levee in Indus Valley (you can look it up)"
  },
  {
    year: -2600,
    invention: "Balance weights and scales, from the Fourth Dynasty of Egypt"
  },
  {
    year: -2556,
    invention: "Docks - a harbor structure has been excavated in Egypt which was developed by the reign of the Pharaoh Khufu"
  },
  {
    year: -2500,
    invention: "Puppetry in the Indus Valley"
  },
  {
    year: -2400,
    invention: "Fork in China"
  },
  {
    year: -2400,
    invention: "Copper pipes, an adjoining temple complex in Egypt was discovered to have a network of copper drainage pipes"
  },
  {
    year: -2400,
    invention: "Touchstone (an assaying tool) in the Indus Valley (you can look it up)"
  },
  {
    year: -2300,
    invention: "Dictionary in Mesopotamia"
  },
  {
    year: -2200,
    invention: "Iron Smelting in Turkey"
  },
  {
    year: -2200,
    invention: "Protractor in the Indus Valley, a Xancus shell cylindar with sawn groves at right angles in its top and bottom surfaces, has been proposed as an angle marking tool"
  },
  {
    year: -2000,
    invention: "Water clock in the Indus Valley"
  },
  {
    year: -2000,
    invention: "Chariot in Russia and Kazakhstan"
  },
  /*{
    year: -2000,
    invention: "Musical notation in Sumer"
  },*/
  {
    year: -2000,
    invention: "Fountain in Sumer"
  },
  {
    year: -2000,
    invention: "Scissors in Mesopotamia"
  },
  {
    year: -1850,
    invention: "Proto-alphabet in Egypt"
  },
  {
    year: -1600,
    invention: "Surgical treatise appeared in Egypt"
  },
  {
    year: -1500,
    invention: "Sundial in Egypt or Babylonia"
  },
  {
    year: -1500,
    invention: "Glass manufacturing in Mesopotamia or Egypt"
  },
  {
    year: -1500,
    invention: "Seed drill in Babylonia (you can look it up)"
  },
  {
    year: -1400,
    invention: "Rubber, used in balls in a Mesoamerican sport"
  },
  {
    year: -1400,
    invention: "Concrete in Greece. Waterproof concrete was later developed by the Assyrians and the Romans developed concretes that could set underwater. The Romans later used concrete extensively for construction"
  },
  {
    year: -1300,
    invention: "Lathe in Egypt (you can look it up)"
  },
  {
    year: -1200,
    invention: "Distillation is described on Mesopotamian tablets documenting perfumery operations"
  },
  {
    year: -700,
    invention: "Saddle (fringed cloths or pads used by Assyrian cavalry)"
  },
  {
    year: -650,
    invention: "The royal Library of Ashurbanipal in modern day Iraq had 30,000 clay tablets, in several languages, organized according to shape and separated by content. The first recorded example of a library catalog"
  },
  {
    year: -650,
    invention: "Crossbow in China"
  },
  {
    year: -650,
    invention: "Windmills in Persia"
  },
  {
    year: -600,
    invention: "Coins in Lebanon or Asia Minor"
  },
  {
    year: -600,
    invention: "Wagonway (horse-drawn railway) across the Isthmus of Corinth in Ancient Greece"
  },
  {
    year: -550,
    invention: "High carbon steel, produced by the Closed Crucible method, later known as Wootz steel, of South India"
  },
  {
    year: -550,
    invention: "University in the Indus Valley part of the Achaemenid Empire"
  },
  {
    year: -550,
    invention: "Systematization of medicine and surgery in Vedic Northern India. Documented procedures to perform cataract surgery, perform Caesarean section, construct prosthetic limbs, and perform plastic surgery"
  },
  {
    year: -525,
    invention: "Crank motion (used to grind stuff with stone) in Carthage or Celtiberian Spain. Later during the Roman empire, a mechanism appeared that incorporated a connecting rod."
  },
  {
    year: -525,
    invention: "Loan deeds in Upanishadic India"
  },
  /*{
    year: -515,
    invention: "Crane in Ancient Greece"
  },*/
  {
    year: -500,
    invention: "Lighthouse in Greece"
  },
  {
    year: -500,
    invention: "Toe stirrup, depicted in Buddhist art of the Deccan Satavahana empire (modern day India)"
  },
  {
    year: -485,
    invention: "Catapult by Ajatashatru in Magadha, India"
  },
  {
    year: -485,
    invention: "Scythed chariot by Ajatashatru in Magadha, India"
  },
  {
    year: -475,
    invention: "Cast iron in Ancient China: Cast iron is developed in China during the Zhou Dynasty, the oldest specimens found in a tomb of Luhe County in Jiangsu province"
  },
  {
    year: -480,
    invention: "Spiral stairs in Selinunte, Sicily"
  },
  {
    year: -407,
    invention: "Wheelbarrow in Greece"
  },
  {
    year: -400,
    invention: "Camera obscura described by Mo-tzu in China (you can look it up)"
  },
  {
    year: -350,
    invention: "Traction trebuchet in Ancient China (you can look up images)"
  },
  {
    year: -350,
    invention: "Gears in Ancient China"
  },
  {
    year: -350,
    invention: "Reed pens, utilising a split nib, were used to write with ink on Papyrus in Egypt"
  },
  {
    year: -350,
    invention: "Nailed Horseshoe, with 4 bronze shoes found in an Etruscan tomb (modern day Italy)"
  },
  {
    year: -375,
    invention: "Animal-driven rotary mill in Carthage"
  },
  {
    year: -325,
    invention: "Corporations in either the Maurya Empire of India or in Ancient Rome"
  },
  {
    year: -325,
    invention: "Check (bank check) in the Maurya Empire of India"
  },
  {
    year: -325,
    invention: "Potassium nitrate manufacturing and military use in the Seleucid Empire (West Asia)"
  },
  {
    year: -325,
    invention: "Formal systems in India, possibly during the reign of Chandragupta Maurya (you can look it up)"
  },
  {
    year: -300,
    invention: "Zinc production in North-Western India during the Maurya Empire. The earliest known zinc mines and smelting sites are in Rajasthan"
  },
  {
    year: -250,
    invention: "Analog computers in the Hellenistic world, possibly in Rhodes (modern day Greece)"
  },
  {
    year: -275,
    invention: "Archimedes' screw, one of the earliest hydraulic machines, was first used in the Nile river for irrigation purposes in Egypt"
  },
  {
    year: -275,
    invention: "Canal lock in Ancient Suez Canal under Ptolemy II in Hellenistic Egypt"
  },
  {
    year: -250,
    invention: "Cam during the Hellenistic period, used in water-driven automata (look up cam mechanism)"
  },
  {
    year: -250,
    invention: "Water wheel. Indian texts refer to a machine with wheel-pots attached. Some suggest that the device existed ealrier in Persia before. Philo of Byzantium describes the water wheel in the Hellenistic kingdoms."
  },
  {
    year: -250,
    invention: "Gimbal described by Philo of Byzantium in Greece (you can look it up)"
  },
  {
    year: -225,
    invention: "Dry dock under Ptolemy IV in Hellenistic Egypt (you can look it up)"
  },
  {
    year: -200,
    invention: "Blast furnace in Ancient China: The earliest discovered blast furnaces in China date to this time period, although most sites are from the later Han Dynasty"
  },
  {
    year: -150,
    invention: "Paper in Han dynasty China"
  },
  {
    year: -206,
    invention: "Compass in Han dynasty China"
  },
  {
    year: -175,
    invention: "Astrolabe invented by Apollonius of Perga in Greece (you can look it up)"
  },
  {
    year: -50,
    invention: "Segmental arch bridge in Italy in the Roman Republic"
  },
  {
    year: -50,
    invention: "News bulletin in the Roman Republic. The earliest newspaper later appeared during the late Han dynasty"
  },
  {
    year: -50,
    invention: "Arch dam in the Roman Republic in modern day South France"
  },
  {
    year: -40,
    invention: "Trip hammer in China (you can look it up)"
  },
  {
    year: -38,
    invention: "The number zero is found on a Maya numerals slab in modern day Mexico. It was later independently invented by Claudius Ptolemy in Egypt and appeared in the calculations of the Almagest"
  },
  {
    year: -37,
    invention: "Glass blowing developed in Jerusalem"
  },
  {
    year: -25,
    invention: "Reverse overshot water wheel by Roman engineers in Spain"
  },
  {
    year: -25,
    invention: "Noodles in China"
  },
  {
    year: 50,
    invention: "The aeolipile, a simple steam turbine is recorded by Hero of Alexandria (you can look up images)"
  },
    {
    year: 50,
    invention: "The first use of respiratory protective equipment is documented by Pliny the Elder using animal bladder skins to protect workers in Roman mines from red lead oxide dust"
  },
    {
    year: 50,
    invention: "Oldest surviving wine"
  },
  {
    year: 50,
    invention: "Vending machines invented by Hero of Alexandria"
  },
  {
    year: 50,
    invention: "The double-entry bookkeeping system in the Roman Empire (you can look it up)"
  },
  {
    year: 132,
    invention: "Seismometer and pendulum in Han dynasty China. It is a large metal urn-shaped instrument which has either a suspended pendulum or inverted pendulum acting on inertia, like the ground tremors from earthquakes, to dislodge a metal ball by a lever trip device"
  },
  {
    year: 150,
    invention: "Carding (disentangling fibers) in India (look up carding fibers)"
  },
  {
    year: 225,
    invention: "Crystallized sugar in India"
  },
  {
    year: 225,
    invention: "Woodblock printing is invented in Han dynasty China. This made China become the world's first print culture"
  },
  {
    year: 300,
    invention: "Water turbine in the Roman Empire in modern-day Tunisia"
  },
  {
    year: 280,
    invention: "Chaturanga, a precursor of Chess, was invented in India during the Gupta Empire"
  },
  {
    year: 350,
    invention: "Roman dichroic glass, which displays one of two different colors depending on lighting conditions"
  },
  {
    year: 350,
    invention: "Mariner's compass in Tamil Southern India: the first mention of the use of a compass for navigational purposes is found in Tamil nautical texts. However the theoretical notion of magnets pointing North predates the device by several centuries"
  },
  {
    year: 350,
    invention: "Simple suspension bridge, independently invented in South America and the Hindu Kush range of present day Afghanistan and Pakistan. Han dynasty travellers noted bridges being constructed from 3 or more vines or 3 ropes. Later bridges constructed utilising cables of iron chains appeared in Tibet"
  },
  {
    year: 350,
    invention: "Fishing reel in Ancient China: In literary records, the earliest evidence of the fishing reel comes from a work entitled Lives of Famous Immortals"
  },
  {
    year: 347,
    invention: "Oil Wells and Borehole drilling in China. Such wells could reach depths of up to 790 feet"
  },
  {
    year: 400,
    invention: "Paddle wheel boat in Roman Empire"
  },
  {
    year: 400,
    invention: "The construction of the Iron pillar of Delhi by the Gupta Empire shows the development of rust-resistant ferrous metallurgy in Ancient India, although original texts do not survive to detail the specific processes invented in this period"
  },
  {
    year: 477,
    invention: "The horse collar as a fully developed collar harness is developed in Southern and Northern Dynasties China. The earliest depiction of it is a Dunhuang cave mural from the Chinese Northern Wei Dynasty"
  },
  {
    year: 500,
    invention: "Pointed arch bridge in Eastern Roman Empire (you can look it up)"
  },
  {
    year: 550,
    invention: "Incense clock in India and China (you can look up pictures)"
  },
  {
    year: 500,
    invention: "Charkha (spinning wheel, an early cotton gin) invented in India (you can look it up)"
  },
  {
    year: 563,
    invention: "Pendentive dome in Constantinople, Eastern Roman Empire (you can look it up)"
  },
  {
    year: 577,
    invention: "Sulfur matches exist in China"
  },
  {
    year: 589,
    invention: "Toilet paper in Sui dynasty China, with full evidence of continual use in subsequent dynasties"
  },
  {
    year: 619,
    invention: "Toothbrush in China during the Tang dynasty"
  },
  {
    year: 672,
    invention: "Greek fire, an incendiary weapon likely based on petroleum or naphtha, is invented in Constantinople, Byzantine Empire by Kallinikos as described by Theophanes"
  },
  {
    year: 650,
    invention: "The banknote is first developed in China during the Tang dynasty. Its roots are in merchant receipts of deposit, as merchants and wholesalers desire to avoid the heavy bulk of copper coinage in large commercial transactions"
  },
  {
    year: 650,
    invention: "Porcelain is manufactured in northern China from roughly the beginning of the Tang Dynasty, while porcelain was not manufactured in southern China until about 300 years later"
  },
  {
    year: 850,
    invention: "Gunpowder in Tang dynasty China: Gunpowder is, according to prevailing academic consensus, discovered by Chinese alchemists searching for an elixir of immortality. Evidence of gunpowder's first use in China comes from the Five Dynasties and Ten Kingdoms period"
  },
  {
    year: 850,
    invention: "Playing card in Tang dynasty China"
  },
  {
    year: 857,
    invention: "Degree-granting university in Morocco"
  },
  {
    year: 950,
    invention: "Fire lance in Song dynasty China, developed with a tube of first bamboo and later on metal that shot a weak gunpowder blast of flame and shrapnel. Fire lance is the earliest firearm in the world and one of the earliest gunpowder weapons"
  },
  {
    year: 950,
    invention: "Fireworks first appear in China during the Song Dynasty, in the early age of gunpowder. Fireworks could be purchased from market vendors; these were made of sticks of bamboo packed with gunpowder"
  },
  {
    year: 974,
    invention: "Fountain pen invented in Egypt"
  },
  /*{
    year: 1050,
    invention: "Ambulance by Crusaders in Palestine and Lebanon"
  },*/
  {
    year: 1050,
    invention: "Early versions of the Bessemer process (mass production of steel) are developed in China (you can look it up)"
  },
  {
    year: 1050,
    invention: "Endless power-transmitting chain drive for the development an astronomical clock in China (look up chain drive)"
  },
  {
    year: 1050,
    invention: "Calico (textile) was developed in India (you can look it up)"
  },
  {
    year: 1088,
    invention: "Movable type (early printing press) in Song dynasty China: The first record of a movable type system is in the Dream Pool Essays (you can look it up)"
  },
  /*{
    year: 1150,
    invention: "Bond trading in France"
  },*/
  {
    year: 1250,
    invention: "Rocket for military and recreational developed in China"
  },
  {
    year: 1250,
    invention: "The earliest form of mechanical escapement, the verge escapement in Europe (you can look it up)"
  },
  {
    year: 1250,
    invention: "Buttons (combined with buttonholes) as a functional fastening for closing clothes appear first in modern day Germany"
  },
  {
    year: 1250,
    invention: "Explosive bomb in Jin dynasty Manchuria. The first accounts of bombs made of cast iron shells packed with explosive gunpowder are documented in China and are called \"thunder-crash bombs\", coined during a naval battle"
  },
  {
    year: 1250,
    invention: "Hand cannon in Yuan dynasty China: The earliest hand cannon based on archaeological evidence is from a Heilongjiang excavation. There is also written evidence that Li Tang suppressed the rebellion of Nayan with his \"gun-soldiers\""
  },
    {
    year: 1250,
    invention: "Earliest documented snow goggles, a type of sunglasses, made of flattened walrus or caribou ivory are used by the Inuit peoples. In China, the first sunglasses consisting of flat panes of smoky quartz are documented."
  },
  {
    year: 1300,
    invention: "Worm gear cotton gin in Peninsular India (probably under the Yadava dynasty)"
  },
  {
    year: 1277,
    invention: "Land mine in Song dynasty China: Textual evidence suggests that the first use of a land mine in history is by a brigadier general  who uses an \"enormous bomb\" to kill Mongol soldiers"
  },
  {
    year: 1286,
    invention: "Eyeglasses in Italy"
  },
  {
    year: 1340,
    invention: "Multistage rocket in Ming dynasty China described in Huolongjing by Jiao Yu"
  },
  {
    year: 1326,
    invention: "Cannon in Ming dynasty China"
  },
  {
    year: 1350,
    invention: "Painting Canvas was first used in Italy"
  },
  {
    year: 1350,
    invention: "Jacob's staff described by Levi ben Gerson (in France) (you can look it up)"
  },
  {
    year: 1350,
    invention: "Naval mine in Ming dynasty China. They are described in the Huolongjing military manuscript as naval mines used at sea or on rivers and lakes, made of wrought iron and enclosed in an ox bladder"
  },
  /*{
    year: 1350,
    invention: "Bidriware in the Bahmani Sultanate in India"
  },*/
  {
    year: 1425,
    invention: "Coil spring in Europe (you can look it up)"
  },
  {
    year: 1450,
    invention: "Mainspring in Europe (you can look it up)"
  },
  {
    year: 1450,
    invention: "Rifle in Europe"
  },
  {
    year: 1425,
    invention: "Brace (hand tool) in modern day Belguim (you can look it up)"
  },
  {
    year: 1439,
    invention: "Printing press in Mainz, Germany. The printing press is invented by Johannes Gutenberg, based on existing screw presses. The first confirmed record of a press appeared in a lawsuit against Gutenberg"
  },
  {
    year: 1450,
    invention: "The Arquebus (a rifle) is invented, possibly in Spain (you can look up images)"
  },
  /*{
    year: 1451,
    invention: "Caravel, a small highly-maneuverable sailing ship developed by the Portuguese (you can look up images)"
  },*/
  {
    year: 1485,
    invention: "Mariner's astrolabe in Portuguese circumnavigation of Africa (you can look it up)"
  },
  /*{
    year: 1550,
    invention: "Chintz or printed clothing in Golconda, India"
  },*/
  {
    year: 1550,
    invention: "Hookah by Irfan Shaikh, at the court of the Mughal emperor Akbar I"
  },
  {
    year: 1560,
    invention: "Floating Dry Dock in Venice, Venetian Republic (you can look it up)"
  },
  {
    year: 1569,
    invention: "Mercator Projection map created by Gerardus Mercator"
  },
  {
    year: 1589,
    invention: "Stocking frame (a knitting machine): Invented by William Lee (you can look up images)"
  },
  {
    year: 1594,
    invention: "Backstaff (navigational instrument): Invented by Captain John Davis (you can look up images)"
  },
  {
    year: 1597,
    invention: "Revolver: Invented by Hans Stopler"
  },
  {
    year: 1605,
    invention: "Newspaper: invented by Johann Carolus in Strassburg"
  },
  {
    year: 1608,
    invention: "Telescope: Patent applied for by Hans Lippershey. Actual inventor unknown since it seemed to already be a common item being offered by the spectacle makers in the Netherlands"
  },
  {
    year: 1620,
    invention: "Compound microscopes, which combine an objective lens with an eyepiece to view a real image, first appear in Europe. Apparently derived from the telescope, the actual inventor is unknown"
  },
  {
    year: 1630,
    invention: "Slide rule: invented by William Oughtred (you can look up images)"
  },
  {
    year: 1642,
    invention: "Mechanical calculator, built by Blaise Pascal"
  },
  {
    year: 1643,
    invention: "Barometer: invented by Evangelista Torricelli, or possibly up to three years earlier by Gasparo Berti"
  },
  {
    year: 1650,
    invention: "Vacuum pump: Invented by Otto von Guericke"
  },
  {
    year: 1656,
    invention: "Pendulum clock: Invented by Christiaan Huygens. It was first conceptualized by Galileo Galilei but he was unable to create a working model"
  },
  {
    year: 1663,
    invention: "Friction machine (electrostatic generator): Invented by Otto von Guericke (you can look up images)"
  },
  {
    year: 1668,
    invention: "First functional reflecting telescope constructed by Isaac Newton"
  },
  {
    year: 1679,
    invention: "Pressure-cooker: Invented by Denis Papin"
  },
  {
    year: 1680,
    invention: "Christiaan Huygens provides the first known description of a piston engine (using gunpowder) (you can look up images)"
  },
  {
    year: 1698,
    invention: "Thomas Savery developes a steam-powered water pump for draining mines"
  },
  {
    year: 1709,
    invention: "Bartolomeo Cristofori crafts the first piano"
  },
  {
    year: 1709,
    invention: "Daniel Gabriel Fahrenheit invents the alcohol thermometer"
  },
  {
    year: 1712,
    invention: "Thomas Newcomen builds the first commercial steam engine to pump water out of mines. Newcomen's engine, unlike Thomas Savery's, uses a piston"
  },
  {
    year: 1730,
    invention: "Thomas Godfrey and John Hadley independently develop the octant (reflecting instrument) (you can look it up)"
  },
  {
    year: 1733,
    invention: "John Kay enables one person to operate a loom with the flying shuttle (for weaving) (you can look up images)"
  },
  /*{
    year: 1736,
    invention: "John Harrison tests his first Sea Clock (marine chronometer) (you can look up images)"
  },*/
  {
    year: 1738,
    invention: "Lewis Paul and John Wyatt invent the first mechanized cotton spinning machine (cotton mills)"
  },
  {
    year: 1742,
    invention: "Benjamin Franklin invents the Franklin Stove (fireplace)"
  },
  {
    year: 1745,
    invention: "Musschenbroek and Kleist independently develop the Leyden jar, an early form of capacitor (you can look up images)"
  },
  {
    year: 1746,
    invention: "John Roebuck invents the lead chamber process (used to produce sulfuric acid)"
  },
  {
    year: 1752,
    invention: "Benjamin Franklin invents the lightning rod"
  },
  {
    year: 1755,
    invention: "William Cullen invents the first artificial refrigeration machine" 
  },
  {
    year: 1760,
    invention: "John Joseph Merlin invents the first Roller skates" 
  },
  {
    year: 1764,
    invention: "James Hargreaves invents the spinning jenny (spinning frame used to make textiles) (you can look up images)"
  },
  {
    year: 1765,
    invention: "James Watt invents the improved steam engine utilizing a separate condenser"
  },
  {
    year: 1767,
    invention: "Joseph Priestley invents a method for the production of carbonated water"
  },
  {
    year: 1769,
    invention: "Nicolas-Joseph Cugnot invents the first steam-powered vehicle capable of carrying passengers, an early car"
  },
  {
    year: 1770,
    invention: "Richard Salter invents the earliest known design for a weighing scale"
  },
  {
    year: 1774,
    invention: "John Wilkinson invents his boring machine, considered by some to be the first machine tool"
  },
  {
    year: 1775,
    invention: "Jesse Ramsden invents the modern screw-cutting lathe (you can look it up)"
  },
  {
    year: 1776,
    invention: "John Wilkinson invents a mechanical air compressor that would become the prototype for all later mechanical compressors"
  },
  {
    year: 1778,
    invention: "Robert Barron invents the first lever tumbler lock (you can look it up)"
  },
  {
    year: 1780,
    invention: "Hyder Ali of Mysore, India develops the first metal-cylinder rockets"
  },
  {
    year: 1783,
    invention: "Claude de Jouffroy builds the first steamboat"
  },
  {
    year: 1783,
    invention: "Joseph-Ralf and Jacques-Étienne Montgolfier build the first manned hot air balloon"
  },
  {
    year: 1783,
    invention: "Louis-Sébastien Lenormand invents and uses the first modern parachute"
  },
  {
    year: 1785,
    invention: "Martinus van Marum is the first to use the electrolysis technique (you can look it up)"
  },
  {
    year: 1786,
    invention: "Andrew Meikle invents the threshing machine (removes the seeds from grains) (you can look up images)"
  },
  {
    year: 1789,
    invention: "Edmund Cartwright invents the power loom (mecahnized weaving machine) (you can look up images)"
  },
  {
    year: 1790,
    invention: "Thomas Saint invents the sewing machine"
  },
  {
    year: 1792,
    invention: "Claude Chappe invents the modern semaphore telegraph (conveying information with signs) (you can look up images)"
  },
  {
    year: 1793,
    invention: "Eli Whitney invents the modern cotton gin"
  },
  {
    year: 1795,
    invention: "Joseph Bramah invents the hydraulic press"
  },
  {
    year: 1796,
    invention: "Alois Senefelder invents the lithography printing technique (you can look up images)"
  },
  {
    year: 1797,
    invention: "Samuel Bentham invents plywood"
  },
  /*{
    year: 1798,
    invention: "Edward Jenner develops the first vaccine, the smallpox vaccine"
  },*/
  {
    year: 1799,
    invention: "George Medhurst invents the first motorized air compressor"
  },
  {
    year: 1799,
    invention: "The first paper machine is invented by Louis-Nicolas Robert (makes paper)"
  },
  {
    year: 1800,
    invention: "Alessandro Volta invents the voltaic pile, an early form of battery in Italy, based on previous works by Luigi Galvani"
  },
  {
    year: 1802,
    invention: "Humphry Davy invents the arc lamp (not practical as a light source until the invention of efficient electric generators)"
  },
  {
    year: 1804,
    invention: "Friedrich Sertürner discovers morphine as the first active alkaloid extracted from the opium poppy plant"
  },
  {
    year: 1804,
    invention: "Joseph Marie Jacquard develops his automated Jacquard loom (you can look up images)"
  },
  {
    year: 1804,
    invention: "Richard Trevithick invents the steam locomotive"
  },
  {
    year: 1804,
    invention: "Hanaoka Seishū creates tsūsensan, the first modern general anesthetic"
  },
  {
    year: 1807,
    invention: "Nicéphore Niépce invents the first internal combustion engine capable of doing useful work"
  },
  {
    year: 1807,
    invention: "François Isaac de Rivaz designs the first automobile powered by an internal combustion engine fuelled by hydrogen"
  },
  {
    year: 1807,
    invention: "Robert Fulton expands water transportation and trade with the workable steamboat"
  },
  {
    year: 1810,
    invention: "Nicolas Appert invents the canning process for food"
  },
  {
    year: 1810,
    invention: "Abraham-Louis Breguet creates the first wristwatch"
  },
  {
    year: 1811,
    invention: "Friedrich Koenig invents the first powered printing press, which was also the first to use a cylinder"
  },
  {
    year: 1812,
    invention: "William Reid Clanny pioneered the invention of the safety lamp which he improved in later years. Safety lamps based on Clanny's improved design were used until the adoption of electric lamps"
  },
  {
    year: 1814,
    invention: "James Fox invents the modern planing machine, though Matthew Murray of Leeds and Richard Roberts of Manchester have also been credited at times with its invention (cuts metal)"
  },
  {
    year: 1816,
    invention: "René Laennec invents the first Stethoscope"
  },
  {
    year: 1816,
    invention: "Francis Ronalds builds the first working electric telegraph using electrostatic means"
  },
  {
    year: 1816,
    invention: "Robert Stirling invents the Stirling engine (heat engine) (you can look it up)"
  },
  {
    year: 1817,
    invention: "Baron Karl von Drais invents the dandy horse, an early velocipede and precursor to the modern bicycle"
  },
  {
    year: 1818,
    invention: "Marc Isambard Brunel invents the tunnelling shield (you can look it up)"
  },
  {
    year: 1822,
    invention: "Thomas Blanchard invents the pattern-tracing lathe (actually more like a shaper). The lathe can copy symmetrical shapes and is used for making gun stocks, and later, ax handles (you can look it up)"
  },
  {
    year: 1822,
    invention: "Nicéphore Niépce invents Heliography, the first photographic process"
  },
  {
    year: 1822,
    invention: "Charles Babbage, considered the \"father of the computer\", begins building the first programmable mechanical computer"
  },
  {
    year: 1823,
    invention: "Johann Wolfgang Döbereiner invents the first lighter"
  },
  {
    year: 1824,
    invention: "Johann Nikolaus von Dreyse invents the bolt-action rifle"
  },
  {
    year: 1825,
    invention: "William Sturgeon invents the electromagnet"
  },
  {
    year: 1826,
    invention: "John Walker invents the friction match"
  },
  {
    year: 1826,
    invention: "James Sharp invents and goes on to manufacture the first practical gas stove"
  },
  {
    year: 1828,
    invention: "James Beaumont Neilson develops the hot blast process (preheating of air blown into a blast furnace)"
  },
  {
    year: 1828,
    invention: "Patrick Bell invents the reaping machine (cuts and gathers crops)"
  },
  {
    year: 1828,
    invention: "Hungarian physicist Ányos Jedlik invents the first commutated rotary electromechanical machine with electromagnets (electric motor)"
  },
  {
    year: 1829,
    invention: "Louis Braille invents the Braille reading system for the blind"
  },
  {
    year: 1829,
    invention: "William Mann invents the compound air compressor"
  },
  {
    year: 1829,
    invention: "Henry Robinson Palmer is awarded a patent for corrugated galvanised iron (corrugated sheet metal)"
  },
  {
    year: 1830,
    invention: "Edwin Budding invents the lawn mower"
  },
  {
    year: 1831,
    invention: "Michael Faraday invents a method of electromagnetic induction. It would be independently invented by Joseph Henry the following year (a magnetic field inducing an electromotive force)"
  },
  {
    year: 1834,
    invention: "Moritz von Jacobi invents the first practical electric motor"
  },
  {
    year: 1835,
    invention: "Joseph Henry invents the electromechanical relay (you can look it up)"
  },
  {
    year: 1837,
    invention: "Samuel Morse invents Morse code"
  },
  {
    year: 1838,
    invention: "Moritz von Jacobi invents electrotyping (forming metal parts that reproduce a model)"
  },
  {
    year: 1839,
    invention: "William Otis invents the steam shovel (steam powered excavator)"
  },
  {
    year: 1839,
    invention: "James Nasmyth invents the steam hammer (steam powered power hammer)"
  },
  {
    year: 1839,
    invention: "Edmond Becquerel invents a method for the photovoltaic effect, effectively producing the first solar cell (used in solar panels)"
  },
  {
    year: 1839,
    invention: "Charles Goodyear invents vulcanized rubber (hard rubber) (you can look it up)"
  },
  {
    year: 1839,
    invention: "Louis Daguerre invents daguerreotype photography (first photography)"
  },
  {
    year: 1840,
    invention: "John Herschel invents the blueprint"
  },
  {
    year: 1841,
    invention: "Alexander Bain devises a printing telegraph (transmitted readable words over telegraph) (early fax machine)"
  },
  {
    year: 1842,
    invention: "William Robert Grove invents the first fuel cell (converts chemical energy into electricity) (early battery)"
  },
  {
    year: 1842,
    invention: "John Bennet Lawes invents superphosphate, the first man-made fertilizer"
  },
  {
    year: 1844,
    invention: "Friedrich Gottlob Keller and Charles Fenerty independently come up with the wood pulp method of paper production"
  },
  {
    year: 1845,
    invention: "Isaac Charles Johnson invents modern Portland cement (most common cement used today)"
  },
  {
    year: 1846,
    invention: "Henri-Joseph Maus invents the tunnel boring machine (machine that excavates tunnels) (you can look it up)"
  },
  {
    year: 1847,
    invention: "Ascanio Sobrero invents Nitroglycerin, the first explosive made that was stronger than black powder"
  },
  {
    year: 1848,
    invention: "Jonathan J. Couch invents the pneumatic drill (jackhammer)"
  },
  {
    year: 1848,
    invention: "Linus Yale Sr. invents the first modern pin tumbler lock (locks used in most doorknobs)"
  },
  {
    year: 1849,
    invention: "Walter Hunt invents the first repeating rifle to use metallic cartridges (of his own design) and a spring-fed magazine"
  },
  {
    year: 1849,
    invention: "James B. Francis invents the Francis turbine (most common water turbine used today)"
  },
  {
    year: 1849,
    invention: "Walter Hunt invents the Safety pin"
  },
  {
    year: 1850,
    invention: "William Armstrong invents the hydraulic accumulator (stores pressured fluids)"
  },
  {
    year: 1851,
    invention: "George Jennings offers the first public flush toilets, accessible for a penny per visit, and receives a UK patent for the single piece, free standing, flushing toilet"
  },
  {
    year: 1852,
    invention: "Robert Bunsen is the first to use a chemical vapor deposition technique (you can look it up)"
  },
  {
    year: 1852,
    invention: "Elisha Otis invents the safety brake elevator"
  },
  {
    year: 1852,
    invention: "Henri Giffard becomes the first person to make a manned, controlled and powered flight using a dirigible (blimp)"
  },
  {
    year: 1853,
    invention: "François Coignet invents reinforced concrete (you can look it up)"
  },
  {
    year: 1855,
    invention: "James Clerk Maxwell invents the first practical method for color photography, whether chemical or electronic"
  },
  {
    year: 1855,
    invention: "Henry Bessemer patents the Bessemer process for making steel, with improvements made by others over the following years"
  },
  {
    year: 1856,
    invention: "Alexander Parkes invents parkesine, also known as celluloid, the first man-made plastic"
  },
  {
    year: 1856,
    invention: "James Harrison produces the world's first practical ice making machine and refrigerator using the principle of vapour compression"
  },
  {
    year: 1856,
    invention: "William Henry Perkin invents mauveine, the first synthetic dye"
  },
  {
    year: 1857,
    invention: "Heinrich Geissler invents the Geissler tube (gas discharge tube used to demonstrate electrical glow discharge)"
  },
  {
    year: 1857,
    invention: "The phonautograph, the earliest known device for recording sound, is patented and invented by Frenchman Édouard-Léon Scott de Martinville."
  },
  {
    year: 1859,
    invention: "Gaston Planté invents the lead acid battery, the first rechargeable battery"
  },
  {
    year: 1860,
    invention: "Joseph Swan produces carbon fibers (you can look it up)"
  },
  {
    year: 1864,
    invention: "Louis Pasteur invents the pasteurization process"
  },
  {
    year: 1865,
    invention: "Carl Wilhelm Siemens and Pierre-Émile Martin invented the Siemens-Martin process for making steel (using an open hearth furnace)"
  },
  {
    year: 1867,
    invention: "Alfred Nobel invents dynamite, the first safely manageable explosive stronger than black powder"
  },
  {
    year: 1867,
    invention: "Lucien B. Smith invents barbed wire, which Joseph F. Glidden later modified, leading to the taming of the West and the end of the cowboys"
  },
  {
    year: 1872,
    invention: "Polyvinyl chloride, more commonly known as vinyl or PVC, is synthesized by German chemist Eugen Baumann"
  },
  {
    year: 1872,
    invention: "J.E.T. Woods and J. Clark invented stainless steel. Harry Brearley was the first to commercialize it"
  },
  {
    year: 1873,
    invention: "Frederick Ransome invents the rotary kiln (you can look it up)"
  },
  {
    year: 1873,
    invention: "William Crookes, a chemist, invents the Crookes radiometer as the by-product of some chemical research (measures light intensity)"
  },
  {
    year: 1873,
    invention: "Zénobe Gramme invents the first commercial electrical generator, the Gramme machine"
  },
  {
    year: 1874,
    invention: "Gustave Trouvé invents the first metal detector"
  },
  {
    year: 1875,
    invention: "Fyodor Pirotsky invents the first electric tram in Russia"
  },
  {
    year: 1876,
    invention: "Nicolaus August Otto invents the four-stroke cycle (you can look it up)"
  },
  {
    year: 1876,
    invention: "Alexander Graham Bell has a patent granted for the telephone. However, other inventors before Bell had worked on the development of the telephone and the invention had several pioneers"
  },
  {
    year: 1877,
    invention: "Thomas Edison invents the first working phonograph"
  },
  {
    year: 1878,
    invention: "Henry Fleuss is granted a patent for the first practical rebreather (you can look it up)"
  },
  {
    year: 1878,
    invention: "Lester Allan Pelton invents the Pelton wheel (water turbine)"
  },
  {
    year: 1879,
    invention: "Joseph Swan and Thomas Edison both patent a functional incandescent light bulb. Some two dozen inventors had experimented with electric incandescent lighting but never came up with a practical design"
  },
  {
    year: 1881,
    invention: "Nikolay Benardos presents carbon arc welding, the first practical arc welding method"
  },
  {
    year: 1884,
    invention: "Hiram Maxim invents the recoil-operated Maxim gun, ushering in the age of semi- and fully automatic firearms"
  },
  {
    year: 1884,
    invention: "Paul Vieille invents Poudre B, the first smokeless powder for firearms"
  },
  {
    year: 1884,
    invention: "Sir Charles Parsons invents the modern steam turbine"
  },
  {
    year: 1884,
    invention: "Hungarian engineers invent the closed core high efficiency transformer and the AC parallel power distribution (you can try looking it up lol)"
  },
  {
    year: 1885,
    invention: "John Kemp Starley invents the modern safety bicycle"
  },
  {
    year: 1886,
    invention: "Carl Gassner invents the zinc–carbon battery, the first dry cell battery, making portable electronics practical"
  },
  {
    year: 1886,
    invention: "Charles Martin Hall and independently Paul Héroult invent the Hall–Héroult process for economically producing aluminum (you can look it up)"
  },
  {
    year: 1886,
    invention: "Karl Benz invents the first gasoline powered car"
  },
  {
    year: 1887,
    invention: "Carl Josef Bayer invents the Bayer process for the production of alumina (you can look it up)"
  },
  {
    year: 1887,
    invention: "James Blyth invents the first wind turbine used for generating electricity"
  },
  {
    year: 1887,
    invention: "John Stewart MacArthur, working in collaboration with others, develops the process of gold cyanidation (you can look it up)"
  },
  {
    year: 1888,
    invention: "John J. Loud invents the ballpoint pen"
  },
  {
    year: 1888,
    invention: "Thomas Edison and William Kennedy Dickson invent the Kinetoscope (showed moving pictures through a peephole)"
  },
  {
    year: 1888,
    invention: "Heinrich Hertz publishes a conclusive proof of James Clerk Maxwell's electromagnetic theory in experiments that also demonstrate the existence of radio waves. The effects of electromagnetic waves had been observed by many people before this but no usable theory explaining them existed until Maxwell"
  },
  {
    year: 1895,
    invention: "Frédéric Swarts invents the first chlorofluorocarbons to be applied as refrigerant"
  },
  {
    year: 1890,
    invention: "Robert Gair would invent the pre-cut cardboard box"
  },
  {
    year: 1891,
    invention: "Whitcomb Judson invents the zipper"
  },
  {
    year: 1892,
    invention: "Léon Bouly invents the cinematograph (movie camera)"
  },
  {
    year: 1892,
    invention: "Thomas Ahearn invents the electric oven"
  },
  {
    year: 1893,
    invention: "Rudolf Diesel invents the diesel engine (although Herbert Akroyd Stuart had experimented with compression ignition before Diesel)"
  },
  {
    year: 1893,
    invention: "William Stewart Halsted, invents the rubber glove for his wife Caroline Hampton"
  },
  {
    year: 1895,
    invention: "Guglielmo Marconi invents a system of wireless communication using radio waves"
  },
  {
    year: 1895,
    invention: "Wilhelm Conrad Röntgen invented the first radiograph (xrays)"
  },
  {
    year: 1897,
    invention: "Surgical masks made of cloth were developed in Europe by physicians, as a result of increasing awareness of germ theory and the importance of antiseptic procedures in medicine"
  },
  {
    year: 1898,
    invention: "Hans von Pechmann synthesizes polyethylene, now the most common plastic in the world"
  },
  {
    year: 1899,
    invention: "Waldemar Jungner invents the rechargeable nickel-cadmium battery (NiCd) as well as the nickel-iron electric storage battery (NiFe) and the rechargeable alkaline silver-cadmium battery (AgCd)"
  },
  {
    year: 1900,
    invention: "The first Zeppelin (rigid dirgible/airship) is designed by Theodor Kober"
  },
  {
    year: 1901,
    invention: "The first motorized cleaner using suction, a powered \"vacuum cleaner\", is patented independently by Hubert Cecil Booth and David T. Kenney"
  },
  {
    year: 1903,
    invention: "The first successful gas turbine is invented by Ægidius Elling (you can look it up)"
  },
  {
    year: 1903,
    invention: "Édouard Bénédictus invents laminated glass (you can look it up)"
  },
  {
    year: 1903,
    invention: "First sustained and controlled heavier-than-air powered flight achieved by an airplane flown by Orville and Wilbur Wright"
  },
  {
    year: 1904,
    invention: "The Fleming valve, the first vacuum tube and diode, is invented by John Ambrose Fleming (detects radio waves)"
  },
  {
    year: 1907,
    invention: "The first free flight of a rotary-wing aircraft (helicopter) is carried out by Paul Cornu"
  },
  {
    year: 1907,
    invention: "Leo Baekeland invents bakelite, the first plastic made from synthetic components"
  },
  {
    year: 1907,
    invention: "The ramjet (jet engine) is invented by R. Lorin (you can look it up)"
  },
  {
    year: 1908,
    invention: "Cellophane is invented by Jacques E. Brandenberger (you can look it up)"
  },
  {
    year: 1909,
    invention: "Fritz Haber invents the Haber process (nitrogen fixation)"
  },
  {
    year: 1909,
    invention: "The first instantaneous transmission of images, or television broadcast, is carried out by Georges Rignoux and A. Fournier"
  },
  {
    year: 1911,
    invention: "The cloud chamber, the first particle detector, is invented by Charles Thomson Rees Wilson"
  },
  {
    year: 1912,
    invention: "The first model electric racing cars operating under constant power were made by Lionel and appeared in their catalogues. They drew power from a toy train rail sunk in a trough that was connected to a battery"
  },
  {
    year: 1912,
    invention: "Articulated trams are first used by Boston Elevated Railway"
  },
  {
    year: 1913,
    invention: "The Bergius process is developed by Friedrich Bergius (production of hydrocarbons by hydrogenation of bituminous coal)"
  },
  {
    year: 1913,
    invention: "The Kaplan turbine (water turbine with adjustable blades) is invented by Viktor Kaplan"
  },
  {
    year: 1915,
    invention: "Harry Brearley invents a process to create Martensitic stainless steel, initially labelled Rustless Steel, later marketed as Staybrite and AISI Type 420"
  },
  {
    year: 1915,
    invention: "The first operational military tanks are designed in Great Britain and France. The designers are Walter Wilson and William Tritton"
  },
  {
    year: 1916,
    invention: "The Czochralski process, widely used for the production of single crystal silicon (used to make semiconductors), is invented by Jan Czochralski"
  },
  {
    year: 1917,
    invention: "The crystal oscillator (accurate time keeping device) is invented by Alexander M. Nicholson using a crystal of Rochelle Salt although his priority was disputed by Walter Guyton Cady"
  },
  {
    year: 1925,
    invention: "The Fischer–Tropsch process is developed by Franz Fischer and Hans Tropsch at the Kaiser-Wilhelm-Institut für Kohlenforschung (converts carbon monoxide and hydrogen gas into liquid hydrocarbons)"
  },
  {
    year: 1926,
    invention: "The Yagi-Uda Antenna or simply Yagi Antenna is invented by Shintaro Uda of Tohoku Imperial University, assisted by his colleague Hidetsugu Yagi. It later saw extensive development as home television antennas"
  },
  {
    year: 1926,
    invention: "Robert H. Goddard launches the first liquid fueled rocket"
  },
  {
    year: 1926,
    invention: "Harry Ferguson, patents the three-point hitch equipment linkage system for tractors"
  },
  {
    year: 1926,
    invention: "John Logie Baird demonstrates the world's first live working television system"
  },
  {
    year: 1927,
    invention: "The quartz clock (accurate time keeping device) is invented by Warren Marrison and J.W. Horton at Bell Telephone Laboratories"
  },
  {
    year: 1928,
    invention: "Penicillin is first observed to exude antibiotic substances by Nobel laureate Alexander Fleming. Development of medicinal penicillin is attributed to a team of medics and scientists including Howard Walter Florey, Ernst Chain and Norman Heatley"
  },
  {
    year: 1928,
    invention: "Frank Whittle formally submitted his ideas for a turbo-jet engine. He later developed his ideas further and submitted his first patent"
  },
  {
    year: 1928,
    invention: "Philo Farnsworth demonstrates the first practical electronic television to the press"
  },
  {
    year: 1929,
    invention: "The ball screw is invented by Rudolph G. Boehm (you can look it up)"
  },
  {
    year: 1930,
    invention: "The Supersonic combusting ramjet (scramjet) is invented by Frank Whittle (you can look it up)"
  },
  {
    year: 1930,
    invention: "The Phase-contrast microscopy is invented by Frits Zernike (you can look it up)"
  },
  {
    year: 1931,
    invention: "The electron microscope is invented by Ernst Ruska (you can look it up)"
  },
  {
    year: 1933,
    invention: "FM radio is patented by inventor Edwin H. Armstrong"
  },
  {
    year: 1933,
    invention: "Harry C. Jennings Sr. and his disabled friend Herbert Everest, both mechanical engineers, invented the first lightweight, steel, folding, portable wheelchair with their \"X-brace\" design"
  },
  {
    year: 1935,
    invention: "Nylon, the first fully synthetic fiber is produced by Wallace Carothers while working at DuPont"
  },
  {
    year: 1938,
    invention: "Z1, built by Konrad Zuse, is the first freely programmable computer in the world"
  },
  {
    year: 1938,
    invention: "Nuclear fission discovered in experiment by chemists Otto Hahn and Fritz Strassmann and physicists Lise Meitner and Otto Robert Frisch"
  },
  {
    year: 1939,
    invention: "G. S. Yunyev or Naum Gurvich invented the electric current defibrillator"
  },
  {
    year: 1940,
    invention: "Pu-239 (plutonium) isotope, a form of matter existing with the capacity for use as a destructive element within nuclear devices, is invented by Glenn Seaborg"
  },
  {
    year: 1940,
    invention: "John Randall and Harry Boot develop the high power, microwave generating, Cavity magnetron, later applied to commercial radar and microwave oven appliances"
  },
  {
    year: 1941,
    invention: "Polyester is invented by John Whinfield and James Dickson"
  },
  {
    year: 1942,
    invention: "The V-2 rocket, the world's first long range ballistic missile, developed by engineer Wernher von Braun"
  },
  {
    year: 1944,
    invention: "The non-infectious viral vaccine is perfected by Dr. Jonas Salk and Thomas Francis"
  },
  {
    year: 1945,
    invention: "The atomic bomb is developed by the Manhattan Project and swiftly deployed in the atomic bombings of Hiroshima and Nagasaki"
  },
  {
    year: 1945,
    invention: "Percy Spencer, while employed at Raytheon, would patent a magnetron based microwave oven"
  },
  {
    year: 1945,
    invention: "Willard Libby began his work on radiocarbon dating. Libby and James Arnold succeeded with the radiocarbon dating theory after results were published in Science 4 years later."
  },
  {
    year: 1946,
    invention: "James Martin invents the ejector seat, inspired by the death of his friend and test pilot Captain Valentine Baker in an aeroplane crash"
  },
  {
    year: 1947,
    invention: "Holography is invented by Dennis Gabor"
  },
  {
    year: 1947,
    invention: "Floyd Farris and J.B. Clark (Stanolind Oil and Gas Corporation) invents hydraulic fracturing (fracking) technology"
  },
  {
    year: 1947,
    invention: "The first transistor, a bipolar point-contact transistor, is invented by John Bardeen and Walter Brattain under the supervision of William Shockley at Bell Labs"
  },
  {
    year: 1948,
    invention: "The first atomic clock is developed at the National Bureau of Standards"
  },
  {
    year: 1948,
    invention: "Basic oxygen steelmaking is developed by Robert Durrer. The vast majority of steel manufactured in the world is produced using the basic oxygen furnace; in 2000, it accounted for 60% of global steel output"
  },
  {
    year: 1950,
    invention: "Bertie the Brain, debatably the first video game, is displayed to the public at the Canadian National Exhibition"
  },
  {
    year: 1950,
    invention: "The Toroidal chamber with axial magnetic fields (the Tokamak) is developed by Igor E. Tamm and Andrei D. Sakharov (confines plasma into a torus shape)"
  },
  {
    year: 1952,
    invention: "The float glass process is developed by Alastair Pilkington (used in modern windows)"
  },
  /*{
    year: 1951,
    invention: "First use of nuclear power to produce electricity for households in Arco, Idaho"
  },*/
  {
    year: 1952,
    invention: "The first thermonuclear weapon is developed"
  },
  {
    year: 1953,
    invention: "The first video tape recorder, a helical scan recorder, is invented by Norikazu Sawazaki"
  },
  {
    year: 1954,
    invention: "Invention of the solar battery by Bell Telephone scientists capturing the sun's power. First practical means of collecting energy from the sun and turning it into a current of electricity"
  },
  {
    year: 1955,
    invention: "The hovercraft is patented by Christopher Cockerell (you can look up images)"
  },
  {
    year: 1955,
    invention: "The intermodal container (shipping container) is developed by Malcom McLean"
  },
  {
    year: 1956,
    invention: "The hard disk drive is invented by IBM"
  },
  {
    year: 1956,
    invention: "The Logic Theorist computer program, the first \"artificial intelligence program\", was written and invented by Allen Newell, Herbert A. Simon, and Cliff Shaw."
  },
  {
    year: 1957,
    invention: "The laser and optical amplifier are invented and named by Gordon Gould and Charles Townes. The laser and optical amplifier are foundational to powering the Internet"
  },
  {
    year: 1957,
    invention: "The first personal computer used by one person and controlled by a keyboard, the IBM 610, is invented by IBM"
  },
  {
    year: 1957,
    invention: "The first artificial satellite, Sputnik 1, is launched"
  },
  {
    year: 1958,
    invention: "The integrated circuit is independently invented by Jack Kilby and Robert Noyce"
  },
  {
    year: 1959,
    invention: "The MOSFET (MOS transistor) is invented by the Mohamed Atalla and the Dawon Kahng at Bell Labs. It is used in almost all modern electronic products. It was smaller, faster, more reliable and cheaper to manufacture than earlier bipolar transistors"
  },
  {
    year: 1960,
    invention: "The first functioning laser is invented by Theodore Maiman"
  },
  /*{
    year: 1961,
    invention: "The first crewed spaceflight is achieved by Vostok 1"
  },*/
  {
    year: 1963,
    invention: "The first electronic cigarette is created by Herbert A. Gilbert. Hon Lik is often credited with its invention as he developed the modern electronic cigarette and was the first to commercialize it"
  },
  {
    year: 1964,
    invention: "Shinkansen, the first high-speed rail commercial passenger service"
  },
  {
    year: 1965,
    invention: "Kevlar is invented by Stephanie Kwolek at DuPont"
  },
  {
    year: 1969,
    invention: "The NPL network followed by the ARPANET implement packet switching for data communication, drawing on the concepts and designs of Donald Davies and Paul Baran"
  },
  {
    year: 1975,
    invention: "Public-key cryptography is invented and developed by a large number of people (such as RSA encryption)"
  },
  {
    year: 1970,
    invention: "The pocket calculator is invented"
  },
  {
    year: 1971,
    invention: "The first single-chip microprocessor, the Intel 4004, is invented. Its development was led by Federico Faggin, using his silicon-gate MOS technology. This led to the personal computer revolution"
  },
  {
    year: 1971,
    invention: "The first space station, Salyut 1 is launched"
  },
  {
    year: 1971,
    invention: "IBM developed and released the world's first floppy disk and disk drive"
  },
  {
    year: 1972,
    invention: "The first video game console, used primarily for playing video games on a TV, is the Magnavox Odyssey"
  },
  {
    year: 1973,
    invention: "The first fiber optic communication systems were developed by Optelecom"
  },
  {
    year: 1973,
    invention: "The first commercial graphical user interface is introduced on the Xerox Alto. The modern GUI is later popularized by the Xerox Star and Apple Lisa."
  },
  {
    year: 1973,
    invention: "The first capacitive touchscreen is developed at CERN"
  },
  {
    year: 1974,
    invention: "The Transmission Control Program (Internet Protocol) is proposed by Vinton Cerf and Robert E. Kahn, building on the work of Louis Pouzin, creating the basis for the modern Internet"
  },
  {
    year: 1974,
    invention: "The lithium-ion battery is invented by M. Stanley Whittingham. It has impacted modern consumer electronics and electric vehicles"
  },
  {
    year: 1974,
    invention: "The Rubik’s cube is invented by Ernő Rubik which went on the be the best selling puzzle ever"
  },
  /*{
    year: 1975,
    invention: "Altair 8800 is invented which inspires the microcomputer revolution (small simple computers)"
  },*/
  {
    year: 1977,
    invention: "Dr. Walter Gilbert and Frederick Sanger invented a new DNA sequencing method for which they won the Nobel Prize"
  },
  {
    year: 1977,
    invention: "The first self-driving car that did not rely upon rails or wires under the road is designed by the Tsukuba Mechanical Engineering Laboratory"
  },
  {
    year: 1978,
    invention: "The Global Positioning System (GPS) enters service. While not the first Satellite navigation system, it is the first to enter widespread civilian use"
  },
  {
    year: 1979,
    invention: "The first handheld game console with interchangeable game cartridges, the Microvision is released"
  },
  {
    year: 1979,
    invention: "Public dialup information, messaging and e-commerce services, were pioneered through CompuServe and RadioShack's MicroNET, and the UK's Post Office Telecommunications Prestel services"
  },
  {
    year: 1980,
    invention: "Flash memory (both NOR and NAND types) is invented by Fujio Masuoka while working for Toshiba. It is formally introduced to the public 4 years later"
  },
  {
    year: 1981,
    invention: "The first reusable spacecraft, the Space Shuttle undergoes test flights ahead of full operation the following year"
  },
  {
    year: 1981,
    invention: "Kane Kramer develops the credit card sized, IXI digital media player"
  },
  {
    year: 1982,
    invention: "A CD-ROM contains data accessible to, but not writable by, a computer for data storage and music playback. Three years later the Yellow Book standard developed by Sony and Philips adapted the format to hold any form of binary data"
  },
  {
    year: 1982,
    invention: "Direct to home satellite television transmission, with the launch of Sky One service"
  },
  {
    year: 1982,
    invention: "The first laptop computer is launched, the 8/16-bit Epson HX-20"
  },
  {
    year: 1983,
    invention: "Stereolithography (3D printing) is invented by Chuck Hull"
  },
  {
    year: 1984,
    invention: "The first commercially available cell phone, the DynaTAC 8000X, is created by Motorola"
  },
  {
    year: 1984,
    invention: "DNA profiling is pioneered by Alec Jeffreys"
  },
  {
    year: 1989,
    invention: "Karlheinz Brandenburg would publish the audio compression algorithms that would be standardised as the: MPEG-1, layer 3 (mp3), and later the MPEG-2, layer 7 Advanced Audio Compression (AAC)"
  },
  {
    year: 1989,
    invention: "The World Wide Web is invented by computer scientist Tim Berners-Lee"
  },
  {
    year: 1990,
    invention: "The Neo Geo AES becomes the first video game system to launch that used Memory Cards (external storage)"
  },
  {
    year: 1990,
    invention: "The first search engine invented was “Archie”, created by Alan Emtage a student at McGill University in Montreal"
  },
  {
    year: 1991,
    invention: "The first commercial flash-based solid-state drive is launched by SunDisk"
  },
  {
    year: 1991,
    invention: "The first sim card is developed by Munich smart-card maker Giesecke & Devrient"
  },
  {
    year: 1994,
    invention: "IBM Simon, the world's first smartphone, is developed by IBM"
  },
  {
    year: 1994,
    invention: "First generation of Bluetooth is developed by Ericsson Mobile. A form of data communication on short distances between electronic devices"
  },
  {
    year: 1995,
    invention: "DVD is an optical disc storage format, invented and developed by Philips, Sony, Toshiba, and Panasonic. DVDs offer higher storage capacity than Compact Discs while having the same dimensions"
  },
  {
    year: 1995,
    invention: "Match.com launches as the first dating site ever and is the number 1 most visited dating site in the US"
  },
  {
    year: 1995,
    invention: "Waiter.com launches as the first online food ordering service"
  },
  {
    year: 1996,
    invention: "Ciena deploys the first commercial wave division multiplexing system in partnership with Sprint. This created the massive capacity of the internet (you can look up wavelength division multiplexing)"
  },
  {
    year: 1996,
    invention: "Mobile web was first commercially offered in Finland on the Nokia 9000 Communicator phone and it was also the first phone with texting"
  },
  {
    year: 1996,
    invention: "Bolt, and Six Degrees the following year, become the first social media sites"
  },
  {
    year: 1997,
    invention: "The first weblog, a discussion or informational website, is created by Jorn Barger, later shortened to \"blog\" by Peter Merholz."
  },
  {
    year: 1998,
    invention: "The first portable MP3 player is released by SaeHan Information Systems"
  },
  {
    year: 1999,
    invention: "The first digital video recorder (DVR), the TiVo, is launched by Xperi"
  },
  {
    year: 2000,
    invention: "Sony develops the first prototypes for the Blu-ray optical disc format. The first prototype player was released 4 years later"
  },
  {
    year: 2000,
    invention: "First documented placement of Geocaching, where participants use a GPS receiver or mobile device and other navigational techniques to hide and seek containers"
  },
  {
    year: 2001,
    invention: "The Xbox Launches and is the first game console with internal storage"
  },
  {
    year: 2004,
    invention: "First podcast, invented by Adam Curry and Dave Winer, is a program made available in digital format for download over the Internet and it usually features one or more recurring hosts engaged in a discussion about a particular topic or current event"
  },
  {
    year: 2005,
    invention: "YouTube, the first popular video-streaming site, was founded"
  },
  {
    year: 2007,
    invention: "Netflix debuted the first popular video-on-demand service"
  },
  {
    year: 2007,
    invention: "Apple Inc. released the iPhone"
  },
  {
    year: 2007,
    invention: "The Bank of Scotland develops the world's first banking app"
  },
  {
    year: 2007,
    invention: "SoundCloud, the first on-demand service to focus on music is debuted"
  },
  {
    year: 2007,
    invention: "First e-reader, the Kindle, introduced by Amazon (company) founder and CEO Jeff Bezos"
  },
  {
    year: 2008,
    invention: "Satoshi Nakamoto develops the first blockchain"
  },
  {
    year: 2010,
    invention: "The first solar sail based spacecraft, IKAROS"
  },
  {
    year: 2010,
    invention: "The first quantum machine"
  },
  {
    year: 2010,
    invention: "The first synthetic organism, Mycoplasma laboratorium is created by the J. Craig Venter Institute"
  },
  /*{
    year: 2010,
    invention: "ASML releases the first prototype of an extreme ultraviolet lithography machine (used to make integreted circuits)"
  },*/
  {
    year: 2011,
    invention: "Twitch, launches as the first live-streaming service"
  },
  {
    year: 2011,
    invention: "HIV treatment as prevention (HPTN 052)"
  },
  {
    year: 2011,
    invention: "Cancer immunotherapy"
  },
  {
    year: 2015,
    invention: "CRISPR genome-editing method"
  },
  /*{
    year: 2015,
    invention: "Aquafaba, created by musician Joël Roessel, discovered by when viscous water in which legume seeds such as chickpeas have been cooked"
  },*/
  {
    year: 2017,
    invention: "The Nintendo Switch launches becoming the first handheld to tv hybrid."
  },
  {
    year: 2017,
    invention: "Google publishes a research paper \"Attention Is All You Need\" leading to the development into a new deep learning architecture known as the transformer"
  },
  {
    year: 2018,
    invention: "Single cell sequencing"
  },
  {
    year: 2019,
    invention: "IBM launches IBM Q System One, its first integrated quantum computing system for commercial use"
  },
  {
    year: 2020,
    invention: "The first RNA vaccine to be approved by public health medicines regulators is co-developed by Pfizer and BioNTech for COVID-19"
  },
  {
    year: 2022,
    invention: "Pfizer develops the world's first pill for COVID"
  },
];