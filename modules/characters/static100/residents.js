// Mott Haven, 1985 · Statici 01. Each row is a fixed world placement.
// [ID, local X, local Y, atlas X, atlas Y, width, height, pivot X, pivot Y,
//  footprint half-width in hundredths of a tile]. The atlas is at 2×,
// with the original 48/54 correction baked in once. No scaling per frame.
const flResidents = [
  [ // Big Sal’s
    ["S004",-1.28,-2.04,333,4,112,128,40,119,48], // Rovista nel sacco
    ["S015",18.52,-8.92,124,208,123,156,36,147,48], // Matassa di rame
    ["S016",3.08,-7.15,255,208,122,142,49,137,48], // Cartoni da legare
    ["S041",12.37,0.64,1310,415,91,196,54,191,39], // Pranzo al sacco
    ["S043",-1.23,1.51,4,622,76,192,38,187,39], // Imbianchino
    ["S046",1.3,-5.64,276,622,109,149,55,144,44], // Seduto sul secchio
    ["S050",15.2,-0.75,653,622,94,196,37,191,39], // Cassetta degli attrezzi
  ],
  [ // Rivera
    ["S008",0.29,0.54,784,4,98,181,50,176,39], // Borse a rete
    ["S012",18.64,-8.95,1271,4,136,188,84,183,39], // Sacco di lattine
    ["S013",5.58,-4.08,1415,4,89,196,32,191,39], // Giornali legati
    ["S014",18.71,-2.47,4,208,112,181,46,176,39], // Radio di recupero
    ["S018",4,-0.79,487,208,131,185,37,176,48], // Carrello di bottiglie
    ["S020",1.91,-4.87,736,208,100,196,38,191,39], // Cassetta di vuoti
    ["S047",0.87,-1.12,393,622,92,181,46,176,39], // Fine turno al diner
    ["S052",11.86,0.61,861,622,113,181,64,176,39], // Borse pesanti
    ["S054",1.83,0.56,1106,622,73,185,37,180,39], // Conta il resto
    ["S079",3.18,0.45,811,1037,92,181,51,176,39], // Lista della spesa
    ["S093",7.36,-11.81,976,1241,126,110,55,101,48], // Sonno contro il muro
  ],
  [ // Cypress
    ["S009",17.72,-6.3,890,4,137,117,58,104,48], // Lettura a terra
    ["S021",11.35,-2.31,844,208,89,139,41,134,44], // In vestaglia
    ["S022",12.34,-3.04,941,208,94,146,45,141,44], // Gomiti sulle ginocchia
    ["S023",0.94,0.39,1043,208,99,142,48,137,44], // Risultati delle corse
    ["S024",9.78,-7.21,1150,208,81,139,36,134,44], // Bigodini
    ["S026",15.67,-4.36,1347,208,90,142,38,137,44], // Smalto sulle unghie
    ["S028",15.55,-2.7,104,415,80,139,34,134,44], // Cardigan e bastone
    ["S029",5.22,0.39,192,415,79,142,33,137,44], // Sistema le trecce
    ["S031",14.05,0.36,378,415,70,199,35,194,39], // Braccia incrociate
    ["S032",10.59,0.36,456,415,72,185,36,180,39], // Mani in tasca
    ["S073",18.29,-4.7,125,1037,110,188,31,179,48], // Appaia i calzini
    ["S081",13.58,-3.49,1025,1037,104,146,45,141,44], // Esamina un pezzo
    ["S082",14.29,-4.2,1137,1037,177,142,124,137,44], // Scacchiera e tavolino
  ],
  [ // Handball
    ["S037",11.19,-1.84,950,415,72,199,36,194,39], // Gilet di jeans
    ["S040",14.03,-5.85,1215,415,87,128,38,123,39], // Allaccia la scarpa
    ["S062",8.33,-3.38,401,826,87,181,44,176,39], // Tamburello
    ["S065",9.64,-2.08,745,826,128,128,45,119,48], // Registratore a terra
    ["S066",10.05,-3.44,881,826,71,196,36,191,39], // Cuffie e Walkman
    ["S069",8.08,-2.04,1193,826,118,146,47,141,48], // Percussioni sul secchio
    ["S083",1.37,-10.07,1322,1037,128,128,46,119,39], // Lancio dei dadi
    ["S084",1.93,-10.63,4,1241,88,128,47,119,39], // Osserva i dadi
    ["S087",5.52,-1.23,362,1241,75,196,38,191,39], // Fa il tifo
    ["S088",5.37,-6.16,445,1241,91,206,39,201,39], // Palla sotto il braccio
    ["S089",4.1,-2.26,544,1241,84,199,37,194,39], // Applaude di lato
    ["S090",12.03,-11.67,636,1241,153,110,63,97,54], // Stretching
    ["S097",17.63,-10.07,1417,1241,96,128,47,123,48], // Coperta gialla
  ],
  [ // Willow
    ["S011",15.46,0.36,1148,4,115,139,43,130,48], // Raccoglie una lattina
    ["S027",1.1,-7.92,4,415,92,149,43,144,44], // Mento sulla mano
    ["S030",12.26,-0.87,279,415,91,149,45,144,44], // Armonica
    ["S033",3.18,-7.55,536,415,131,192,46,187,39], // Indica la strada
    ["S034",4.24,-7.56,675,415,81,196,41,191,39], // Ascolta
    ["S036",16.76,-3.56,837,415,105,142,45,137,44], // Sedia pieghevole
    ["S063",1.55,-5.93,496,826,122,149,50,144,48], // Chitarra acustica
    ["S068",2.6,-6.07,1076,826,109,188,44,183,39], // Violino
    ["S085",7.14,-3.36,100,1241,140,146,98,141,44], // Domino
    ["S086",6.54,-2.76,248,1241,106,142,47,137,44], // Carte in mano
  ],
  [ // Rosa’s
    ["S010",18.77,0.85,1035,4,105,188,65,183,39], // Cuscino e valigia
    ["S025",18.58,-5.72,1239,208,100,149,46,144,44], // Ripara una scarpa
    ["S035",14.93,-10.86,764,415,65,181,33,172,39], // Di spalle
    ["S071",2.34,0.42,1410,826,95,178,37,173,39], // Sacco di biancheria
    ["S072",-0.63,-1.37,4,1037,113,178,51,173,39], // Cesto in equilibrio
    ["S074",3.35,0.39,243,1037,73,185,37,180,39], // Monete per la lavatrice
    ["S075",12.8,0.56,324,1037,140,181,41,172,48], // Carrello del bucato
    ["S076",15.69,0.55,472,1037,96,142,40,137,44], // Rammendo
    ["S077",0.96,-8.14,576,1037,102,185,32,180,39], // Piega il lenzuolo
    ["S078",18.69,-1.49,686,1037,117,196,42,191,39], // Grucce
    ["S080",2.41,-8.14,911,1037,106,132,38,123,48], // Bucato a terra
  ],
  [ // Sound Avenue
    ["S038",5.48,0.5,1030,415,86,192,48,187,39], // Controlla l’ora
    ["S039",18.63,-3.05,1124,415,83,199,38,194,39], // Mano al mento
    ["S048",12.87,0.48,493,622,73,192,37,187,39], // Conta gli spiccioli
    ["S059",16.79,0.51,87,826,96,185,57,180,39], // Sacchetto del pranzo
    ["S061",0.86,0.37,299,826,94,196,31,191,39], // Tromba
    ["S064",8.79,0.46,626,826,111,188,39,183,39], // Cassette in vendita
    ["S067",14.86,0.54,960,826,108,196,54,191,39], // Fisarmonica
    ["S070",18.59,-1.68,1319,826,83,203,42,198,39], // Sassofono
  ],
  [ // Ramos
    ["S001",19.76,-8.15,4,4,81,181,39,176,39], // Coperta stretta al petto
    ["S005",1.03,-0.78,453,4,72,188,36,183,39], // Un caffè per scaldarsi
    ["S017",7.07,-3.46,385,208,94,199,37,194,39], // Copricerchi
    ["S019",4.38,-4.56,626,208,102,196,30,191,39], // Ruota di bicicletta
    ["S042",11.53,-2.49,1409,415,101,185,45,180,39], // Scarpe da lavoro
    ["S045",3.86,-6.38,192,622,76,185,38,180,39], // Guanti in mano
    ["S049",8.77,-4.53,574,622,71,188,36,183,39], // Straccio da officina
    ["S092",17.87,0.39,895,1241,73,178,37,173,39], // Sciarpa consumata
    ["S098",12.56,0.71,4,1455,104,124,44,115,48], // Aggiusta lo stivale
  ],
  [ // Scuola
    ["S051",5.89,0.71,755,622,98,192,49,187,39], // Legge gli orari
    ["S053",3.12,0.45,982,622,116,132,50,127,48], // Dorme sullo zaino
    ["S056",4.67,0.45,1292,622,105,185,43,180,39], // Ombrello chiuso
    ["S057",16.25,-6.34,1405,622,99,139,45,134,48], // Seduto sulla valigia
    ["S058",1.48,0.62,4,826,75,192,38,187,39], // Scalda le mani
    ["S060",6.27,-1.65,191,826,100,196,44,191,39], // Stampelle
    ["S091",14.95,-6.86,797,1241,90,188,45,183,39], // Poncho e borsa
    ["S099",16.21,-1.39,116,1455,127,132,57,119,48], // Riposo sul fagotto
    ["S100",10.87,-4.22,251,1455,106,192,40,187,39], // Mano alzata
  ],
  [ // Freight
    ["S002",0.85,0.41,93,4,130,114,66,105,48], // Riparo sotto il plaid
    ["S003",5.63,0.43,231,4,94,196,57,191,39], // Sacco a pelo in spalla
    ["S006",19.48,-6.01,533,4,135,85,59,72,54], // Sonno sul cappotto
    ["S007",19.42,-8.67,676,4,100,196,42,191,39], // Borsone a tracolla
    ["S044",18.72,-12.24,88,622,96,196,41,191,39], // Pausa sulla pala
    ["S055",10.48,0.08,1187,622,97,196,49,191,39], // Annunci di lavoro
    ["S094",2.01,0.49,1110,1241,66,188,33,183,39], // Giacca troppo grande
    ["S095",18.75,-1.23,1184,1241,119,192,60,187,48], // Due valigie
    ["S096",18.43,-2.61,1311,1241,98,139,40,134,44], // Sacchetto di carta
  ],
]

