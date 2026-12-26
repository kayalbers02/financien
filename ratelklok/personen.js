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
David Beckham|Voetballer|1975|
Ariana Grande|Zangeres|1993|
Miley Cyrus|Zangeres|1992|
Selena Gomez|Zangeres|1992|
Katy Perry|Zangeres|1984|
Bruno Mars|Zanger|1985|
Olivia Rodrigo|Zangeres|2003|
Sabrina Carpenter|Zangeres|1999|
Joost Klein|Zanger van Europapa|1997|
Flemming|Zanger|1996|
Davina Michelle|Zangeres|1995|
Jan Smit|Zanger|1985|
Anouk|Zangeres|1975|
Robbie Williams|Zanger|1974|
Will Smith|Acteur|1968|
Jennifer Lopez|Zangeres en actrice|1969|
Jennifer Aniston|Actrice uit Friends|1969|
Angelina Jolie|Actrice|1975|
Julia Roberts|Actrice|1967|
Tom Holland|Speelt Spider-Man|1996|
Zendaya|Actrice|1996|
Margot Robbie|Speelt Barbie|1990|
Prins Harry|Zoon van koning Charles|1984|
Meghan Markle|Vrouw van prins Harry|1981|
Kate Middleton|Vrouw van prins William|1982|
Volodymyr Zelensky|President van Oekraïne|1978|
Joe Biden|Was president van Amerika|1942|
Jeff Bezos|Oprichter van Amazon|1964|
Wesley Sneijder|Voetballer|1984|
Robin van Persie|Voetballer|1983|
Memphis Depay|Voetballer|1994|
Frenkie de Jong|Voetballer|1997|
Lamine Yamal|Voetballer|2007|
Erling Haaland|Voetballer|2000|
Rafael Nadal|Tennisser|1986|
Jutta Leerdam|Schaatsster|1998|
Mathieu van der Poel|Wielrenner|1995|
Johan Derksen|Van Vandaag Inside|1949|
Gerard Joling|Zanger|1960|
Liam Payne|Zanger van One Direction|1993|2024
Paul Walker|Acteur uit Fast & Furious|1973|2013
Matthew Perry|Chandler uit Friends|1969|2023
Hulk Hogan|Worstelaar|1953|2025`,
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
Luke Littler|Darter|2007|
Kendrick Lamar|Rapper|1987|
Drake|Rapper|1986|
Kanye West|Rapper|1977|
Travis Scott|Rapper|1991|
Bad Bunny|Zanger|1994|
The Weeknd|Zanger|1990|
Post Malone|Rapper en zanger|1995|
Charli XCX|Zangeres van Brat|1992|
Chappell Roan|Zangeres|1998|
Froukje|Zangeres|2001|
Snelle|Rapper|1995|
Antoon|Zanger|2002|
Ronnie Flex|Rapper|1992|
Boef|Rapper|1993|
Roxeanne Hazes|Zangeres|1993|
Famke Louise|Zangeres|1998|
Ilse DeLange|Zangeres|1977|
André Rieu|Violist|1949|
Justin Timberlake|Zanger|1981|
Paris Hilton|Realityster|1981|
Victoria Beckham|Spice Girl|1974|
Pamela Anderson|Actrice uit Baywatch|1967|
Keanu Reeves|Acteur uit The Matrix|1964|
Kate Winslet|Actrice uit Titanic|1975|
Ryan Reynolds|Speelt Deadpool|1976|
Ryan Gosling|Speelt Ken|1980|
Timothée Chalamet|Acteur|1995|
Millie Bobby Brown|Eleven uit Stranger Things|2004|
Jenna Ortega|Speelt Wednesday|2002|
Sydney Sweeney|Actrice|1997|
Kylie Jenner|Realityster|1997|
Logan Paul|YouTuber en worstelaar|1995|
Jake Paul|YouTuber en bokser|1997|
Sam Altman|Baas van OpenAI|1985|
Emmanuel Macron|President van Frankrijk|1977|
Kamala Harris|Was vicepresident van Amerika|1964|
Rob Jetten|Politicus|1987|
Dilan Yeşilgöz|Politica|1977|
Caroline van der Plas|Politica|1967|
Dick Schoof|Was premier van Nederland|1957|
Frans Timmermans|Politicus|1961|
Eva Jinek|Presentatrice|1978|
Humberto Tan|Presentator|1965|
Matthijs van Nieuwkerk|Presentator|1960|
Arjen Lubach|Cabaretier en presentator|1979|
Wilfred Genee|Presentator|1967|
René van der Gijp|Van Vandaag Inside|1961|
Sylvie Meis|Presentatrice|1978|
Patty Brard|Zangeres en presentatrice|1955|
Monica Geuze|Vlogger en presentatrice|1995|
Dylan Haegens|YouTuber|1992|
Arne Slot|Trainer|1978|
Ronald Koeman|Voetballer en trainer|1963|
Dennis Bergkamp|Voetballer|1969|
Edwin van der Sar|Keeper|1970|
Clarence Seedorf|Voetballer|1976|
Rafael van der Vaart|Voetballer|1983|
Zinedine Zidane|Voetballer|1972|
Ronaldinho|Voetballer|1980|
Cody Gakpo|Voetballer|1999|
Jude Bellingham|Voetballer|2003|
Vivianne Miedema|Voetbalster|1996|
Lieke Martens|Voetbalster|1992|
Lando Norris|Coureur|1999|
Charles Leclerc|Coureur|1997|
Michael Schumacher|Coureur|1969|
Tadej Pogačar|Wielrenner|1998|
Harrie Lavreysen|Baanwielrenner|1997|
Simone Biles|Turnster|1997|
LeBron James|Basketballer|1984|
Tiger Woods|Golfer|1975|
Tupac|Rapper|1971|1996
The Notorious B.I.G.|Rapper|1972|1997
Heath Ledger|Speelde The Joker|1979|2008
Patrick Swayze|Acteur uit Dirty Dancing|1952|2009
Steve Irwin|The Crocodile Hunter|1962|2006
George Michael|Zanger van Wham!|1963|2016
Antonie Kamerling|Acteur uit GTST|1966|2010
Bart de Graaff|Oprichter van BNN|1967|2002
Sylvia Millecam|Actrice en presentatrice|1956|2004
Hugh Hefner|Baas van Playboy|1926|2017
Chadwick Boseman|Speelde Black Panther|1976|2020
Ozzy Osbourne|Zanger van Black Sabbath|1948|2025`
};
