// Woordkaarten voor Ratelklok. Eén kaart per regel: begrip | toelichting | vraag | jaartal
// De vraag komt achter "In welk jaar" te staan: "kwam de film uit" wordt "In welk jaar kwam de film uit?"
// Zet het jaartal nooit in het begrip, de toelichting of de vraag. Vóór Christus schrijf je met een min: -44.
const KAARTEN = {
"Film en tv": `
Sneeuwwitje|De tekenfilm van Disney|kwam de Disneyfilm uit|1937
Bambi|De tekenfilm van Disney|kwam de Disneyfilm uit|1942
Assepoester|De tekenfilm van Disney|kwam de Disneyfilm uit|1950
Peter Pan|De tekenfilm van Disney|kwam de Disneyfilm uit|1953
James Bond|De eerste film|kwam de allereerste Bondfilm uit|1962
Mary Poppins|De film met de vliegende paraplu|kwam de film uit|1964
Jungle Boek|De tekenfilm van Disney|kwam de Disneyfilm uit|1967
De Fabeltjeskrant|Eerste uitzending|was de eerste uitzending|1968
Jaws|De film met de haai|kwam de film uit|1975
Sesamstraat|Eerste uitzending in Nederland|was de eerste uitzending in Nederland|1976
Star Wars|De eerste film|kwam de eerste film uit|1977
Grease|De film|kwam de film uit|1978
Bassie en Adriaan|Eerste serie op tv|kwam hun eerste serie op tv|1978
Superman|De film met Christopher Reeve|kwam deze film uit|1978
Jeugdjournaal|Eerste uitzending|was de eerste uitzending|1981
E.T.|De film over het ruimtewezentje|kwam de film uit|1982
Ghostbusters|De eerste film|kwam de eerste film uit|1984
Back to the Future|De eerste film|kwam de eerste film uit|1985
Top Gun|De eerste film|kwam de eerste film uit|1986
Flodder|De eerste film|kwam de eerste film uit|1986
Dirty Dancing|De film|kwam de film uit|1987
Het Klokhuis|Eerste uitzending|was de eerste uitzending|1988
The Simpsons|Start van de serie|begon de serie|1989
De Kleine Zeemeermin|De tekenfilm van Disney|kwam de Disneyfilm uit|1989
Home Alone|De eerste film|kwam de eerste film uit|1990
Goede tijden, slechte tijden|Eerste aflevering|was de eerste aflevering|1990
Belle en het Beest|De tekenfilm van Disney|kwam de Disneyfilm uit|1991
Aladdin|De tekenfilm van Disney|kwam de Disneyfilm uit|1992
Jurassic Park|De eerste film|kwam de eerste film uit|1993
De Leeuwenkoning|De tekenfilm van Disney|kwam de Disneyfilm uit|1994
Forrest Gump|De film met Tom Hanks|kwam de film uit|1994
Friends|Start van de serie|begon de serie|1994
Toy Story|De eerste film|kwam de eerste film uit|1995
Titanic|De film|kwam de film uit|1997
Teletubbies|Start van de serie|begon de serie|1997
SpongeBob|Start van de serie|begon de serie|1999
Big Brother|Eerste seizoen, in Nederland|begon het eerste seizoen in Nederland|1999
Wie is de Mol?|Eerste seizoen|begon het eerste seizoen|1999
Expeditie Robinson|Eerste seizoen|begon het eerste seizoen|2000
Shrek|De eerste film|kwam de eerste film uit|2001
Harry Potter|De eerste film|kwam de eerste film uit|2001
Sinterklaasjournaal|Eerste uitzending|was de eerste uitzending|2001
Idols|Eerste seizoen in Nederland|begon het eerste seizoen in Nederland|2002
Finding Nemo|De film over het clownsvisje|kwam de film uit|2003
Pirates of the Caribbean|De eerste film|kwam de eerste film uit|2003
Boer zoekt Vrouw|Eerste seizoen|begon het eerste seizoen|2004
Cars|De eerste film|kwam de eerste film uit|2006
Ratatouille|De film over de kokende rat|kwam de film uit|2007
Avatar|De eerste film|kwam de eerste film uit|2009
The Voice of Holland|Eerste seizoen|begon het eerste seizoen|2010
Minions|Ze doen voor het eerst mee in een film|zag je ze voor het eerst in een film|2010
Game of Thrones|Start van de serie|begon de serie|2011
Frozen|De eerste film|kwam de eerste film uit|2013
Heel Holland Bakt|Eerste seizoen|begon het eerste seizoen|2013
Stranger Things|Eerste seizoen|begon het eerste seizoen|2016
De Luizenmoeder|Eerste seizoen|begon het eerste seizoen|2018
Squid Game|Eerste seizoen|begon het eerste seizoen|2021
De Verraders|Eerste seizoen in Nederland|begon het eerste seizoen in Nederland|2021
Barbie|De film met echte acteurs|kwam de film uit|2023`,
"Speelgoed en strips": `
Teddybeer|De eerste knuffels|werd de eerste gemaakt|1902
Mickey Mouse|Eerste tekenfilm|verscheen de eerste tekenfilm|1928
Kuifje|Eerste strip|verscheen de eerste strip|1929
Donald Duck|Eerste tekenfilm|verscheen de eerste tekenfilm|1934
Monopoly|Het bordspel komt uit|kwam het bordspel uit|1935
Pippi Langkous|Eerste boek|verscheen het eerste boek|1945
Suske en Wiske|Eerste strip|verscheen de eerste strip|1945
Jip en Janneke|Eerste verhaal in de krant|stond het eerste verhaal in de krant|1952
Nijntje|Eerste boekje|verscheen het eerste boekje|1955
Smurfen|Eerste keer in een strip|stonden ze voor het eerst in een strip|1958
Legosteentje|De noppensteen van nu|werd de noppensteen van nu bedacht|1958
Barbiepop|Eerste verkoop|lag het voor het eerst in de winkel|1959
Asterix en Obelix|Eerste strip|verscheen de eerste strip|1959
Spider-Man|Eerste strip|verscheen de eerste strip|1962
Twister|Het spel met de gekleurde stippen|kwam het spel uit|1966
Uno|Het kaartspel|kwam het kaartspel uit|1971
Pluk van de Petteflet|Het boek|verscheen het boek|1971
Playmobil|Eerste poppetjes|kwamen de eerste poppetjes uit|1974
Hello Kitty|Het witte poesje|werd ze bedacht|1974
Garfield|Eerste strip|verscheen de eerste strip|1978
Flippo's|Rage bij de zakken chips|zaten ze in Nederland bij de chips|1995
Kolonisten van Catan|Het bordspel|kwam het bordspel uit|1995
Tamagotchi|Het eerste digitale huisdier|kwam de eerste uit|1996
Furby|Pratend knuffeldier|kwam de eerste uit|1998
K3|De meidengroep begint|begon de groep|1998
Ice Bucket Challenge|Rage met een emmer ijswater|was dit een rage|2014
Pokémon Go|Iedereen buiten op zoek|kwam het spel uit|2016
Fidget spinner|Rage op school|was dit een rage|2017`,
Nederland: `
De Nachtwacht|Rembrandt maakt het schilderij af|was het schilderij af|1642
Artis|De dierentuin gaat open|ging de dierentuin open|1838
Trein|Eerste rit in Nederland|reed de eerste trein in Nederland|1839
Albert Heijn|Eerste winkel|ging de eerste winkel open|1887
Het oor van Van Gogh|Hij snijdt het af|sneed hij zijn oor af|1888
Philips|Het bedrijf begint|werd het bedrijf opgericht|1891
Ajax|De club wordt opgericht|werd de club opgericht|1900
Feyenoord|De club wordt opgericht|werd de club opgericht|1908
PSV|De club wordt opgericht|werd de club opgericht|1913
KLM|Het bedrijf begint|werd het bedrijf opgericht|1919
HEMA|Eerste winkel|ging de eerste winkel open|1926
Afsluitdijk|De dijk is dicht|was de dijk dicht|1932
Bevrijdingsdag|Nederland is weer vrij|werd Nederland bevrijd|1945
Televisie|Eerste uitzending in Nederland|was de eerste tv-uitzending in Nederland|1951
Efteling|Het park gaat open|ging het park open|1952
Madurodam|Het park gaat open|ging het park open|1952
Watersnoodramp|Zeeland loopt onder|was de ramp|1953
Euromast|De toren gaat open|ging de toren open|1960
Pinkpop|Eerste festival|was het eerste festival|1970
McDonald's|Eerste in Nederland|ging de eerste in Nederland open|1971
Autoloze zondag|Fietsen op de snelweg|was de eerste|1973
Koningin Beatrix|Ze komt op de troon|werd ze koningin|1980
Python|De achtbaan in de Efteling|ging de achtbaan open|1981
Droomvlucht|De attractie in de Efteling|ging de attractie open|1993
Lowlands|Eerste festival met deze naam|was het eerste festival|1993
Erasmusbrug|De brug gaat open|ging de brug open|1996
Elfstedentocht|De laatste keer|was de laatste tocht|1997
Vuurwerkramp in Enschede|Een wijk is verwoest|was de ramp|2000
Homohuwelijk|Voor het eerst ter wereld|werd dit in Nederland mogelijk|2001
Bruiloft van Máxima|Met een traan|trouwde ze met Willem-Alexander|2002
Afscheid van de gulden|We betalen met de euro|kregen we de euro in onze portemonnee|2002
Rookverbod in de kroeg|Asbakken van tafel|ging het verbod in|2008
Koning Willem-Alexander|Hij komt op de troon|werd hij koning|2013
Koningsdag|De eerste keer|was de allereerste Koningsdag|2014
Vliegramp MH17|Boven Oekraïne|was de ramp|2014
Avondklok|Tijdens corona|moesten we 's avonds binnenblijven|2021`,
Wereld: `
Pompeï|De vulkaan barst uit|werd de stad bedolven door de vulkaan|79
Columbus|Hij komt aan in Amerika|kwam hij aan in Amerika|1492
Franse Revolutie|Het volk komt in opstand|begon de revolutie|1789
Napoleon|Hij verliest bij Waterloo|verloor hij de slag bij Waterloo|1815
Vrijheidsbeeld|Het staat in New York|werd het beeld onthuld in New York|1886
Eiffeltoren|De toren gaat open|ging de toren open|1889
Ondergang van de Titanic|Tegen een ijsberg|zonk het schip|1912
Eerste Wereldoorlog|Het begin|begon de oorlog|1914
Tweede Wereldoorlog|Het begin|begon de oorlog|1939
Dagboek van Anne Frank|Ze begint met schrijven|begon ze met schrijven|1942
D-Day|De landing op de stranden|was de landing in Normandië|1944
Atoombom|Op Hiroshima|viel de bom op Hiroshima|1945
Bikini|Het badpak komt op de markt|kwam de bikini op de markt|1946
Mount Everest|Voor het eerst op de top|bereikten mensen voor het eerst de top|1953
Disneyland|Het eerste park, in Amerika|ging het eerste park open in Amerika|1955
Songfestival|De eerste keer|was het allereerste songfestival|1956
Berlijnse Muur|Begin van de bouw|begon de bouw van de muur|1961
Moord op president Kennedy|In een open auto|werd hij vermoord|1963
Nutella|Eerste pot|werd de eerste pot verkocht|1964
Maanlanding|Eerste mens op de maan|stond de eerste mens op de maan|1969
Kinder Surprise|Eerste verrassingsei|kwam het eerste ei uit|1974
Red Bull|Eerste blikje|werd het eerste blikje verkocht|1987
Magnum|Het eerste ijsje|kwam het eerste ijsje uit|1989
Val van de Berlijnse Muur|De grens gaat open|ging de grens open|1989
Nelson Mandela|Hij komt vrij|kwam hij vrij uit de gevangenis|1990
Disneyland Parijs|Het park gaat open|ging het park open|1992
Kanaaltunnel|Met de trein naar Engeland|ging de tunnel open|1994
Prinses Diana|Ongeluk in Parijs|kreeg ze het dodelijke ongeluk|1997
Twin Towers|De aanslag in New York|was de aanslag|2001
Tsunami in Azië|Op tweede kerstdag|was de ramp|2004
Barack Obama|Hij wint de verkiezingen|won hij voor het eerst de verkiezingen|2008
Donald Trump|Hij wint voor het eerst de verkiezingen|won hij voor het eerst de verkiezingen|2016
Brexit|De Britten stemmen|stemden de Britten voor vertrek|2016
Brand in de Notre-Dame|De kerk in Parijs|stond de kerk in brand|2019
Corona|De eerste lockdown|was de eerste lockdown in Nederland|2020
Oorlog in Oekraïne|De grote aanval van Rusland|begon de grote aanval van Rusland|2022
Koningin Elizabeth|Ze overlijdt|overleed ze|2022`,
"Techniek en games": `
Telefoon|De uitvinding|kreeg Bell het patent op de telefoon|1876
Coca-Cola|Eerste verkoop|werd het eerste glas verkocht|1886
Vliegtuig|Eerste vlucht|was de eerste vlucht met een motor|1903
Mens in de ruimte|Voor het eerst|ging de eerste mens de ruimte in|1961
E-mail|De eerste|werd de eerste e-mail verstuurd|1971
Rubiks kubus|De uitvinding|werd dit uitgevonden|1974
Apple|Het bedrijf begint|werd het bedrijf opgericht|1976
Walkman|Muziek voor onderweg|kwam de eerste uit|1979
Pac-Man|Het spel komt uit|kwam het spel uit|1980
Donkey Kong|Het eerste spel|kwam het eerste spel uit|1981
Cd|Eerste in de winkel|lag de eerste in de winkel|1982
Tetris|Het spel is bedacht|werd het spel bedacht|1984
Super Mario|Het spel voor de NES|kwam Super Mario Bros. uit|1985
Game Boy|De eerste|kwam de eerste uit|1989
Sonic|Het eerste spel|kwam het eerste spel uit|1991
Sms|Het eerste berichtje|werd het eerste berichtje verstuurd|1992
Mario Kart|Het eerste spel|kwam het eerste spel uit|1992
PlayStation|De eerste, in Japan|kwam de eerste uit in Japan|1994
Schaap Dolly|Eerste gekloonde schaap|werd het schaap geboren|1996
Google|Het bedrijf begint|werd het bedrijf opgericht|1998
Marktplaats|De website begint|kwam de website online|1999
De Sims|Het eerste spel|kwam het eerste spel uit|2000
iPod|De eerste|kwam de eerste uit|2001
Wikipedia|De website begint|kwam de website online|2001
Senseo|Koffie met pads|kwam het apparaat uit|2001
Xbox|De eerste|kwam de eerste uit|2001
Facebook|De website begint|kwam de website online|2004
Hyves|De website begint|kwam de website online|2004
YouTube|De website begint|kwam de website online|2005
Google Maps|De kaart komt online|kwam de kaart online|2005
Wii|Spelen met een zwaaiende arm|kwam de spelcomputer uit|2006
Twitter|De website begint|kwam de website online|2006
iPhone|De eerste|kwam de eerste uit|2007
Spotify|De app begint|kwam de app uit|2008
WhatsApp|De app begint|kwam de app uit|2009
Angry Birds|Het spel komt uit|kwam het spel uit|2009
iPad|De eerste|kwam de eerste uit|2010
Instagram|De app begint|kwam de app uit|2010
Airfryer|De eerste|kwam de eerste uit|2010
Snapchat|De app begint|kwam de app uit|2011
Minecraft|De officiële versie|kwam de officiële versie uit|2011
Candy Crush|Het spel komt uit|kwam het spel uit|2012
Netflix|Het begint in Nederland|kwam het naar Nederland|2013
Apple Watch|De eerste|kwam de eerste uit|2015
Tikkie|De app begint|kwam de app uit|2016
Fortnite|Het spel komt uit|kwam het spel uit|2017
Nintendo Switch|De eerste|kwam de eerste uit|2017
ChatGPT|Voor iedereen te gebruiken|kon iedereen het voor het eerst gebruiken|2022`,
Sport: `
Olympische Spelen|De eerste van deze tijd, in Athene|waren de eerste moderne Spelen|1896
Tour de France|De eerste keer|was de allereerste Tour|1903
Olympische Spelen in Amsterdam|De enige keer in Nederland|waren de Spelen in Amsterdam|1928
WK voetbal|De eerste keer|was het allereerste WK|1930
Johan Cruijff|Hij gaat van Ajax naar Barcelona|ging hij van Ajax naar Barcelona|1973
Verloren WK-finale tegen Duitsland|Met Johan Cruijff|was deze finale|1974
Joop Zoetemelk|Hij wint de Tour de France|won hij de Tour de France|1980
Hand van God|Handsbal van Maradona|scoorde Maradona met zijn hand|1986
Marco van Basten|Nederland wint het EK voetbal|won hij met Oranje het EK|1988
Ajax wint de Champions League|Goal van Kluivert|won Ajax deze beker|1995
Richard Krajicek|Hij wint Wimbledon|won hij Wimbledon|1996
Mike Tyson|Hij bijt in een oor|beet hij in het oor van Holyfield|1997
Raymond van Barneveld|Eerste keer wereldkampioen darts|werd hij voor het eerst wereldkampioen|1998
Pieter van den Hoogenband|Eerste gouden medaille|won hij zijn eerste olympische goud|2000
Kopstoot van Zidane|In de WK-finale|gaf hij de kopstoot|2006
Usain Bolt|Zijn wereldrecord op de 100 meter|liep hij zijn wereldrecord op de 100 meter|2009
Sven Kramer|Hij kiest de verkeerde baan|koos hij op de Spelen de verkeerde baan|2010
Verloren WK-finale tegen Spanje|De teen van Casillas|was deze finale|2010
Epke Zonderland|Goud aan de rekstok|won hij olympisch goud|2012
Zweefduik van Robin van Persie|Kopbal tegen Spanje|maakte hij deze goal|2014
Dafne Schippers|Eerste keer wereldkampioen 200 meter|werd ze voor het eerst wereldkampioen|2015
Tom Dumoulin|Hij wint de Giro|won hij de Giro|2017
Leeuwinnen|Ze winnen het EK|wonnen ze het EK|2017
Mathieu van der Poel|Hij wint de Amstel Gold Race|won hij voor het eerst de Amstel Gold Race|2019
Max Verstappen|Eerste keer wereldkampioen|werd hij voor het eerst wereldkampioen|2021
Formule 1 in Zandvoort|Het is terug|kwam de race terug|2021
Lionel Messi|Hij wordt wereldkampioen|werd hij wereldkampioen|2022
Luke Littler|Eerste keer wereldkampioen darts|werd hij voor het eerst wereldkampioen|2025`
};