// Mirror only these stationary poses around their own foot pivots. A change
// of camera or map view must never change where a person is looking. Keep
// the chess, dice, domino and pointing pairs in their original directions.
const mirroredPoses = new Set([
  'Frank','Ana','S004','S015','S016','S050',                       // Hardware
  'Andy','Rivera','Lou','S047','S020','S052','S012','S079',        // Grocery
  'Alma','S024','S028','S026','S073','S009',                      // Cypress
  'Leon','Dre','S037','S066','S040','S090',                       // Handball
  'Mae','Skip','Nell','S068','S027','S011','S036','S030',          // Willow
  'Ruth','Jean','S074','S080','S076','S010','S025',                // Laundry
  'Keisha','Otis','Ray','Cal','S038','S059','S039',                // Records
  'Luis','S049','S042','S001','S092',                             // Ramos
  'Pepe','Milly','S053','S051','S060','S057','S099',               // School
  'Nico','June','S055','S096','S044','S095'                        // Freight
])

// Feet of the writer, in the same site-local coordinates as the residents.
const residentViews = [
  {"id":"N01","site":0,"name":"Big Sal’s · fine turno","start":[4.92,-7.11]},
  {"id":"N02","site":1,"name":"Rivera · spesa e resi","start":[2.3,-1.92]},
  {"id":"N03","site":2,"name":"Cypress · scacchi","start":[13.62,-2.68]},
  {"id":"N04","site":3,"name":"Handball · boombox","start":[7.44,-1.24]},
  {"id":"N05","site":4,"name":"Willow · domino","start":[8.35,-1.49]},
  {"id":"N06","site":5,"name":"Rosa’s · il bucato","start":[5.15,1.61]},
  {"id":"N07","site":6,"name":"Sound Avenue · cassette","start":[9.93,2.43]},
  {"id":"N08","site":7,"name":"Ramos · ricambi","start":[6.23,-3.47]},
  {"id":"N09","site":8,"name":"Scuola · attesa","start":[4.59,1.48]},
  {"id":"N10","site":9,"name":"Freight · oltre i binari","start":[18.11,-7.17]},
]
