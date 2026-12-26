// Personen voor de ronde "Wie ben ik?". Per regel: naam | wie is het | geboortejaar | sterfjaar (leeg als de persoon leeft)
const PERSONEN = {
makkelijk: `
Albert Einstein|Natuurkundige|1879|1955
Vincent van Gogh|Schilder|1853|1890
Rembrandt|Schilder|1606|1669
Anne Frank|Schrijfster van het dagboek|1929|1945
Willem van Oranje|Vader des vaderlands|1533|1584
Napoleon|Keizer van Frankrijk|1769|1821
Leonardo da Vinci|Schilder en uitvinder|1452|1519
Mozart|Componist|1756|1791
Nelson Mandela|President van Zuid-Afrika|1918|2013
Adolf Hitler|Dictator|1889|1945
Koningin Elizabeth|Koningin van Engeland|1926|2022
Prinses Diana|Prinses van Wales|1961|1997
Marilyn Monroe|Actrice|1926|1962
Elvis Presley|Zanger|1935|1977
Michael Jackson|Zanger|1958|2009
Freddie Mercury|Zanger van Queen|1946|1991
Walt Disney|Maker van tekenfilms|1901|1966
Steve Jobs|Baas van Apple|1955|2011
Johan Cruijff|Voetballer|1947|2016
Maradona|Voetballer|1960|2020
Pelé|Voetballer|1940|2022
Muhammad Ali|Bokser|1942|2016
André Hazes|Zanger|1951|2004
Peter R. de Vries|Misdaadverslaggever|1956|2021
Annie M.G. Schmidt|Schrijfster|1911|1995
Dick Bruna|Tekenaar van Nijntje|1927|2017
Avicii|Dj|1989|2018
Amy Winehouse|Zangeres|1983|2011
Charlie Chaplin|Acteur|1889|1977
Koning Willem-Alexander|Koning van Nederland|1967|
Koningin Máxima|Koningin van Nederland|1971|
Prinses Beatrix|Was koningin van Nederland|1938|
Prinses Amalia|Kroonprinses|2003|
Max Verstappen|Coureur|1997|
Lionel Messi|Voetballer|1987|
Cristiano Ronaldo|Voetballer|1985|
Taylor Swift|Zangeres|1989|
Beyoncé|Zangeres|1981|
Madonna|Zangeres|1958|
Lady Gaga|Zangeres|1986|
Justin Bieber|Zanger|1994|
Billie Eilish|Zangeres|2001|
Harry Styles|Zanger|1994|
Adele|Zangeres|1988|
Ed Sheeran|Zanger|1991|
Tom Cruise|Acteur|1962|
Leonardo DiCaprio|Acteur|1974|
Arnold Schwarzenegger|Acteur|1947|
Johnny Depp|Acteur|1963|
Mr. Bean|Acteur Rowan Atkinson|1955|
Elon Musk|Baas van Tesla|1971|
Bill Gates|Oprichter van Microsoft|1955|
Mark Zuckerberg|Oprichter van Facebook|1984|
Barack Obama|President van Amerika|1961|
Donald Trump|President van Amerika|1946|
Vladimir Poetin|President van Rusland|1952|
Koning Charles|Koning van Engeland|1948|
Kim Kardashian|Realityster|1980|
Greta Thunberg|Klimaatactivist|2003|
J.K. Rowling|Schrijfster van Harry Potter|1965|
Marco Borsato|Zanger|1966|
Linda de Mol|Presentatrice|1964|
Arjen Robben|Voetballer|1984|
Virgil van Dijk|Voetballer|1991|
Louis van Gaal|Trainer|1951|
Mark Rutte|Was premier van Nederland|1967|
Geert Wilders|Politicus|1963|
Frans Bauer|Zanger|1973|
Gordon|Zanger en presentator|1968|
Enzo Knol|Vlogger|1993|
Usain Bolt|Sprinter|1986|
David Beckham|Voetballer|1975|`,
moeilijk: `
Cleopatra|Koningin van Egypte|-69|-30
Julius Caesar|Romeinse leider|-100|-44
Christoffel Columbus|Ontdekkingsreiziger|1451|1506
Michelangelo|Kunstenaar|1475|1564
William Shakespeare|Schrijver|1564|1616
Galileo Galilei|Sterrenkundige|1564|1642
Michiel de Ruyter|Zeeheld|1607|1676
Johannes Vermeer|Schilder|1632|1675
Spinoza|Filosoof|1632|1677
Lodewijk XIV|De Zonnekoning|1638|1715
Johann Sebastian Bach|Componist|1685|1750
George Washington|Eerste president van Amerika|1732|1799
Marie Antoinette|Koningin van Frankrijk|1755|1793
Ludwig van Beethoven|Componist|1770|1827
Thorbecke|Politicus|1798|1872
Abraham Lincoln|President van Amerika|1809|1865
Charles Darwin|Bioloog|1809|1882
Karl Marx|Filosoof|1818|1883
Thomas Edison|Uitvinder|1847|1931
Aletta Jacobs|Eerste vrouwelijke arts van Nederland|1854|1929
Nikola Tesla|Uitvinder|1856|1943
Sigmund Freud|Psychiater|1856|1939
Marie Curie|Natuurkundige|1867|1934
Mahatma Gandhi|Leider van India|1869|1948
Lenin|Leider van Rusland|1870|1924
Piet Mondriaan|Schilder|1872|1944
Winston Churchill|Premier van Engeland|1874|1965
Mata Hari|Danseres en spionne|1876|1917
Jozef Stalin|Dictator|1878|1953
Koningin Wilhelmina|Koningin van Nederland|1880|1962
Pablo Picasso|Schilder|1881|1973
Coco Chanel|Modeontwerpster|1883|1971
Willem Drees|Premier van Nederland|1886|1988
Agatha Christie|Schrijfster|1890|1976
Mao Zedong|Leider van China|1893|1976
Alfred Hitchcock|Regisseur|1899|1980
Salvador Dalí|Schilder|1904|1989
Frida Kahlo|Schilderes|1907|1954
Astrid Lindgren|Schrijfster|1907|2002
Koningin Juliana|Koningin van Nederland|1909|2004
Moeder Teresa|Non|1910|1997
Prins Bernhard|Man van Juliana|1911|2004
Frank Sinatra|Zanger|1915|1998
Roald Dahl|Schrijver|1916|1990
Toon Hermans|Cabaretier|1916|2000
John F. Kennedy|President van Amerika|1917|1963
Fanny Blankers-Koen|Atlete|1918|2004
Margaret Thatcher|Premier van Engeland|1925|2013
Fidel Castro|Leider van Cuba|1926|2016
Prins Claus|Man van Beatrix|1926|2002
Che Guevara|Revolutionair|1928|1967
Andy Warhol|Kunstenaar|1928|1987
Martin Luther King|Dominee en activist|1929|1968
Audrey Hepburn|Actrice|1929|1993
Neil Armstrong|Astronaut|1930|2012
Sean Connery|Acteur|1930|2020
Michail Gorbatsjov|Leider van de Sovjet-Unie|1931|2022
Karl Lagerfeld|Modeontwerper|1933|2019
Joeri Gagarin|Kosmonaut|1934|1968
Luciano Pavarotti|Operazanger|1935|2007
Paus Franciscus|Paus|1936|2025
Tina Turner|Zangeres|1939|2023
John Lennon|Zanger van The Beatles|1940|1980
Bruce Lee|Vechter en acteur|1940|1973
Stephen Hawking|Natuurkundige|1942|2018
Aretha Franklin|Zangeres|1942|2018
Bob Marley|Zanger|1945|1981
David Bowie|Zanger|1947|2016
Pim Fortuyn|Politicus|1948|2002
Robin Williams|Acteur|1951|2014
Prince|Zanger|1958|2016
Ayrton Senna|Coureur|1960|1994
Whitney Houston|Zangeres|1963|2012
Kurt Cobain|Zanger van Nirvana|1967|1994
Kobe Bryant|Basketballer|1978|2020
Paul McCartney|Zanger van The Beatles|1942|
Mick Jagger|Zanger van The Rolling Stones|1943|
Oprah Winfrey|Presentatrice|1954|
Youp van 't Hek|Cabaretier|1954|
Bono|Zanger van U2|1960|
Ruud Gullit|Voetballer|1962|
Paul de Leeuw|Presentator|1962|
Brad Pitt|Acteur|1963|
Marco van Basten|Voetballer|1964|
Mike Tyson|Bokser|1966|
Tiësto|Dj|1969|
Eminem|Rapper|1972|
Yvon Jaspers|Presentatrice|1973|
Armin van Buuren|Dj|1976|
Carice van Houten|Actrice|1976|
Shakira|Zangeres|1977|
Chantal Janzen|Presentatrice|1979|
Roger Federer|Tennisser|1981|
Serena Williams|Tennisster|1981|
Britney Spears|Zangeres|1981|
Prins William|Kroonprins van Engeland|1982|
Lewis Hamilton|Coureur|1985|
Doutzen Kroes|Model|1985|
Epke Zonderland|Turner|1986|
Rihanna|Zangeres|1988|
Daniel Radcliffe|Speelt Harry Potter|1989|
Michael van Gerwen|Darter|1989|
Emma Watson|Speelt Hermelien|1990|
Sifan Hassan|Atlete|1993|
NikkieTutorials|Make-upvlogger|1994|
Dua Lipa|Zangeres|1995|
Martin Garrix|Dj|1996|
Kylian Mbappé|Voetballer|1998|
MrBeast|YouTuber|1998|
Femke Bol|Atlete|2000|
Luke Littler|Darter|2007|`
};
