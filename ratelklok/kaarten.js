// Woordkaarten voor Ratelklok. Eén kaart per regel: begrip | toelichting | jaartal
// Kies begrippen die bijna iedereen kent. Zet het jaartal nooit in het begrip of de toelichting.
const KAARTEN = {
"Film en tv": `
Sneeuwwitje|De tekenfilm van Disney|1937
Bambi|De tekenfilm van Disney|1942
Assepoester|De tekenfilm van Disney|1950
Peter Pan|De tekenfilm van Disney|1953
James Bond|De eerste film|1962
Mary Poppins|De film met de vliegende paraplu|1964
Jungle Boek|De tekenfilm van Disney|1967
De Fabeltjeskrant|Eerste uitzending|1968
Jaws|De film met de haai|1975
Sesamstraat|Eerste uitzending in Nederland|1976
Star Wars|De eerste film|1977
Grease|De film|1978
Bassie en Adriaan|Eerste serie op tv|1978
Superman|De film met Christopher Reeve|1978
Jeugdjournaal|Eerste uitzending|1981
E.T.|De film over het ruimtewezentje|1982
Ghostbusters|De eerste film|1984
Back to the Future|De eerste film|1985
Top Gun|De eerste film|1986
Flodder|De eerste film|1986
Dirty Dancing|De film|1987
Het Klokhuis|Eerste uitzending|1988
The Simpsons|Start van de serie|1989
De Kleine Zeemeermin|De tekenfilm van Disney|1989
Home Alone|De eerste film|1990
Goede tijden, slechte tijden|Eerste aflevering|1990
Belle en het Beest|De tekenfilm van Disney|1991
Aladdin|De tekenfilm van Disney|1992
Jurassic Park|De eerste film|1993
De Leeuwenkoning|De tekenfilm van Disney|1994
Forrest Gump|De film met Tom Hanks|1994
Friends|Start van de serie|1994
Toy Story|De eerste film|1995
Titanic|De film|1997
Teletubbies|Start van de serie|1997
SpongeBob|Start van de serie|1999
Big Brother|Eerste seizoen, in Nederland|1999
Wie is de Mol?|Eerste seizoen|1999
Expeditie Robinson|Eerste seizoen|2000
Shrek|De eerste film|2001
Harry Potter|De eerste film|2001
Sinterklaasjournaal|Eerste uitzending|2001
Idols|Eerste seizoen in Nederland|2002
Finding Nemo|De film over het clownsvisje|2003
Pirates of the Caribbean|De eerste film|2003
Boer zoekt Vrouw|Eerste seizoen|2004
Cars|De eerste film|2006
Ratatouille|De film over de kokende rat|2007
Avatar|De eerste film|2009
The Voice of Holland|Eerste seizoen|2010
Minions|Ze doen voor het eerst mee in een film|2010
Game of Thrones|Start van de serie|2011
Frozen|De eerste film|2013
Heel Holland Bakt|Eerste seizoen|2013
Stranger Things|Eerste seizoen|2016
De Luizenmoeder|Eerste seizoen|2018
Squid Game|Eerste seizoen|2021
De Verraders|Eerste seizoen in Nederland|2021
Barbie|De film met echte acteurs|2023`,
"Speelgoed en strips": `
Teddybeer|De eerste knuffels|1902
Mickey Mouse|Eerste tekenfilm|1928
Kuifje|Eerste strip|1929
Donald Duck|Eerste tekenfilm|1934
Monopoly|Het bordspel komt uit|1935
Pippi Langkous|Eerste boek|1945
Suske en Wiske|Eerste strip|1945
Jip en Janneke|Eerste verhaal in de krant|1952
Nijntje|Eerste boekje|1955
Smurfen|Eerste keer in een strip|1958
Legosteentje|De noppensteen van nu|1958
Barbiepop|Eerste verkoop|1959
Asterix en Obelix|Eerste strip|1959
Spider-Man|Eerste strip|1962
Twister|Het spel met de gekleurde stippen|1966
Uno|Het kaartspel|1971
Pluk van de Petteflet|Het boek|1971
Playmobil|Eerste poppetjes|1974
Hello Kitty|Het witte poesje|1974
Garfield|Eerste strip|1978
Flippo's|Rage bij de zakken chips|1995
Kolonisten van Catan|Het bordspel|1995
Tamagotchi|Het eerste digitale huisdier|1996
Furby|Pratend knuffeldier|1998
K3|De meidengroep begint|1998
Ice Bucket Challenge|Rage met een emmer ijswater|2014
Pokémon Go|Iedereen buiten op zoek|2016
Fidget spinner|Rage op school|2017`,
Nederland: `
De Nachtwacht|Rembrandt maakt het schilderij af|1642
Artis|De dierentuin gaat open|1838
Trein|Eerste rit in Nederland|1839
Albert Heijn|Eerste winkel|1887
Het oor van Van Gogh|Hij snijdt het af|1888
Philips|Het bedrijf begint|1891
Ajax|De club wordt opgericht|1900
Feyenoord|De club wordt opgericht|1908
PSV|De club wordt opgericht|1913
KLM|Het bedrijf begint|1919
HEMA|Eerste winkel|1926
Afsluitdijk|De dijk is dicht|1932
Bevrijdingsdag|Nederland is weer vrij|1945
Televisie|Eerste uitzending in Nederland|1951
Efteling|Het park gaat open|1952
Madurodam|Het park gaat open|1952
Watersnoodramp|Zeeland loopt onder|1953
Euromast|De toren gaat open|1960
Pinkpop|Eerste festival|1970
McDonald's|Eerste in Nederland|1971
Autoloze zondag|Fietsen op de snelweg|1973
Koningin Beatrix|Ze komt op de troon|1980
Python|De achtbaan in de Efteling|1981
Droomvlucht|De attractie in de Efteling|1993
Lowlands|Eerste festival met deze naam|1993
Erasmusbrug|De brug gaat open|1996
Elfstedentocht|De laatste keer|1997
Vuurwerkramp in Enschede|Een wijk is verwoest|2000
Homohuwelijk|Voor het eerst ter wereld|2001
Bruiloft van Máxima|Met een traan|2002
Afscheid van de gulden|We betalen met de euro|2002
Rookverbod in de kroeg|Asbakken van tafel|2008
Koning Willem-Alexander|Hij komt op de troon|2013
Koningsdag|De eerste keer|2014
Vliegramp MH17|Boven Oekraïne|2014
Avondklok|Tijdens corona|2021`,
Wereld: `
Pompeï|De vulkaan barst uit|79
Columbus|Hij komt aan in Amerika|1492
Franse Revolutie|Het volk komt in opstand|1789
Napoleon|Hij verliest bij Waterloo|1815
Vrijheidsbeeld|Het staat in New York|1886
Eiffeltoren|De toren gaat open|1889
Ondergang van de Titanic|Tegen een ijsberg|1912
Eerste Wereldoorlog|Het begin|1914
Tweede Wereldoorlog|Het begin|1939
Dagboek van Anne Frank|Ze begint met schrijven|1942
D-Day|De landing op de stranden|1944
Atoombom|Op Hiroshima|1945
Bikini|Het badpak komt op de markt|1946
Mount Everest|Voor het eerst op de top|1953
Disneyland|Het eerste park, in Amerika|1955
Songfestival|De eerste keer|1956
Berlijnse Muur|Begin van de bouw|1961
Moord op president Kennedy|In een open auto|1963
Nutella|Eerste pot|1964
Maanlanding|Eerste mens op de maan|1969
Kinder Surprise|Eerste verrassingsei|1974
Red Bull|Eerste blikje|1987
Magnum|Het eerste ijsje|1989
Val van de Berlijnse Muur|De grens gaat open|1989
Nelson Mandela|Hij komt vrij|1990
Disneyland Parijs|Het park gaat open|1992
Kanaaltunnel|Met de trein naar Engeland|1994
Prinses Diana|Ongeluk in Parijs|1997
Twin Towers|De aanslag in New York|2001
Tsunami in Azië|Op tweede kerstdag|2004
Barack Obama|Hij wint de verkiezingen|2008
Donald Trump|Hij wint voor het eerst de verkiezingen|2016
Brexit|De Britten stemmen|2016
Brand in de Notre-Dame|De kerk in Parijs|2019
Corona|De eerste lockdown|2020
Oorlog in Oekraïne|De grote aanval van Rusland|2022
Koningin Elizabeth|Ze overlijdt|2022`,
"Techniek en games": `
Telefoon|De uitvinding|1876
Coca-Cola|Eerste verkoop|1886
Vliegtuig|Eerste vlucht|1903
Mens in de ruimte|Voor het eerst|1961
E-mail|De eerste|1971
Rubiks kubus|De uitvinding|1974
Apple|Het bedrijf begint|1976
Walkman|Muziek voor onderweg|1979
Pac-Man|Het spel komt uit|1980
Donkey Kong|Het eerste spel|1981
Cd|Eerste in de winkel|1982
Tetris|Het spel is bedacht|1984
Super Mario|Het spel voor de NES|1985
Game Boy|De eerste|1989
Sonic|Het eerste spel|1991
Sms|Het eerste berichtje|1992
Mario Kart|Het eerste spel|1992
PlayStation|De eerste, in Japan|1994
Schaap Dolly|Eerste gekloonde schaap|1996
Google|Het bedrijf begint|1998
Marktplaats|De website begint|1999
De Sims|Het eerste spel|2000
iPod|De eerste|2001
Wikipedia|De website begint|2001
Senseo|Koffie met pads|2001
Xbox|De eerste|2001
Facebook|De website begint|2004
Hyves|De website begint|2004
YouTube|De website begint|2005
Google Maps|De kaart komt online|2005
Wii|Spelen met een zwaaiende arm|2006
Twitter|De website begint|2006
iPhone|De eerste|2007
Spotify|De app begint|2008
WhatsApp|De app begint|2009
Angry Birds|Het spel komt uit|2009
iPad|De eerste|2010
Instagram|De app begint|2010
Airfryer|De eerste|2010
Snapchat|De app begint|2011
Minecraft|De officiële versie|2011
Candy Crush|Het spel komt uit|2012
Netflix|Het begint in Nederland|2013
Apple Watch|De eerste|2015
Tikkie|De app begint|2016
Fortnite|Het spel komt uit|2017
Nintendo Switch|De eerste|2017
ChatGPT|Voor iedereen te gebruiken|2022`,
Sport: `
Olympische Spelen|De eerste van deze tijd, in Athene|1896
Tour de France|De eerste keer|1903
Olympische Spelen in Amsterdam|De enige keer in Nederland|1928
WK voetbal|De eerste keer|1930
Johan Cruijff|Hij gaat van Ajax naar Barcelona|1973
Verloren WK-finale tegen Duitsland|Met Johan Cruijff|1974
Joop Zoetemelk|Hij wint de Tour de France|1980
Hand van God|Handsbal van Maradona|1986
Marco van Basten|Nederland wint het EK voetbal|1988
Ajax wint de Champions League|Goal van Kluivert|1995
Richard Krajicek|Hij wint Wimbledon|1996
Mike Tyson|Hij bijt in een oor|1997
Raymond van Barneveld|Eerste keer wereldkampioen darts|1998
Pieter van den Hoogenband|Eerste gouden medaille|2000
Kopstoot van Zidane|In de WK-finale|2006
Usain Bolt|Zijn wereldrecord op de 100 meter|2009
Sven Kramer|Hij kiest de verkeerde baan|2010
Verloren WK-finale tegen Spanje|De teen van Casillas|2010
Epke Zonderland|Goud aan de rekstok|2012
Zweefduik van Robin van Persie|Kopbal tegen Spanje|2014
Dafne Schippers|Eerste keer wereldkampioen 200 meter|2015
Tom Dumoulin|Hij wint de Giro|2017
Leeuwinnen|Ze winnen het EK|2017
Mathieu van der Poel|Hij wint de Amstel Gold Race|2019
Max Verstappen|Eerste keer wereldkampioen|2021
Formule 1 in Zandvoort|Het is terug|2021
Lionel Messi|Hij wordt wereldkampioen|2022
Luke Littler|Eerste keer wereldkampioen darts|2025`
};
