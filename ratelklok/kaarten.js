// Kaarten voor Ratelklok. Eén kaart per regel: begrip | toelichting | jaartal
// Zet het jaartal nooit in het begrip of de toelichting: die zijn zichtbaar tijdens het leggen.
// Jaren voor Christus schrijf je met een min, bijvoorbeeld -44.
const KAARTEN = {
Muziek: `
Jailhouse Rock|Elvis Presley|1957
Johnny B. Goode|Chuck Berry|1958
Yesterday|The Beatles|1965
(I Can't Get No) Satisfaction|The Rolling Stones|1965
Yellow Submarine|The Beatles|1966
Paint It Black|The Rolling Stones|1966
Respect|Aretha Franklin|1967
Hey Jude|The Beatles|1968
Born to Be Wild|Steppenwolf|1968
Venus|Shocking Blue|1969
Imagine|John Lennon|1971
Stairway to Heaven|Led Zeppelin|1971
Radar Love|Golden Earring|1973
Waterloo|ABBA|1974
Bohemian Rhapsody|Queen|1975
Mamma Mia|ABBA|1975
Ding-a-dong|Teach-In|1975
Malle Babbe|Rob de Nijs|1975
Dancing Queen|ABBA|1976
Stayin' Alive|Bee Gees|1977
't Smurfenlied|Vader Abraham|1977
Y.M.C.A.|Village People|1978
I Will Survive|Gloria Gaynor|1978
Another Brick in the Wall|Pink Floyd|1979
De Vogeltjesdans|De Electronica's|1980
Zij gelooft in mij|André Hazes|1981
Eye of the Tiger|Survivor|1982
Africa|Toto|1982
Is dit alles|Doe Maar|1982
Sweet Dreams|Eurythmics|1983
Girls Just Want to Have Fun|Cyndi Lauper|1983
Stiekem gedanst|Toontje Lager|1983
Wake Me Up Before You Go-Go|Wham!|1984
Last Christmas|Wham!|1984
Like a Virgin|Madonna|1984
Purple Rain|Prince|1984
The Final Countdown|Europe|1986
Livin' on a Prayer|Bon Jovi|1986
Bad|Michael Jackson|1987
Never Gonna Give You Up|Rick Astley|1987
Smells Like Teen Spirit|Nirvana|1991
Losing My Religion|R.E.M.|1991
Black or White|Michael Jackson|1991
Zombie|The Cranberries|1994
All I Want for Christmas Is You|Mariah Carey|1994
Dromen zijn bedrog|Marco Borsato|1994
Wonderwall|Oasis|1995
Het is een nacht|Guus Meeuwis & Vagant|1995
Wannabe|Spice Girls|1996
15 miljoen mensen|Fluitsma & Van Tijn|1996
Banger hart|Rob de Nijs|1996
Kedeng kedeng|Guus Meeuwis & Vagant|1996
Barbie Girl|Aqua|1997
My Heart Will Go On|Céline Dion|1997
...Baby One More Time|Britney Spears|1998
I Want It That Way|Backstreet Boys|1999
Lose Yourself|Eminem|2002
Bloed, zweet en tranen|André Hazes|2002
Crazy in Love|Beyoncé & Jay-Z|2003
Seven Nation Army|The White Stripes|2003
Hey Ya!|OutKast|2003
Het land van...|Lange Frans & Baas B|2005
Rood|Marco Borsato|2006
Umbrella|Rihanna|2007
Viva la Vida|Coldplay|2008
Poker Face|Lady Gaga|2008
Single Ladies|Beyoncé|2008
Rolling in the Deep|Adele|2010
Ik neem je mee|Gers Pardoel|2011
Call Me Maybe|Carly Rae Jepsen|2011
Gangnam Style|Psy|2012
Happy|Pharrell Williams|2013
Wake Me Up|Avicii|2013
Get Lucky|Daft Punk|2013
Uptown Funk|Mark Ronson & Bruno Mars|2014
Shake It Off|Taylor Swift|2014
Hello|Adele|2015
Links rechts|Snollebollekes|2015
Drank & drugs|Lil' Kleine & Ronnie Flex|2015
Shape of You|Ed Sheeran|2017
Despacito|Luis Fonsi & Daddy Yankee|2017
Zoutelande|BLØF & Geike Arnaert|2017
Arcade|Duncan Laurence|2019
Dance Monkey|Tones and I|2019
Bad Guy|Billie Eilish|2019
Blinding Lights|The Weeknd|2019
As It Was|Harry Styles|2022
Flowers|Miley Cyrus|2023
Europapa|Joost Klein|2024
Espresso|Sabrina Carpenter|2024
APT.|Rosé & Bruno Mars|2024`,
"Film en tv": `
Sneeuwwitje en de zeven dwergen|Eerste lange tekenfilm van Disney|1937
The Wizard of Oz|Film met Judy Garland|1939
Casablanca|Film met Humphrey Bogart|1942
Bambi|Disneyfilm|1942
Assepoester|Disneyfilm|1950
Psycho|Film van Hitchcock|1960
De eerste James Bond-film|Dr. No, met Sean Connery|1962
The Sound of Music|Film met Julie Andrews|1965
Jungle Boek|Tekenfilm van Disney|1967
De Fabeltjeskrant|Eerste uitzending|1968
The Godfather|Film met Marlon Brando|1972
Turks fruit|Film met Rutger Hauer|1973
Jaws|Film van Steven Spielberg|1975
Rocky|Eerste film, met Sylvester Stallone|1976
Sesamstraat|Eerste Nederlandse uitzending|1976
Star Wars|De allereerste film|1977
Grease|Film met John Travolta|1978
Bassie en Adriaan|Eerste televisieserie|1978
Alien|Film met Sigourney Weaver|1979
The Shining|Film met Jack Nicholson|1980
Jeugdjournaal|Eerste uitzending|1981
E.T.|Film van Steven Spielberg|1982
Ghostbusters|De eerste film|1984
Back to the Future|De eerste film|1985
Top Gun|De eerste film, met Tom Cruise|1986
Flodder|De eerste film|1986
Dirty Dancing|Film met Patrick Swayze|1987
Die Hard|De eerste film, met Bruce Willis|1988
Het Klokhuis|Eerste uitzending|1988
The Simpsons|Start van de serie|1989
Lingo|Eerste Nederlandse uitzending|1989
Home Alone|De eerste film|1990
Pretty Woman|Film met Julia Roberts|1990
Goede tijden, slechte tijden|Eerste aflevering|1990
The Silence of the Lambs|Film met Hannibal Lecter|1991
Jurassic Park|De eerste film|1993
Schindler's List|Film van Steven Spielberg|1993
De Leeuwenkoning|De tekenfilm van Disney|1994
Forrest Gump|Film met Tom Hanks|1994
Pulp Fiction|Film van Quentin Tarantino|1994
Friends|Start van de serie|1994
Toy Story|De eerste film|1995
Baantjer|Start van de serie|1995
Titanic|Film met Leonardo DiCaprio|1997
The Matrix|De eerste film|1999
Big Brother|Eerste seizoen, in Nederland|1999
Wie is de Mol?|Eerste seizoen|1999
Gladiator|De eerste film, met Russell Crowe|2000
Expeditie Robinson|Eerste seizoen|2000
Shrek|De eerste film|2001
Harry Potter en de Steen der Wijzen|De eerste film|2001
The Lord of the Rings|De eerste film van de trilogie|2001
Sinterklaasjournaal|Eerste uitzending|2001
Idols|Eerste Nederlandse seizoen, met Jamai|2002
Finding Nemo|Film van Pixar|2003
Pirates of the Caribbean|De eerste film|2003
Gooische Vrouwen|Start van de serie|2005
Zwartboek|Film met Carice van Houten|2006
Flikken Maastricht|Start van de serie|2007
Breaking Bad|Start van de serie|2008
Avatar|De eerste film van James Cameron|2009
Inception|Film met Leonardo DiCaprio|2010
New Kids Turbo|Film uit Maaskantje|2010
The Voice of Holland|Eerste seizoen|2010
Game of Thrones|Start van de serie|2011
Frozen|De eerste film|2013
The Wolf of Wall Street|Film met Leonardo DiCaprio|2013
Heel Holland Bakt|Eerste seizoen|2013
Stranger Things|Eerste seizoen|2016
La casa de papel|Eerste seizoen|2017
De Luizenmoeder|Eerste seizoen|2018
Joker|Film met Joaquin Phoenix|2019
Parasite|Zuid-Koreaanse Oscarwinnaar|2019
Squid Game|Eerste seizoen|2021
De Verraders|Eerste Nederlandse seizoen|2021
Barbie|Film met Margot Robbie|2023
Oppenheimer|Film met Cillian Murphy|2023
Inside Out 2|Film van Pixar|2024`,
Geschiedenis: `
Moord op Julius Caesar|In de senaat van Rome|-44
Uitbarsting van de Vesuvius|Pompeï wordt bedolven|79
Val van het West-Romeinse Rijk|De laatste keizer wordt afgezet|476
Keizerskroning van Karel de Grote|In Rome|800
Slag bij Hastings|Willem de Veroveraar wint|1066
Magna Carta|De Engelse koning levert macht in|1215
De pest bereikt Europa|De Zwarte Dood|1347
Val van Constantinopel|De Ottomanen veroveren de stad|1453
Columbus bereikt Amerika|Eerste reis|1492
Luther en zijn 95 stellingen|Begin van de Reformatie|1517
Grote brand van Londen|Begon bij een bakker|1666
Onafhankelijkheidsverklaring van Amerika|Los van de Britten|1776
Franse Revolutie|Bestorming van de Bastille|1789
Napoleon wordt keizer|Hij zet zelf de kroon op|1804
Slag bij Waterloo|Definitieve nederlaag van Napoleon|1815
Afschaffing van de slavernij in Amerika|Na de Burgeroorlog|1865
Opening van het Suezkanaal|In Egypte|1869
Vrijheidsbeeld|Onthulling in New York|1886
Eiffeltoren|Opening in Parijs|1889
Ondergang van de Titanic|Na botsing met een ijsberg|1912
Begin van de Eerste Wereldoorlog|Na de moord op Franz Ferdinand|1914
Russische Revolutie|Lenin grijpt de macht|1917
Einde van de Eerste Wereldoorlog|Wapenstilstand|1918
Graf van Toetanchamon|Ontdekking door Howard Carter|1922
Beurskrach van Wall Street|Begin van de Grote Depressie|1929
Hitler komt aan de macht|Hij wordt rijkskanselier|1933
Ramp met de Hindenburg|Zeppelin vliegt in brand|1937
Begin van de Tweede Wereldoorlog|Duitsland valt Polen binnen|1939
Anne Frank begint haar dagboek|In Amsterdam|1942
D-Day|Landing in Normandië|1944
Atoombom op Hiroshima|In Japan|1945
Onafhankelijkheid van India|Los van de Britten|1947
Beklimming van de Mount Everest|Voor het eerst, door Hillary en Norgay|1953
Eerste Eurovisiesongfestival|In Lugano|1956
Bouw van de Berlijnse Muur|Begin van de bouw|1961
Cubacrisis|Bijna een kernoorlog|1962
Moord op John F. Kennedy|In Dallas|1963
'I have a dream'|Toespraak van Martin Luther King|1963
Eerste mens op de maan|Neil Armstrong|1969
Woodstock|Het eerste festival|1969
Aftreden van president Nixon|Na het Watergateschandaal|1974
Einde van de Vietnamoorlog|Val van Saigon|1975
Live Aid|Benefietconcert in Londen en Philadelphia|1985
Kernramp van Tsjernobyl|In de Sovjet-Unie|1986
Val van de Berlijnse Muur|De grens gaat open|1989
Vrijlating van Nelson Mandela|Na 27 jaar cel|1990
Einde van de Sovjet-Unie|Gorbatsjov treedt af|1991
Opening van Disneyland Parijs|Toen nog Euro Disney|1992
Opening van de Kanaaltunnel|Tussen Frankrijk en Engeland|1994
Overlijden van prinses Diana|Ongeluk in Parijs|1997
Aanslag op de Twin Towers|New York|2001
Invoering van de eurobiljetten|Afscheid van de gulden|2002
Tsunami in Azië|Op tweede kerstdag|2004
Barack Obama wordt gekozen|Voor het eerst|2008
Brexitreferendum|De Britten stemmen voor vertrek|2016
Brand in de Notre-Dame|In Parijs|2019
Eerste coronalockdown|Iedereen blijft thuis|2020
Bestorming van het Capitool|In Washington|2021
Russische invasie van Oekraïne|De grootschalige aanval|2022
Overlijden van koningin Elizabeth|Na zeventig jaar op de troon|2022`,
Nederland: `
Lof der Zotheid|Boek van Erasmus verschijnt|1511
Beeldenstorm|Kerken worden vernield|1566
Leidens ontzet|Haring en wittebrood|1574
Moord op Willem van Oranje|In Delft|1584
Slag bij Nieuwpoort|Maurits verslaat de Spanjaarden|1600
Oprichting van de VOC|Handelscompagnie|1602
Tulpenmanie|De prijzen storten in|1637
De Nachtwacht|Rembrandt voltooit het schilderij|1642
Vrede van Münster|Einde van de Tachtigjarige Oorlog|1648
Rampjaar|Redeloos, radeloos, reddeloos|1672
Eerste spoorlijn van Nederland|Amsterdam naar Haarlem|1839
Grondwet van Thorbecke|Minder macht voor de koning|1848
Afschaffing van de slavernij in Suriname|Keti Koti|1863
Kinderwetje van Van Houten|Verbod op fabrieksarbeid|1874
Eerste winkel van Albert Heijn|In Oostzaan|1887
Van Gogh en zijn oor|Hij verwondt zichzelf in Arles|1888
Oprichting van Philips|In Eindhoven|1891
Wilhelmina ingehuldigd|Ze is achttien jaar|1898
Oprichting van Ajax|Voetbalclub|1900
Eerste Vierdaagse|Wandelmars, later in Nijmegen|1909
Oprichting van de KLM|Luchtvaartmaatschappij|1919
Vrouwenkiesrecht|De wet van Marchant|1919
Eerste HEMA|In Amsterdam|1926
Afsluitdijk|Het laatste gat gaat dicht|1932
Bevrijding van Nederland|Einde van de bezetting|1945
Juliana wordt koningin|Opvolger van Wilhelmina|1948
Eerste televisie-uitzending van Nederland|Vanuit Bussum|1951
Opening van de Efteling|In Kaatsheuvel|1952
Watersnoodramp|Vooral Zeeland loopt onder|1953
Nijntje|Eerste boekje van Dick Bruna|1955
Invoering van de AOW|Van Willem Drees|1957
Gasveld van Slochteren|Ontdekking in Groningen|1959
Anne Frank Huis|Opening als museum|1960
Eerste Pinkpop|In Geleen|1970
Eerste McDonald's van Nederland|In Zaandam|1971
Autoloze zondag|Door de oliecrisis|1973
Onafhankelijkheid van Suriname|Eerste president is Ferrier|1975
Vliegramp van Tenerife|Twee jumbojets botsen|1977
Beatrix wordt koningin|Met rellen in Amsterdam|1980
Oprichting van ASML|Maker van chipmachines|1984
Oosterscheldekering|Opening van de stormvloedkering|1986
Flevoland wordt provincie|De twaalfde|1986
Bijlmerramp|Vrachtvliegtuig raakt flats|1992
Erasmusbrug|Opening in Rotterdam|1996
De laatste Elfstedentocht|Gewonnen door Henk Angenent|1997
Vuurwerkramp|In Enschede|2000
Eerste homohuwelijk|Als eerste land ter wereld|2001
Cafébrand in Volendam|In de nieuwjaarsnacht|2001
Moord op Pim Fortuyn|Op het Mediapark|2002
Huwelijk van Willem-Alexander en Máxima|Met een traan|2002
Moord op Theo van Gogh|In Amsterdam|2004
Rookverbod in de horeca|Asbakken van tafel|2008
Aanslag op Koninginnedag|In Apeldoorn|2009
Willem-Alexander wordt koning|Opvolger van Beatrix|2013
Heropening van het Rijksmuseum|Na tien jaar verbouwen|2013
Ramp met de MH17|Neergehaald boven Oekraïne|2014
Noord/Zuidlijn|Opening van de Amsterdamse metro|2018
Songfestival in Rotterdam|Gewonnen door Måneskin|2021`,
"Techniek en games": `
Gutenbergbijbel|Eerste grote gedrukte boek van Europa|1455
Stethoscoop|Uitvinding door René Laennec|1816
On the Origin of Species|Boek van Charles Darwin|1859
Dynamiet|Patent van Alfred Nobel|1867
Telefoon|Patent van Alexander Graham Bell|1876
Gloeilamp van Edison|Eerste geslaagde demonstratie|1879
Coca-Cola|Eerste verkoop, in Atlanta|1886
Röntgenstraling|Ontdekking door Wilhelm Röntgen|1895
Eerste vlucht van de gebroeders Wright|In Kitty Hawk|1903
T-Ford|De eerste rolt uit de fabriek|1908
Penicilline|Ontdekking door Alexander Fleming|1928
Monopoly|Uitgebracht door Parker Brothers|1935
Spoetnik|Eerste satelliet in de ruimte|1957
Legosteentje|Patent op de huidige noppensteen|1958
Barbiepop|Eerste verkoop|1959
Eerste mens in de ruimte|Joeri Gagarin|1961
Eerste harttransplantatie|Christiaan Barnard, Zuid-Afrika|1967
Eerste e-mail|Met het apenstaartje|1971
Rubiks kubus|Uitvinding door Ernő Rubik|1974
Oprichting van Microsoft|Door Bill Gates en Paul Allen|1975
Oprichting van Apple|In een garage in Californië|1976
Walkman|Introductie door Sony|1979
Pac-Man|Eerste speelautomaat|1980
Post-it|Landelijke verkoop in Amerika|1980
Eerste cd in de winkel|Van Philips en Sony|1982
Tetris|Gemaakt door Aleksej Pazjitnov|1984
Super Mario Bros.|Eerste verkoop voor de NES|1985
Ramp met de Challenger|Spaceshuttle explodeert|1986
Game Boy|Introductie door Nintendo|1989
Hubble-telescoop|Lancering|1990
World Wide Web|Eerste website voor het publiek|1991
Eerste sms|Er stond 'Merry Christmas'|1992
PlayStation|De eerste, in Japan|1994
Flippo's|Rage bij de zakken chips|1995
Tamagotchi|Eerste verkoop, in Japan|1996
Schaap Dolly|Eerste gekloonde zoogdier|1996
Pokémon Red en Green|Eerste spellen, in Japan|1996
Oprichting van Google|Door Larry Page en Sergey Brin|1998
Furby|Pratend knuffeldier|1998
Marktplaats|De website gaat online|1999
De Sims|Het eerste spel|2000
Nokia 3310|De onverwoestbare telefoon|2000
iPod|De eerste, van Apple|2001
Senseo|Koffiezetapparaat van Philips en DE|2001
Wikipedia|De website gaat online|2001
Oprichting van Facebook|Door Mark Zuckerberg|2004
Hyves|De website gaat online|2004
World of Warcraft|Eerste verkoop|2004
YouTube|De website gaat online|2005
Wii|Spelcomputer van Nintendo|2006
Twitter|De website gaat online|2006
iPhone|De eerste, van Apple|2007
WhatsApp|Eerste versie|2009
Bitcoin|De eerste munten worden gemaakt|2009
Angry Birds|Eerste verkoop|2009
iPad|De eerste, van Apple|2010
Instagram|Eerste versie|2010
Airfryer|Introductie door Philips|2010
Minecraft|Officiële eerste versie|2011
Candy Crush Saga|Eerste versie|2012
Pokémon Go|Iedereen buiten op zoek|2016
Tikkie|Lancering van de betaalapp|2016
Fortnite|Eerste versie|2017
James Webb-telescoop|Lancering op eerste kerstdag|2021
ChatGPT|Eerste openbare versie|2022`,
Sport: `
Eerste moderne Olympische Spelen|In Athene|1896
Eerste Tour de France|Gewonnen door Maurice Garin|1903
Olympische Spelen in Amsterdam|In het Olympisch Stadion|1928
Eerste WK voetbal|Gewonnen door Uruguay|1930
Jesse Owens wint vier keer goud|Spelen van Berlijn|1936
Fanny Blankers-Koen wint vier keer goud|Spelen van Londen|1948
Anton Geesink wint olympisch goud|Judo in Tokio|1964
Jan Janssen wint de Tour de France|Als eerste Nederlander|1968
Feyenoord wint de Europacup I|Als eerste Nederlandse club|1970
Ard Schenk wint drie keer goud|Schaatsen in Sapporo|1972
Johan Cruijff naar Barcelona|Vertrek bij Ajax|1973
Rumble in the Jungle|Muhammad Ali tegen George Foreman|1974
Verloren WK-finale tegen West-Duitsland|In München|1974
Verloren WK-finale tegen Argentinië|Rensenbrink raakt de paal|1978
Joop Zoetemelk wint de Tour de France|De tweede Nederlander|1980
Hand van God|Doelpunt van Maradona|1986
Nederland wint het EK voetbal|Volley van Marco van Basten|1988
PSV wint de Europacup I|Na strafschoppen tegen Benfica|1988
Yvonne van Gennip wint drie keer goud|Schaatsen in Calgary|1988
Dodelijk ongeluk van Ayrton Senna|Circuit van Imola|1994
Ajax wint de Champions League|Goal van Patrick Kluivert|1995
Richard Krajicek wint Wimbledon|Als eerste Nederlander|1996
Mike Tyson bijt in een oor|Van Evander Holyfield|1997
Eerste wereldtitel van Raymond van Barneveld|Darts|1998
Pieter van den Hoogenband wint goud|Zwemmen in Sydney|2000
Kopstoot van Zidane|In de WK-finale|2006
Michael Phelps wint acht keer goud|Spelen van Peking|2008
Wereldrecord van Usain Bolt|100 meter in 9,58|2009
AZ kampioen met Louis van Gaal|Eredivisie|2009
Verkeerde wissel van Sven Kramer|Spelen van Vancouver|2010
Verloren WK-finale tegen Spanje|Teen van Casillas|2010
FC Twente landskampioen|Voor het eerst|2010
Epke Zonderland wint goud|Rekstok in Londen|2012
Lance Armstrong raakt zijn Tourzeges kwijt|Wegens doping|2012
Zweefduik van Robin van Persie|WK, tegen Spanje|2014
Brazilië verliest met 7-1|WK, van Duitsland|2014
Dafne Schippers wereldkampioen|200 meter in Peking|2015
Leicester City kampioen|Verrassing in de Premier League|2016
Tom Dumoulin wint de Giro|Als eerste Nederlandse man|2017
Leeuwinnen winnen het EK|In Enschede|2017
Feyenoord kampioen met Dirk Kuijt|Na achttien jaar wachten|2017
Ajax verliest van Tottenham|Halve finale, in de laatste seconden|2019
Mathieu van der Poel wint de Amstel Gold Race|Met een bizarre eindsprint|2019
Eerste wereldtitel van Max Verstappen|Laatste ronde in Abu Dhabi|2021
Formule 1 terug in Zandvoort|Na 36 jaar|2021
Lionel Messi wereldkampioen|In Qatar|2022
Mathieu van der Poel wereldkampioen op de weg|In Glasgow|2023
Luke Littler voor het eerst wereldkampioen|Darts, zeventien jaar oud|2025`
};