const MOEILIJK = {
"Film en tv": `
Casablanca|Film met Humphrey Bogart|kwam de film uit|1942
The Wizard of Oz|Film met de gele weg|kwam de film uit|1939
Psycho|Film van Hitchcock|kwam de film uit|1960
The Sound of Music|Film over de zingende familie|kwam de film uit|1965
The Godfather|Eerste maffiafilm in de reeks|kwam de eerste film uit|1972
Turks fruit|Film met Rutger Hauer|kwam de film uit|1973
Rocky|De eerste boksfilm|kwam de eerste film uit|1976
Soldaat van Oranje|Film van Paul Verhoeven|kwam de film uit|1977
Alien|De eerste film|kwam de eerste film uit|1979
The Shining|Film in een verlaten hotel|kwam de film uit|1980
Scarface|Film met Al Pacino|kwam de film uit|1983
The Terminator|De eerste film|kwam de eerste film uit|1984
Die Hard|De eerste film|kwam de eerste film uit|1988
Lingo|Eerste uitzending in Nederland|was de eerste uitzending in Nederland|1989
Pretty Woman|Film met Julia Roberts|kwam de film uit|1990
The Silence of the Lambs|Film met Hannibal Lecter|kwam de film uit|1991
Schindler's List|Film over de Holocaust|kwam de film uit|1993
Pulp Fiction|Film van Quentin Tarantino|kwam de film uit|1994
The Shawshank Redemption|Film over een gevangenis|kwam de film uit|1994
Baantjer|Start van de serie|begon de serie|1995
Braveheart|Film met Mel Gibson|kwam de film uit|1995
Karakter|Nederlandse Oscarwinnaar|kwam de film uit|1997
Saving Private Ryan|Oorlogsfilm met Tom Hanks|kwam de film uit|1998
The Matrix|De eerste film|kwam de eerste film uit|1999
The Sixth Sense|Film met Bruce Willis|kwam de film uit|1999
Gladiator|De eerste film|kwam de eerste film uit|2000
The Lord of the Rings|Eerste film van de trilogie|kwam de eerste film uit|2001
Gooische Vrouwen|Start van de serie|begon de serie|2005
Zwartboek|Film met Carice van Houten|kwam de film uit|2006
Flikken Maastricht|Start van de serie|begon de serie|2007
Breaking Bad|Start van de serie|begon de serie|2008
Inception|Film over dromen|kwam de film uit|2010
New Kids Turbo|Film uit Maaskantje|kwam de film uit|2010
The Wolf of Wall Street|Film met Leonardo DiCaprio|kwam de film uit|2013
Interstellar|Film over de ruimte|kwam de film uit|2014
La casa de papel|Start van de serie|begon de serie|2017
Joker|Film met Joaquin Phoenix|kwam deze film uit|2019
Parasite|Zuid-Koreaanse Oscarwinnaar|kwam de film uit|2019
Oppenheimer|Film over de atoombom|kwam de film uit|2023`,
"Speelgoed en strips": `
Batman|Eerste strip|verscheen de eerste strip|1939
De Kleine Prins|Boek van Saint-Exupéry|verscheen het boek|1943
Donald Duck-weekblad|Eerste nummer in Nederland|verscheen het eerste Nederlandse nummer|1952
In de ban van de ring|Eerste deel van het boek|verscheen het eerste deel|1954
Sjakie en de chocoladefabriek|Boek van Roald Dahl|verscheen het boek|1964
Rupsje Nooitgenoeg|Prentenboek|verscheen het boek|1969
Matilda|Boek van Roald Dahl|verscheen het boek|1988
Harry Potter-boek|Het allereerste deel|verscheen het eerste boek|1997`,
Nederland: `
Lof der Zotheid|Boek van Erasmus|verscheen het boek|1511
Beeldenstorm|Kerken worden vernield|was de Beeldenstorm|1566
Leidens ontzet|Haring en wittebrood|werd Leiden bevrijd|1574
Moord op Willem van Oranje|In Delft|werd hij vermoord|1584
Slag bij Nieuwpoort|Maurits verslaat de Spanjaarden|was de slag|1600
VOC|Handelscompagnie|werd de VOC opgericht|1602
Tulpenmanie|Eerste beursbubbel|stortten de tulpenprijzen in|1637
Vrede van Münster|Einde van de Tachtigjarige Oorlog|werd de vrede gesloten|1648
Rampjaar|Redeloos, radeloos, reddeloos|was het Rampjaar|1672
Grondwet van Thorbecke|Minder macht voor de koning|kwam deze grondwet er|1848
Keti Koti|Afschaffing van de slavernij|schafte Nederland de slavernij in Suriname af|1863
Kinderwetje van Van Houten|Verbod op werk in fabrieken|kwam deze wet er|1874
Koningin Wilhelmina|Inhuldiging op haar achttiende|werd ze ingehuldigd|1898
Nijmeegse Vierdaagse|Eerste wandelmars|was de eerste Vierdaagse|1909
Vrouwenkiesrecht|Wet in Nederland|kregen vrouwen in Nederland kiesrecht|1919
Bombardement op Rotterdam|Duitse aanval|was het bombardement|1940
Hongerwinter|Bloembollen eten|begon de Hongerwinter|1944
Koningin Juliana|Opvolger van Wilhelmina|werd ze koningin|1948
Onafhankelijkheid van Indonesië|Nederland erkent het land|erkende Nederland de onafhankelijkheid|1949
AOW|Van Willem Drees|ging de AOW in|1957
Aardgas in Slochteren|Vondst in Groningen|werd het gas ontdekt|1959
Anne Frank Huis|Opening als museum|ging het museum open|1960
Onafhankelijkheid van Suriname|Los van Nederland|werd Suriname onafhankelijk|1975
Vliegramp van Tenerife|Twee jumbojets botsen|was de ramp|1977
Ontvoering van Freddy Heineken|Met zijn chauffeur|werd hij ontvoerd|1983
ASML|Maker van chipmachines|werd het bedrijf opgericht|1984
Oosterscheldekering|Deel van de Deltawerken|ging de kering open|1986
Flevoland|De twaalfde provincie|werd het een provincie|1986
Bijlmerramp|Vrachtvliegtuig raakt flats|was de ramp|1992
Val van Srebrenica|Met Dutchbat|viel de stad|1995
Cafébrand in Volendam|In de nieuwjaarsnacht|was de brand|2001
Moord op Pim Fortuyn|Op het Mediapark|werd hij vermoord|2002
Moord op Theo van Gogh|In Amsterdam|werd hij vermoord|2004
Aanslag op Koninginnedag|In Apeldoorn|was de aanslag|2009
Rijksmuseum|Heropening na de verbouwing|ging het museum weer open|2013
Noord/Zuidlijn|Metro in Amsterdam|ging de metro rijden|2018`,
Wereld: `
Moord op Julius Caesar|In de senaat van Rome|werd hij vermoord|-44
Val van het West-Romeinse Rijk|Laatste keizer afgezet|viel het rijk|476
Karel de Grote|Keizerskroning in Rome|werd hij tot keizer gekroond|800
Slag bij Hastings|Willem de Veroveraar wint|was de slag|1066
Magna Carta|Koning levert macht in|werd het document getekend|1215
De pest|De Zwarte Dood|bereikte de grote pestgolf Europa|1347
Val van Constantinopel|Nu heet de stad Istanbul|werd de stad veroverd|1453
Maarten Luther|De 95 stellingen|kwam hij met zijn stellingen|1517
Grote brand van Londen|Begon bij een bakker|was de brand|1666
Onafhankelijkheid van Amerika|Los van de Britten|verklaarde Amerika zich onafhankelijk|1776
Afschaffing van slavernij in Amerika|Na de Burgeroorlog|werd de slavernij afgeschaft|1865
Suezkanaal|In Egypte|ging het kanaal open|1869
Russische Revolutie|Lenin grijpt de macht|was de revolutie|1917
Toetanchamon|Vondst van zijn graf|werd zijn graf gevonden|1922
Beurskrach|Op Wall Street|stortte de beurs in|1929
Adolf Hitler|Hij komt aan de macht|kwam hij aan de macht|1933
Hindenburg|Brandende zeppelin|verongelukte de zeppelin|1937
Verenigde Naties|Na de oorlog|werden ze opgericht|1945
Onafhankelijkheid van India|Los van de Britten|werd India onafhankelijk|1947
Oprichting van Israël|Door David Ben-Goerion|werd de staat uitgeroepen|1948
Cubacrisis|Bijna een kernoorlog|was de crisis|1962
Martin Luther King|I have a dream|hield hij deze toespraak|1963
Woodstock|Het beroemde festival|was het eerste festival|1969
Watergate|Nixon stapt op|trad president Nixon af|1974
Vietnamoorlog|Val van Saigon|eindigde de oorlog|1975
Moord op John Lennon|In New York|werd hij vermoord|1980
Live Aid|Concert tegen de honger|was het concert|1985
Tsjernobyl|Kernramp|was de ramp|1986
Golfoorlog|Irak valt Koeweit binnen|viel Irak Koeweit binnen|1990
Einde van de Sovjet-Unie|Gorbatsjov treedt af|viel de Sovjet-Unie uit elkaar|1991
Genocide in Rwanda|In honderd dagen|was de genocide|1994
Kyoto-protocol|Afspraken over het klimaat|werd het gesloten|1997
Saddam Hoessein|Gevonden in een gat|werd hij gevangengenomen|2003
Orkaan Katrina|New Orleans onder water|was de orkaan|2005
Kredietcrisis|Bank Lehman Brothers valt om|ging Lehman Brothers failliet|2008
Osama bin Laden|Gedood in Pakistan|werd hij gedood|2011
Kernramp van Fukushima|In Japan|was de ramp|2011
Aanslag op Charlie Hebdo|In Parijs|was de aanslag|2015
Bestorming van het Capitool|In Washington|was de bestorming|2021`,
"Techniek en games": `
Boekdrukkunst|Bijbel van Gutenberg|was de Gutenbergbijbel af|1455
Stethoscoop|Van dokter Laennec|werd dit uitgevonden|1816
Evolutietheorie|Boek van Charles Darwin|verscheen zijn beroemde boek|1859
Dynamiet|Van Alfred Nobel|kreeg Nobel het patent|1867
Gloeilamp|Van Thomas Edison|liet Edison zijn lamp zien|1879
Röntgenfoto|Van Wilhelm Röntgen|ontdekte Röntgen de straling|1895
T-Ford|Auto van de lopende band|kwam de eerste uit de fabriek|1908
Penicilline|Van Alexander Fleming|werd het ontdekt|1928
Spoetnik|Eerste satelliet|werd de satelliet gelanceerd|1957
Harttransplantatie|Door Christiaan Barnard|was de eerste|1967
Microsoft|Van Bill Gates|werd het bedrijf opgericht|1975
Space Invaders|Schieten op ruimtewezens|kwam het spel uit|1978
Post-it|Geel plakbriefje|kwam het in Amerika in de winkel|1980
Commodore 64|Thuiscomputer|kwam de computer uit|1982
Challenger|Ramp met de spaceshuttle|was de ramp|1986
Zelda|Het eerste spel|kwam het eerste spel uit|1986
Hubble-telescoop|In de ruimte|werd de telescoop gelanceerd|1990
World Wide Web|Eerste website|kwam de eerste website online|1991
Tomb Raider|Het eerste spel|kwam het eerste spel uit|1996
Deep Blue|Schaakcomputer|versloeg de computer Garri Kasparov|1997
Viagra|Het blauwe pilletje|kwam het op de markt|1998
Napster|Gratis muziek delen|kwam het programma uit|1999
Skype|Bellen via internet|kwam het programma uit|2003
World of Warcraft|Het online spel|kwam het spel uit|2004
Bitcoin|De eerste munten|werden de eerste munten gemaakt|2009
Boson van Higgs|Deeltje gevonden bij CERN|werd het deeltje gevonden|2012
Grand Theft Auto V|Het vijfde deel|kwam dit spel uit|2013
Bol.com|De webwinkel|kwam de website online|1999
AirPods|Draadloze oortjes|kwamen de eerste uit|2016
James Webb-telescoop|Opvolger van Hubble|werd de telescoop gelanceerd|2021`,
Sport: `
Jesse Owens|Vier keer goud in Berlijn|won hij vier keer goud|1936
Fanny Blankers-Koen|Vier keer goud in Londen|won ze vier keer goud|1948
Anton Geesink|Judogoud in Tokio|won hij olympisch goud|1964
Jan Janssen|Eerste Nederlandse Tourwinnaar|won hij de Tour|1968
Feyenoord wint de Europacup I|Als eerste Nederlandse club|won Feyenoord de beker|1970
Ard Schenk|Drie keer goud in Sapporo|won hij drie keer goud|1972
Gijzeling op de Spelen|In München|was de gijzeling|1972
Rumble in the Jungle|Ali tegen Foreman|was het gevecht|1974
Björn Borg|Eerste Wimbledontitel|won hij voor het eerst Wimbledon|1976
Verloren WK-finale tegen Argentinië|Rensenbrink raakt de paal|was deze finale|1978
Evert van Benthem|Zijn eerste Elfstedentocht|won hij voor het eerst|1985
PSV wint de Europacup I|Strafschoppen tegen Benfica|won PSV de beker|1988
Yvonne van Gennip|Drie keer goud in Calgary|won ze drie keer goud|1988
Dream Team|Basketbal in Barcelona|won dit team goud|1992
Ayrton Senna|Ongeluk op Imola|verongelukte hij|1994
Bettine Vriesekoop|Eerste Europese titel|werd ze voor het eerst Europees kampioen|1982
Leontien van Moorsel|Drie keer goud in Sydney|won ze drie keer goud|2000
Griekenland wint het EK|Verrassing in Portugal|won Griekenland het EK|2004
Michael Phelps|Acht keer goud in Peking|won hij acht keer goud|2008
AZ kampioen|Met trainer Louis van Gaal|werd AZ met Van Gaal kampioen|2009
FC Twente kampioen|Met trainer Steve McClaren|werd de club voor het eerst kampioen|2010
Nicolien Sauerbreij|Goud op het snowboard|won ze olympisch goud|2010
Lance Armstrong|Zijn Tourzeges worden afgepakt|raakte hij zijn zeges kwijt|2012
Brazilië verliest met 7-1|Van Duitsland|was deze wedstrijd|2014
Leicester City kampioen|Verrassing in Engeland|werd de club kampioen|2016
Feyenoord kampioen met Dirk Kuijt|Hij scoort drie keer|werd Feyenoord met Kuijt kampioen|2017
Ajax tegen Tottenham|Verloren halve finale|was deze wedstrijd|2019
Annemiek van Vleuten|Goud op de tijdrit|won ze olympisch goud|2021`
};
