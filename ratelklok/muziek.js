// Gemaakt door haal-muziek.mjs, pas nummers.txt aan. Per regel: titel|artiest|jaar|fragment|e (= expliciete tekst).
const MUZIEK = String.raw`
#Nederlandse rap
Holiday Rap|MC Miker G & DJ Sven|1986|373jtcY-UdBgvnig_n2RborQvhdxqyw5i5py
Moordenaars|Osdorp Posse|1992|3hFGySjg1O-uwPmjgvD6fsPg1ggmbt6ngmfc8|e
Spraakwater|Extince|1995|38rfmb4iVN7dzhMInljz2TxA15auz06lhjzb8
Braakwater|Osdorp Posse|1996|37nbJwaUYmI5KnuOJq12WXKw1ww6vkgf08i2w|e
Cocktail|Postmen|1998|37gqf7aEHkvcTVt39H6_JFjgzq6cqmyfwsmj
De Bom|Postmen|1998|37L8GpXiPpoG_t7hEKtBNAHw2jez2zsvfnhfi
Viervoeters|Extince|1998|3850tOX8DzzgKqR0Yplc-nsQ1u10gt5gx5cjv
Zoete Inval|Extince|1998|65jYEbMwsKti-svZN71ZMEhw27nfhxsc6ik4t
Doekoe|Def Rhymz|1999|5vDYzqabdLe4g75PYWGMojtw1gori1zh1boxp
U Wait|Postmen|1999|3hsmWWE65_r77UPv7pL7URFQ31ielj4o6av4o
Crisis|Postmen|2000|37UojpTPtqJ-RuiXK2pXULgQ5cd1mbgglbb3
Origineel Amsterdams|Osdorp Posse|2000|37fxn7FF5Xz19XCLiQSO5znQ1l26ha10lnmuo
De Vierde Kaart|Brainpower ft. Lloyd de Meza|2001|37MbECQDC5AuQb928PYyh9vw1u0tyimxs005v
Je Moest Waarschijnlijk Gaan|Brainpower|2001|3i21GJBaDW3-wE0FFyNJm5zgcpmn9cadmng9
Puf|Def Rhymz|2001|65ihdN5feVPKo0hSJf_iHyvQ2lnv0sws0j5sq
Schudden|Def Rhymz|2001|5vL6jXiZ6T85hZpzA3EhbpJAnf2t065ih3w5
Dansplaat|Brainpower|2002|65PGUcUEwr2VSInSaryoeY3wjnvfdla95v2i|e
Alles|Brainpower|2003|3hb5PQjzNngsxARddG62t8bg1omgu3qpxroxk
Tjappies & Mammies|Opgezwolle|2003|3h8E_q3RbFL7dCgNDmazd3RAtvk1i63pn3cy
Verre Oosten|Opgezwolle|2003|3hrK1b4zk5qLotpksYWmBWig1cljkmwlelqop
Moppie|Lange Frans & Baas B ft. Brace|2004|3hC5-4-nrViJq56tvccwY2kg1wqo3e088bm3b|e
Zinloos|Lange Frans & Baas B ft. Ninthe|2004|3hxLFVlA7-9slf4pB4NyOgiQfyc5a5wflhgb
Het Land Van|Lange Frans & Baas B|2005|3htFgSSzY4hgk7hMaF745z3w3j2wpz4a2tiwh
Mellow|Pete Philly & Perquisite, Pete Philly & Perquisite|2005|37k3ygsO3Z1Aa19eEpdE1qVgccbvtp1fv812
Slaap|The Opposites|2005|37WhPXFroT-kw-7oEfvSZihAfje1e55x75xs
Watskeburt?!|De Jeugd Van Tegenwoordig|2005|38P8n02XakOySwIVq5TTGIhA2p899cynytbcj
'N Beetje Verliefd|Yes-R|2006|37_kq0CHN15CoNyUa0cEikhw2cb83lmrh0nkw
Eigen Wereld|Opgezwolle|2006|5v4ygZZ3P-pQRoeWyS1dLflA2ocb40hhsi9sc|e
Hoedenplank|Opgezwolle|2006|5vuLCRI7_RCQVl8zecTnSJ8Q3for22ho6xujt|e
Dom, Lomp & Famous|The Opposites ft. Dio & Willie Wartaal|2007|3hNmaZ-YRk7BSe8O3XGKd1Sw1ug648m3s7bv9
Hey Schatje|Yes-R ft. Soesi B|2007|3hX23wE53Lc-X0cxrc-9Kfugeh102dv15k43
Shenkie|De Jeugd Van Tegenwoordig|2007|37tLQan3PxPGtiqjcZGMvwaw2n54m8w6yllcy
Zoveel Stress|Kempi|2007|5vLo1v73se4OI5Cg9cqR7czg12i190ommibp1|e
Aye|Dio ft. Sef|2008|653ZfzA1Duvj42trYZq1QV8g24bvbanjhl9t3
Hollereer|De Jeugd Van Tegenwoordig|2008|5v9uvL6uFaTy7KgWLPqVvyCA1civrmts0806f|e
Tijdmachine|Dio ft. Sef|2008|65LrX91MzQTi2C4-6Ct7kWYQ1o9j83fv5r544
Broodje Bakpao|The Opposites ft. Sef & Gers|2009|65XgWbMUZsqsRhch4V9OnHPA1azeagy9k86or|e
Licht Uit|The Opposites|2009|65BGNt4iOqafCE1aDAqUlqVAra76sxu896os|e
Lotgenoot|Winne|2009|65QKoS_MAsPv3PRHCmH1yPzA2vqv7w3gm6a3m|e
Slaap Lekker (Fantastig Toch)|Diggy Dex ft. Eva de Rovere|2009|5vfJ0Qs0coaUUQqqcO4crD_gnbexhd00sdhs
Get Spanish|De Jeugd Van Tegenwoordig|2010|65FFEf5jfqvKGperVDmoWXug214bmleod5gss|e
Huilend Naar De Club|De Jeugd Van Tegenwoordig|2010|652zvkn4BiV1OTznZTv_jqWQ2sy5x1orodwb3|e
Nieuwe Dag|Fresku ft. Winne|2010|5veV-rgrYUQ8pHJqNfnjD_aQ370wxxjroq2gx|e
Sterrenstof|De Jeugd Van Tegenwoordig|2010|656PPRHcavHt-H6Gmu0Igriw19m8069y55gi5|e
Twijfel|Fresku|2010|65_8QzD0TkW7zjKAS3pojyQA1gdwzk29x530t|e
Bagagedrager|Gers Pardoel ft. Sef|2011|3h5Nc-xKXfhyNW_1k_ibbp1g1f8l1bnqxs03u
De Leven|Sef|2011|5vA1osj0mYuo9iwDBj6sf2Xwwlf7ykdjcywh
Ik Neem Je Mee|Gers Pardoel|2011|37_Q4AAraThLNjGN_2mOP8pA3726erv6ya3wk
Zijn|Gers Pardoel|2011|37tHG5hpgwOgCrPhMWbBeWbQ3idxjfouitd3e
Allermooiste Feestje|Yellow Claw|2012|38ltpzKDpk13D1FABdAL6EVA2mp1bzvlvpxv3
Hey DJ|The Opposites|2012|65sjN-VFNkcndfveYeukGbNQ33xaydlnwsbyp
Krokobil|Yellow Claw ft. Sjaak & Mr. Polska|2012|3hXNGPp2sZbjmJGb3S-59nog35wxwchhe3pik
Nooit Meer Slapen|Yellow Claw ft. Ronnie Flex, MocroManiac & Jebroer|2012|37Pv9At04PhHamVcDoljknVAe1fzdmt4wt2a|e
Slapeloze Nachten|The Opposites|2012|5vzPtvW5fSxSVW3pbRxDCp8Qo2u888ge2nc4
Waar Is Kraan|Kraantje Pappie|2012|3hSW2ZQX7bVF4vQxRjEYDZFw272cp4xnymobs
De Formule|De Jeugd Van Tegenwoordig|2013|65v8SYQM5PUWzvAg8lcM_seA633tv73knkm9
Een Barkie|De Jeugd Van Tegenwoordig|2013|5v9j6SSw7-M4gbr-YQxjPZBAj9rzqaoh8isd
Hele Meneer|Adje|2013|37JWrH6W7DbrM-6Ps271Wokg3s6sy1l691fwo
Mijn Alles|Jayh|2013|37RY4WlPs5dx7Uua7HOiO6GQi7vjrwoiy3rc
Sukkel Voor De Liefde|The Opposites ft. Mr. Probz|2013|65vhi8TbKyCWmjo86d9lWEjQ1n4ssl4eyaeus
Thunder|Yellow Claw & The Opposites|2013|65w8TnU2x_C_U25LG0gvTLHg77v1se72059g|e
Eenmans|Ismo|2014|65BX6eSF6ltqp906F_j0uJzgxslehklaxopg
Feesttent|Kraantje Pappie ft. MC Jiggy Djé|2014|65h36Lh-xmD1wsLbLj_erhbA281gaj096kdkp
Hemel Valt|Typhoon|2014|65bJSfgOTYZrJbsqdxhdPp0g2zcf9t9ork9vz
Louise|Gers Pardoel|2014|5vW7qSk1NEZmDcRxN2pwjI-w2blnjx015rvti
Mooie Dag|Jayh|2014|65eFCn7HMZx9L0mST9ww1ZPAkx9atyqizogr
Oeh Na Na|SBMG|2014|5ve7z7sHdsqb_weWQ3drNR-Qn1amomwjxn63|e
Surfen|Typhoon|2014|65aAzbB2ZqMBJLe0SH54vHHA3m21jkohkwdyu
Zandloper|Typhoon ft. Rico & Andre Manuel|2014|656tZjJPP779u1nHdd9gP3Vw9pmopq6cf6kf
Zusje|Ronnie Flex ft. Mr. Polska|2014|370Ht7ud6IB8oRwrPbvtQABQ2kf73t9857btd|e
43|Bokoesam, Lil Kleine & D-Double|2015|5vuwFX01pe6Inn9kEONXwtDg19h4vr84ovjg2|e
Alaka|Broederliefde ft. Kalibwoy & SBMG|2015|65M6Nrw2rApvVeCJVrgzEjWQ14pcg1sm2w9p4|e
Drank & Drugs|Lil Kleine & Ronnie Flex|2015|658Id3MSEQiXWsEFJL-KgXMw37xxlbob8xhtb|e
Investeren In De Liefde|SFB, Ronnie Flex, Lil Kleine & Bokoesam|2015|65PPWZfcroMT67d3Nc5Xcktw1szukgpvy6ura|e
Lauw|Boef|2015|5v-OXT6qhcij4Yj9fw1TQmZg2bny8m3otrn9v|e
Ma3lish|Sevn Alias ft. Frenna & D-Double|2015|3hFpMnVa8egQz2cIadTw5LgAb67ij2n2s9sw|e
Manon|De Jeugd Van Tegenwoordig|2015|655xvU04fZM2xJcKAZijVFdQ2cd0fyvt9ld2
Niemand|Ronnie Flex & Mr. Polska|2015|65UjwTlngJH6i2hfINz1LhbAimxexhraa8z9
Nu Sta Je Hier|SFB ft. Broederliefde & Ronnie Flex|2015|5v4E3QMccYQnK6f4SexDylfA394gikiioc158|e
Ravotten|Mr. Polska & Ronnie Flex|2015|3e3GcU1dZlYTbETkJAcY01cw33rkmmwl725s0
Treur Niet (Ode Aan Het Leven)|Diggy Dex ft. JW Roy|2015|65RhX6zt7Ht1fgqdMo_jPlGg1efrk7ibve946
Do or Die|Jonna Fraser ft. Broederliefde|2016|5va7JAQEuW_rgcEDq6SBtvaQ2rxs9afszxoyz
Energie|Ronnie Flex ft. Frenna|2016|5vMplBsIucBJZPdHNzbr-yewfo10dwnpkhq8
Eng|Lijpe|2016|5vdLyiOzvuq54C98D02p29TA1lasullcf1c63|e
Gass|Sevn Alias & Jairzinho ft. Jason Futuristic & BKO|2016|5v7A-jyS4P_QACz-lerds3sA1213xk6jn1crz|e
Goud|Lil Kleine|2016|5vtYNhmElVbk3aW9Y7jMl1ww2nqlatwzaynuv|e
Jungle|Broederliefde|2016|65dEqI3O1kTJcFWghNfcA9Ng22kbvhy8qahm7|e
Kom Dichterbij Me|Jan Smit & Broederliefde|2016|3hSF7mRI31BNSD9btOHt-3JQ2r8qiyd73xwvs
Mi No Lob|Broederliefde|2016|65ZZdkfpxgq9TkUYeElScrbQ291wis329fxa2|e
My Love|Frenna ft. Emms & Jonna Fraser|2016|3hmN_nK2U6xNVwlrwSQbh-qg3iib84w1hkbk9|e
Pompen|Kraantje Pappie|2016|5vzAc-kN5mZK4bPzE14QyPTg1zzuz4j85cwsr|e
4x Duurder|SBMG & Stijco ft. Lil Kleine|2017|3hMbmP4Vk1tuUqf8F2u7Hs6A1k4ihk269c1u1|e
Alleen|Lil Kleine|2017|659W8OeLqYR7z4ZTUqRA2cEA1g288k42cxd04|e
Blijf Bij Mij|Ronnie Flex ft. Maan|2017|65QNaFFPgq1_r4z4wr3D9_oA1ery4631tbkz7|e
Cartier|Dopebwoy ft. Chivv & 3robi|2017|65kX1JtYx6Cqqms4qyEwkFRg3miipf2vdqf81|e
Come Again|Ronnie Flex ft. Boef|2017|65KvJRd7gi_guXK4Ei3aD5Rw1a681t2pr79bd
Darbas|3robi ft. Mula B & LouiVos|2017|3iS-DNR2jWpCp8R_H0aJvKjQ2w6dtt69k48lf|e
Geven Aan Mijn Neven|Childsplay ft. Mula B|2017|5vJS7dvV8iztpYtIOJB-NQ-A282gwyuegdr94
Habiba|Boef|2017|5vyMuLhQlosr6AcAE7fjSBAgxgo351aipidb|e
Is Dit Over|Ronnie Flex ft. Tabitha|2017|65ONW1B0d0HDBPORja90pDjQx32je55lavaq
Krantenwijk|Lil Kleine ft. Boef|2017|5vNMBPVOLjqf0CF2XjOicOjw24b9mev2h9zkg
Loterij|Lil Kleine ft. Ronnie Flex|2017|65jWdZsSaQrHeZLKILFLxBhg2ihpfaf0m4xh1|e
Oh Na Na|Team Rush Hour & Caza ft. Keizer & Dopebwoy|2017|37LR1SoKXL6j7lPcK3Cz_RJAv0subgynjkyu|e
Op Me Monnie|Famke Louise|2017|37Lg5AIYQGs_pTN4JV7AIivQhorqbonc4ecd|e
Patsergedrag|Sevn Alias, Lil Kleine & Boef|2017|65m0Nvnr1O5A_AvpMAaF96SQ1yte75z4u4fzi|e
Ride Or Die|Josylvio|2017|65FZDVDoP1bMbax9s0uQ0CbAbdtc3hytr1no
Slapend Rijk|Boef & Sevn Alias|2017|656-sjBSgAqjvf-m0gMsVrzgsi07umgj7o1u|e
Traag|Bizzey ft. Jozo & Kraantje Pappie|2017|5vlXPg4pOs2ZRH0e6Qz7cRrQ30pgwa8hod6jj|e
Wie Praat Die Gaat|Boef, Ismo & Lijpe|2017|3hTRvD5xeTEnMmH-CHfzmUvg24s26nafqkzcp|e
Beetje Moe|Kevin ft. Lil Kleine & Chivv|2018|65MzHDVgT--MxhaCUERklpQg1pomgxlc97jsy|e
COCA|Bizzey, Yung Felix, Josylvio & Rockywhereyoubeen|2018|37araYE7J-YQ-wf3jXtonrLQ2j0xx7yjomrj7|e
De Zon Op|Diggy Dex|2018|37SV5HGLxLCK6aGj0oQVrDAA1xqqh7g9grqbm
Drama|Bizzey & Boef|2018|65dJCb7N2Yus17rR5ua_x2Fgvt7r8iw6w2lq|e
Fan|Ronnie Flex ft. Famke Louise|2018|5vtA_6GeLzuaOaXyPHcta4aA1wwd3jsjzd0jh
Glasbak|De Jeugd Van Tegenwoordig|2018|3hD1FEFksPfAQuDOCoHPjtQQ2ji3avnoyb1mc
Go Go Club|Bokoesam ft. Chivv|2018|65CK9M5syzgxENdRDE7ZM0Tg5v6zpyhhpqsi|e
Hey Meisje|Esko, Josylvio & FLORABWOYY|2018|65zPenUokLGrfuyRQiAAq2cA4qw50qnlc6lt|e
Hoe Je Bent|Broederliefde & Frenna|2018|3h2xnrUf9ax_7wZ42vbvypHw16jknsjqygssc|e
Ja!|Bizzey ft. Kraantje Pappie, Chivv & Yung Felix|2018|3hsPwWJvBxICznalJdhU_Pmw34f5ofep4xeq1|e
Lekker He|Poke|2018|3hGkaIiizcmF6EUtLfyTkScQs7ejbyiq9yfh|e
Liefde In De Lucht|Kraantje Pappie ft. Joshua Nolet|2018|37OT3IC8LU7GyLzsdvT7Roowifofythue4sr|e
Lil Craney|Kraantje Pappie|2018|37oPTeULJsdd6Ag6_XNyc6bA64c6fmoh2qno|e
Loco|Yung Felix ft. Poke & Dopebwoy|2018|37XlwrIxKXCGD8tVZBYZ3Ibw2g4rf2jupo6xb|e
Louboutin|Frenna ft. Jonna Fraser, Emms & Idaly|2018|65-I-aWfAtS0KOIUFmxr3CtQ26cfdc3gl3h77|e
Mag Het Ff Lekker Gaan|Sevn Alias ft. Josylvio|2018|3hzJiMgDW0o1utttUZ3REYnA2s2tejh52w1qa|e
Miljonair|$hirak ft. SBMG, Lil' Kleine, Boef & Ronnie Flex|2018|65hGF0piuLqjFMa85xMiBRLA2n38o6g09r7ma|e
Omarm Me|Ronnie Flex & BLØF|2018|3hvUAqagOsIoFUaL2NHq1AHgg00jgxwyviht
Pepepe|Mr. Polska ft. Bizzey|2018|37PJ_y02J-9rh9Yc1sq3-03grlswbmdxhxlj|e
Snelle Planga|Donnie|2018|3705HhiYYqBA6wMheokrZNGw2iflo9xiraku0|e
Verleden Tijd|Frenna & Lil Kleine|2018|651Mx-O1kRvCL_jsebMgGtEQ2k4ypc4r8s4dk|e
Viraal|Frenna ft. Mula|2018|5vZDsTkqrorHUHY7leNrBGbw2232qptvwqu6d|e
4 Life|Jonna Fraser, Lil Kleine & $hirak|2019|3h9PYMccyPZ48UbijsPbSTug47rio282eo2c|e
birthday|Idaly ft. Emms|2019|3h5iiqcAFnhbSAQiv48Q88_w1llvpe4jh7azf|e
Dichterbij Je|Lil Kleine|2019|375xuVKP_P-F1jUxAEfPG7oQ3o7dsmnnm5nph|e
Doekoe|JoeyAK & Djaga Djaga|2019|3hfmQtVNLGDwE5NZ9dujCBdw3cyb4l0xg44fz|e
DRUP|Bizzey, Kraantje Pappie, Jonna Fraser & Ramiks|2019|37HlaQVn6HEoWh_qTITpfHVg2ty3z58e3jtfa|e
FAKA|Famke Louise ft. Poke|2019|37l4hYjQCcM9up4Ffi9dLefQ18pe572eoiekj|e
Gimma|Josylvio|2019|37qkpag-rNUaO9pGXjCj3-dg28g0ci3h3sr6p|e
Guap|Boef ft. Dopebwoy|2019|65T4kUMRZlMeAYinMHOk5IZwwfnvpgkt7dfp|e
Hup|Bizzey ft. SFB|2019|3fx6fKqdvwBICoKLAyIHEeLw3gw15r14lk0h3|e
Lippenstift|Marco Borsato, Snelle & John Ewbank|2019|37jEf5GTCxaBh5FAzQn0Rqhwh58yeh3daykh
My Bébé|Bryan Mg & Frenna|2019|3h_czXunPPSKLyyVsA67uOdQ2qi61aihik5w3
Only You|Frenna ft. Philly Moré|2019|3h6xAGxIz6qeB7zWn3KZbmEA2jvsm5ktq1vp6
Reünie|Snelle|2019|655o2e66bGnWVYTwER3WgZvQuy2que45kzvf
Snelle Jongen Dunne Jasje|Henkie T & JoeyAK|2019|3h7ZwEUubQvKHg2Mmf9HTI6Aunafotfhzkos|e
Vroeger|Josylvio ft. Esko|2019|377yKOJKLVL17DAcJeakCgTw3lbwksfrmikjb
Alles Is Gezegend|Typhoon & Freez|2020|3h8OnahMhNyTbi1pCLOjOd7Q3fx1ot7eu48s8
Als Ik Je Niet Zie|Kevin ft. Yade Lauren|2020|5v74kwyHknLQ0hRnIiD2KD8g3l5qt3ek2nsb5
Champagne Papi|Dopebwoy, 3robi & Boef ft. SRNO|2020|5vz9WYEa6LcMZhdHPnbN3BLQ1vz1mjzphvb1h|e
Corona|Qlas & Blacka & $hirak|2020|3hJhIczCidY9UEE6LyEQSgqw1ty1d5gbm6hn7|e
Geen Centen Maar Spullen|Donnie ft. Frans Bauer|2020|3h5GLI1ZR2yYnBz4Z7Bz9TWw1osohnogazh9v
Hyperventilatie|Antoon|2020|5vXf1pVZcBGYtdFVvPfBobQA1fuavotmhevj5
In De Schuur|Snelle & Ronnie Flex|2020|65UyeqiHo0FbgWewXkUVJNXAop2rx8axbzhd
Jongen Van De Straat|Lil Kleine|2020|5vA7NJUcPhxsNI9KsAjGoGwg28c1f2tb1r01b
Leuk|Antoon & Big2|2020|5vRMlsWRqty7KrvDgSKUlKTg11h204cw8w1dl
McDrive|Qlas & Blacka ft. Bryan Mg & Priceless|2020|65W3kSHYiBuYInLl6hwuFKTg177volex0kga3|e
Nooit Thuis|Boef & Ashafar|2020|3hDYh4m1OPZBO7WwJf3PV9Tw2pjy80q06ldz4|e
Scooter|Yssi SB ft. Qlas & Blacka, Ashafar & ADF Samski|2020|65knNBzetW9O9_Y-xFmatg3g2ofzjsa6e0mi3|e
Smoorverliefd|Snelle|2020|65AvnZT3MwsI_EouiIuJvapw3f6ozmzdvo3kn
Tigers|Bilal Wahib|2020|37ACNAJG7ANzby5UsuTugCsg1n89scbg56met
Tout Est Bon|Boef & Numidia|2020|5vi34a9AZhaouDOsyPS_x6Mw15137q4uwzsct
Vakantie|Dopebwoy & Jonna Fraser|2020|5v5LnTtnH8LHcyWF-2TGDtSQ2n86qtqtmujtu
Video Vixen|Bilal Wahib & Bizzey|2020|37I9dZS4PZyWcSha-0j-sBFgz33qfx366ib3|e
Blijven Slapen|Snelle & Maan|2021|5vWvz0IlxGAi52eTKZOIR9fgpts2ji7jiea9
Bon Gepakt|Donnie ft. Rene Froger|2021|5vmMct7cr189ljDMC1Cc2Xww229gwxxtg7de5|e
Geen Hype|JoeyAK, Lil Kleine & kevonito|2021|3gGw9bHEMxc5qprpQDW6XN5Q26ak97n0hdun8|e
Ibiza|Bilal Wahib|2021|3hU3tjej_8bUr78uJa_kzitw32ibejkni2ybd|e
MANSORY|Lijpe ft. Frenna|2021|65Wmj1KgICxc1GShG-PdXFyw1tlp1ccjp60b2|e
NIKE TECH|Ashafar ft. Mula, Josylvio, 3robi & JoeyAK|2021|653elvnNXCjiqPUN5-fRDMAg35aqhuf7b32hr|e
Schaduw|KA ft. S10|2021|3iuPnTeP3Roh71JR1uBb4wtQ3twxl99q1zyq2
UHUH|$hirak ft. Ronnie Flex, Yssi SB & Lil Kleine|2021|5vTYP3TjeUGdxQ2lreByAKvA1f4tnfi8nsjoj|e
Vluchtstrook|Kris Kross Amsterdam, Antoon & Sigourney K|2021|659K1z1uA9VtRzSTdSUuKwrQa00par7of5cr
Amsterdam|Cristian D ft. $hirak, Brysa & Ashafar|2022|65vQ1_9RYRmjtb6gkmsHD56A1g9ilkop1ofer|e
COKE IN DE UITVERKOOP|Mula B & Trobi|2022|65e4kjnToQ-cMeXj9TuvfKUQ3g0zzioz4ciy9|e
Eyh!|Trobi ft. Josylvio & Poke|2022|5v96rZUBrbYIrqbSboSc-Wpw30fohsltmakqv|e
FAKTAP BROEDER|Mula B|2022|651Nxy_HJrrXZp2JIbsNN0sQ10cpx38zi9w4c|e
Hotelschool|Antoon|2022|5v0YScXTyQUZdmlVWPjDOrsA12le5brzvofzs
Olivia|Antoon|2022|65E0Vp60mwOOtg42rnJjcy3g3bgyv3vqx3dy6
Ome Duo|Trobi, Chivv & Kraantje Pappie|2023|38resRSBWTL8Os2oitZ6Khtg13nfoah8j63kg|e
Pornstar Martini|$hirak ft. Cristian D, Lil Kleine & Boef|2023|65aAHeK5YzXH9nqwjLF2OzCQ1wix4b06ejiri|e
After Six|Broederliefde ft. Antoon & Ronnie Flex|2024|5v3K5qWMSfWOaUdcVsxBCSAw25fbawzuntlt0
Chin Chin|Ronnie Flex|2024|651BzO6Tdc5MvEFjwPKs2mOQ3skzjim3baml9|e
Dansvloerkiller|Broederliefde|2024|5v2ZLTVOyM5PhRfOzDQMZ2wg217067vqe69hd|e
Pretty Girls|Frenna|2024|655zr9r4sKKbL8SqbmQURumg2uvpecspcb8l6
Beetje Van Mij|Antoon|2025|5vvTQQUaFd4NZMzqM3rtZMbw24dcrdc9h6u4i
Don Julio Daddy|Jonna Fraser ft. Lil Kleine|2025|65wAg--IvioTdcqbaqOAwomQ1182aptj2vutk
Matcha Coco|Noano ft. Jonna Fraser|2025|65MtSwUvPhJPtOeF3K3wdleg15ttqiqav07dj
Wat Zou Je Doen?|Turfy Gang & Trobi|2025|651hqmeBjQKwyDSVhwnDGU7w2f35lf1ys0hck
ZAAZAA|Frenna ft. Shallipopi|2025|5v5Ncgr8fGeBvF82Pe-aH9gQ1h0xf44tuwac5
100 Tranen|Qlas, Antoon & Boef|2026|6550HUjOCp6QnEkcrnv4eXKQjyxa4fk5pan8
AMG Met Matje|Qlas ft. Mula B|2026|65uZo9lOfXn4bO1UdgVex5iQk4s65fhp9pgp|e
BADDIES IN HOLLANDA|Issah & Frenna|2026|5v9IF1r-pcHvJp-v3hgDIB8Q2r3ymd22eeuil
Bare Minimum|Frsh, KM & LA$$A|2026|65ovAEitoZ29ong_ARa0LTIg29jb65mg82j1m
BLIJF RUSTIG|KM|2026|65hZ_WCk6FLCbhGS4096CurA1lrp4sauq3i87|e
De Enige|Antoon|2026|65r4FDAIPglB27p8kX4jS4swzwhd8m6t72lt
DJ|Frenna ft. 3ddy|2026|5vFngduBU89qoylwu2HoWO3Agaa52knncwos
DRIBBELEN|Venti, FJ & BTJE|2026|5vm46k4stA1P2zN98vTv1W4A2qry5hz9jznyd
Ewa Safi|Noano & Lil Kleine|2026|5vtBousKoXdnwvrcHXIkM5cA33yrzwlonulca
Exotisch|Frsh, 3robi & LA$$A|2026|5v2BVFHcpqTAHjFYXfdiB_LA3cznvwzp7py58
Fashionweek|Lil Kleine & Jonna Fraser|2026|5vqhrUGAfepGY6dtaxhD4WVw2fss8vlfjah81|e
Feestje Op Mijn Graf|The Opposites|2026|655Kax_TtXNjJW65yWyqWmvA3nije7oi4mhoh
Gassan|3robi, Mensa, Henkie T & SRNO|2026|5v2dnPjvPPs2Xvm24WFqPgCQ2gz3dywo9o961|e
Ghetto|Lil Kleine & Qlas|2026|6574lJoSwVRrZ5rRCtBBXY6g3gghatvrrzlaz|e
Go Bad Girl|Jonna Fraser ft. Frenna|2026|5vh2iKThy529NM0hXFYy8TYgqr1pwkyqdurz
HELLOW|Bryan Mg|2026|5vScA8SwvHLgHYViYKtEKoGQ26i7duiyp3evo
HVB|Mula B ft. Lijpe|2026|65E5WGKZ_tzpM_b0wwOJddIQzpy1kn46en6y|e
Jij Hebt Mij|Kevin ft. Roxy Dekker|2026|650qwg_pnTb4OZvo78Vh1guQ7w5aobkec7zp|e
Lijntje|Lil Kleine & Milolaathetlukken|2026|65zjFf8Vud_YAJmkSJK3d4yAzsh2zfoll3s1|e
Moët Dat Nou|Robert van Hemert & Donnie|2026|65dLy5iVt3BlfnhLVaQVz1yQddq2nyihccfl
Pistache|Kevin ft. JoeyAK|2026|65M8s9MZPzu0LB8BglqAJ-4Q1c3mafc5o1yso|e
POPULAIR|Idaly ft. Ronnie Flex & Frenna|2026|5v5mpcDwYlNYcov34PSfw6mA1dq20989tcbp1
Snuifbezorgd|Trobi, Mula B & WINSON|2026|5vCsDMTjWv0MAztppju1TAag2zawpnx3zrzjr
Spaarpot|Qlas & Lijpe|2026|65JBgWhzRK4oIvcZksaOp3yg2hnz61x0ht2vu|e
Stupid (Move It)|Dopebwoy ft. AJ Tracey|2026|65iZ1GXkgcLFcI0xEa4x7fog1nd3jlw28dpwf|e
Tot Het Eind Van Mij|Antoon|2026|65pnRv3XM_Tci72f9gdLT6wg2wk0zok907l90
VOODOO|Carel & Ronnie Flex|2026|65bkeQ5T70gJ1S2NauchcOdA23thva7n2739w|e
Zandloopster|Robert van Hemert|2026|65zXY6siL2CczO_dxnuVlbbA2i8kuf0axt55m
#Nederlands en Vlaams
Geef Mij Maar Amsterdam|Johnny Jordaan|1955|35jhGFjiV6ATXUvJy2D_xqIw12uhvy16key0j
Brandend Zand|Anneke Grönloh|1962|382MEdKrOQJ-dTck1jJa2iNw15kol2378lcvt
Spiegelbeeld|Willeke Alberti|1963|3kJXhnyzHno90XOiW1jwE43Am5ai74o2qhrc
Een Meisje Van Zestien|Boudewijn de Groot|1966|5vk8LBSKC1yelxaQsVrUeZJA3g0ce9k66lzbq
Het Land Van Maas En Waal|Boudewijn de Groot|1966|5v9LCBEyUbxIIQqbiCUgJKIw3vtie8tyngxd
Sammy|Ramses Shaffy|1966|37-Lv9Ka-QnDrmO-CO8BC41gpwquiphtlefp
Testament|Boudewijn de Groot|1966|65UbP2PmKF6aiPlnYGcL3MhAg5nlmvw02edo
Verdronken Vlinder|Boudewijn de Groot|1966|65SQX0PB02BRqP6OUxsEebXAioflo4qn3abu
Welterusten Mijnheer De President|Boudewijn de Groot|1966|65apCy2sQDzegl10DtxuSCVw3j3dyaprvryo3
Mama|Heintje Simons|1967|3hTKLdnM0eMha0DuD4UJb68w30ueu5tn460r3
Pastorale|Liesbeth List & Ramses Shaffy|1968|38-SxOZhGAa5chxi_EcnzcVw1hl6gk548ueqb
Huilen Is Voor Jou Te Laat|Corry Konings|1970|37UhtIs6f78BPLDXJgq92IHg14iwcti3cygtf
Meisjes Met Rode Haren|Arne Jansen|1971|65wxtuN4tIced2vjxXXVebNw1guhrjwq0jcnf
Zing-Vecht-Huil-Bid-Lach-Werk En Bewonder|Ramses Shaffy|1971|657XqgRMvSJEaFVIwD1TfdQgtyafyic0lg7k
Wij Zullen Doorgaan|Ramses Shaffy|1972|38VaR13VXH-YLKaHj2_8guTA23sid8ydku03y
't Is Weer Voorbij Die Mooie Zomer|Gerard Cox|1973|65v0AatikWw5yjUN0qFWgTxQ3qbkvkbdz8iqz
Jan Klaassen De Trompetter|Rob de Nijs|1973|5vNIRvjAq0Yz73pYVEMYczcg1i24s3clrija7
Jimmy|Boudewijn de Groot|1973|5vtYoUL4pGBeAQoWVX1WRQMgsa22ai1n5rav
Malle Babbe|Rob de Nijs|1973|65YRY37R859L_4b14QgTOjJA283kamq7vdb3q
Foxie Foxtrot|Nico Haak & De Paniekzaaiers|1975|378l7H8udE_mo_hf6VlxU-cg24e08wcc9n5xm
Telkens Weer|Willeke Alberti|1975|5v3R-QfbeODpXgyvuAN8qddg1twd1wcbz11sl
Het Kleine Café Aan De Haven|Vader Abraham|1976|1zsKBwoJ8KRkKdUOWEsyhtnwbrjmenjq7q19
Zeven Dagen Lang|Bots|1976|3hMLVD_5BPfG4aU_VGVPhaAg6dwr2vypt2fq
't Smurfenlied|Vader Abraham|1977|3hKyHPlw3PR_w7W2m442qPiwq8jfaegj7ixa
De Vlieger|André Hazes|1977|5vykbuVxId_V_EDlOJmTGVpw2rer3absqbiom
Het Werd Zomer|Rob de Nijs|1977|5vtTpvAn_Q-V7LJsrvZMtfhQ23osbvno3tdpf
KL 204 (Als Ik God Was)|Peter Koelewijn|1977|65TydyaCn4m0WuwLJH_Nxelw201obo1zxiw2o
Oerend Hard|Normaal|1977|65XaJNIi20U0z3NKhZEyNKTw2k095y7jlvwhp
Flappie|Youp van 't Hek|1978|3g32QRnCZ4qs0rpuDjIiisMQ3lm0fpnekjwov
Laat Me|Ramses Shaffy|1978|37j1kN4HDYO4nGI4af7b3AKg2fplumihymaqp
Opzij|Herman van Veen|1979|37BnZrpPYUf2EBB-XQVYJFQAl933zgjbc0sh
De Vogeltjesdans|De Electronica's|1980|65IooeTdcqQJ4jcYvNRDjFEA2f6lezw5x5y6h
Foto Van Vroeger|Rob de Nijs|1980|5vBMo2fU4XRDfdBVf4wv8s8g1wpsw31oz8wwu
Een Beetje Verliefd|André Hazes|1981|5vYGla8XCMDZrqte6jqQNU8w2xj7zbm6n6da9
Het Laatste Rondje|André Hazes|1981|377WCwvyJ7ONAUbys6M0pcoA390o6wb5q6c01
Je Loog Tegen Mij|Drukwerk|1981|65ewEHBwue9mgOKE0qzzjLWg3uxllan6o3wgk
Sinds 1 Dag Of 2 (32 Jaar)|Doe Maar|1981|37X9ouyghWz-hpXYmqsOISHA2iq1l3u18411s
Smoorverliefd|Doe Maar|1981|3hGd-TK31Ti9UDQzS09LNS1Q2c0aep5ehrz6y
Zij Gelooft In Mij|André Hazes|1981|65RkLG_MGsqO8fNXdhpd_Z8A1oeksi2xba174
België (Is Er Leven Op Pluto)|Het Goede Doel|1982|65kU3HoEJef8TqCZcHt-UcFA3j3t2jakvwwj5
Belle Hélène|Doe Maar|1982|3hHXwmPC4HXj6cbylxsYd6Hg398mu7aot72fu
Bloedend Hart|De Dijk|1982|5v-RRErhyJYlOomvqOOVR0pQ1921c0rrmlkj1
Counting Sheep|Jan Rot|1982|3f8wk-NoqoOz4oN-EUqx0yMQ8h2hdnv1d3mx
De Bom|Doe Maar|1982|5vxa9vTqm_u_Ut-diZmYNtyAmgtv41flc9y7
Deurdonderen|Normaal|1982|3h5F4kgPSpYali1TMiPePLwQijkz2urwafjl
Doris Day|Doe Maar|1982|3hNLGGkVkX02pBmcjjJ7btvg3gt4jxei57p7p
Is Dit Alles|Doe Maar|1982|37XnsFyG2egI4H-5X388cyiQ2di7nxcf6cgse
Net Als In De Film|Toontje Lager|1982|37-wgz8SvOTPW5937wmzkiPQ24rojtpwy518a
Schijn 'n Lichtje Op Mij|Drukwerk|1982|5v2Soy5PyMNygy_NJeExmXPA34zg02gcfq3ds
Sinterklaas (Wie Kent Hem Niet)|Het Goede Doel|1982|3hPCt9JNIKCZ_Y7LcmSDtkQw1sklk7aao5zu6
Vriendschap|Het Goede Doel|1982|652Vi7BjgpF_tmea1Nsre6mgho2asv6nsd2k
Geef Mij Je Angst|André Hazes|1983|65nAC73WW0-u27Q9gciPMTVA2ayyd856nays6
Pa|Doe Maar|1983|65l8rFAXvTn1jq2WNmNho3uwfj4c1gaizogc
Stiekem Gedanst|Toontje Lager|1983|5vfDwGM857sm08KWonv84G9w1k48rq5uq25we
Suzanne|VOF De Kunst|1983|3hNg8rKIbdvijIECl86_r-gw2ct2j3hn6fniq
Zoveel Te Doen|Toontje Lager|1983|65GpqIh4xyjFPlXBzVMYvFdgizs03c6jgpnq
Hilversum III|Herman van Veen|1984|5v15eGMPhavwmtpEQjOeV3IA3bbr6kmkmofmk
Ik Voel Me Zo Verdomd Alleen|Danny de Munk|1984|5vY07usixORkcu1ID4PD3Vrg2u7f635g3hyu0
Mijn Stad|Danny de Munk|1984|5v-8KqY06JYfWTW1TrRvAJPg2lcew41ydf2vf
Over De Muur|Klein Orkest|1984|65uRgNXdC_46jm70cyxjBnuQ2vwo9vt6x8thb
Zwart Wit|Frank Boeijen Groep|1984|5vk2CDXPrS2V0NmX4ufTQDpg3itt6yj8xe0ce
Kronenburg Park|Frank Boeijen Groep|1985|65AcbV6H9b_t7Mo_DcgMr4Ug3k80ugrh4gir7
Ticket To The Tropics|Gerard Joling|1985|3hfylf1-wKdn9HVhotFS-aMQ122rd6lefb3ij
Wasmasjien|Trafassi|1985|37TYxMVl5yKKqsldQNr-siag78ivh8qy5o47
Eén Kopje Koffie|VOF De Kunst|1987|3hOTPnFXJoXcUhvlE9IVG3mg2b2gokd8ndu7s
Mag Het Licht Uit|De Dijk|1987|3hAAA5dDGFc3C2BxcKZkMHnw2x136roh8bj18
De Steen|Bram Vermeulen|1988|3hUvzV6UKpK7iDnXt7UlZISw2muttuqpy2b9z
Wij Houden Van Oranje|André Hazes|1988|378ZHNn8f60zON7EXjLdv6lg10acrgiolpqmy
Alles Kan Een Mens Gelukkig Maken|René Froger|1989|3h_DmulzTyItA0vNSrmpg1_w3v9xy5mi15qwk
Anne|Clouseau|1989|65nvOy8Lq_juNAXvhStS1DhA1baorg53k4nib
Daar Gaat Ze|Clouseau|1989|5vd_rzpkAUCC_gHDtr6y1idw19q8tgm0lf5ro
Ik Kan Het Niet Alleen|De Dijk|1989|65UUYkgGQh5_6_7ehsfYysFgv2d8sgo0fpo9
Zeg Me Dat Het Niet Zo Is|Frank Boeijen|1989|657b5WqrGhfbPlC8rVWkdnig25xeoosh9zem2
Blauw|The Scene|1990|652nC7e1PAgsX9tZI6IWPSjw19g3ppucql0bs
Iedereen Is Van De Wereld|The Scene|1990|65I93r78GtmTBaAv6B0q3gcQ3vcegvyj9oqax
Ik Wil Je|De Kreuners|1990|5v0fnAhquvYRcdqG6ilxhaUg5r2ml1x1pux6
Kleine Jongen|André Hazes|1990|5vigmUkAwnqeghWXoq2bGM3Aoobvo51go5k7
Limburg|Rowwen Hèze|1990|3hodAVvVq6QLUfk3rhP569kg3ojwhixeul771
Met Hart En Ziel|Tröckener Kecks|1990|37yGZpd3_gs3MueyPHS86i7g1i5ck7768ct4v
Papa|Stef Bos|1990|5vb6ac-bTqbZd5L9CG2VfMCQ23ijxd462qgoi
Bestel Mar|Rowwen Hèze|1991|3hq4hf2RRTKBSzJqQZKR6Z4w1cqkswki8xzkl
Een Dag, Zo Mooi|Tröckener Kecks|1992|37eg9bJ6u3yWMvwLMuDkYZpQu61lwwhyz1oy
Mia|Gorki|1992|37GQE6ijrED2cz4qHZlVjSHg2qi3o8bc3tte4
Ome Jan|Willeke Alberti|1993|65aP1lJLvW1kE-fMXKxn3Afgpzdkhznmlfu7
Vrede|Ruth Jacott|1993|37IZxnnoEQOibyrPIiGFP1VA3vlr6058r0los
Als Ze Er Niet Is|De Dijk|1994|5vdmPepEAcASSaHiv7vruyjg14xj4wcau9800
Dromen Zijn Bedrog|Marco Borsato|1994|65_J4M-NHo76wVRacEVfqV8A1uov8errxs5nl
Stil In Mij|Van Dik Hout|1994|65sVV6C1S_JiOJVHq_Hn2WsQ3emjgqqn7gw1m
Waarom Nou Jij|Marco Borsato|1994|3hkC6YXFfpbEQ5vQ3fAgJbZQ3g2r4exie1cfp
Ademnood|Linda, Roos & Jessica|1995|65PuPNjPj0zYwkJ1xcFsH8oA2totfqtce3i12
Het Is Een Nacht... (Levensecht)|Guus Meeuwis|1995|37t9MLj9NmSl1AkdxeyVW3CQjjw50b3pmxce
Passie|Clouseau|1995|5v3lLz2h9MwSF7jpZ4_cswfwppr57wtdqf80
15 Miljoen Mensen|Fluitsma & Van Tijn|1996|5v4rZV03S8ji6OMXyB4_JE5A18xv7skdtqac7
Avond|Boudewijn de Groot|1996|5veCiOqbf7Hiu56qXETPVYpg28ludbph82mgi
Banger Hart|Rob de Nijs|1996|65vqlwlZcbWIIV5kyKh-a_Og18j112oyyouno
Per Spoor (Kedeng Kedeng)|Guus Meeuwis|1996|376x-ZGOjYEFCnlQJa7-8Brw1jllqoeckm1aq
't Dondert En 't Bliksemt|Guus Meeuwis|1997|3hFOxdEpo3nHEKrX7NfpBWWA2pt2su6r69ur3
In De Wolken|De Kast|1997|3hNF-7nJKFi-X84jQgsDvPbA22v6xmm13yyy5
Liefs Uit Londen|BLØF|1997|65OzTXqkUZ-bwjRP_MXWAgWQ5igwxliia3b1
Op Fietse|Skik|1997|65jQ4NJrSAVgaxSU9vpw-sHg1o2fd4cvav82c
Toen Ik Je Zag|Guus Meeuwis|1997|65sKuO7xev7F_6fWvRbCCe4w2zyx1eim2kkob
Afscheid|Volumia!|1998|65pkHDovqrzI5pZhPR7YGqNg3livw49cghkru
De Bestemming|Marco Borsato|1998|3h4acJUNWnxl56wSwuEGvkPA1kcp80a20f8ax
De Kapitein Deel II|Acda en de Munnik|1998|5vBB8MV4WMWAX4UPuQTFFJCg2m6kn8ki8nfyf
Het Regent Zonnestralen|Acda en de Munnik|1998|65Jhu5py--ppKSt-RE4JsPAw1lt77fttrf4rt
Hou Me Vast|Volumia!|1998|65JPrR40y7sz5YbEMTXhibowxlej9qskwwlb
Niet Of Nooit Geweest|Acda en de Munnik|1998|65eZqN7z-BnAESoWNUrkoPag1u5dhkm22ivyf
Heyah Mama|K3|1999|5vs_muiJGtAs8BFIwtvpfNJQ29okp8ax5ogcr
Alle Kleuren|K3|2000|37tbNu8NVjT5TdO0aZh6AJ7Q1b71dyyo6aw8i
Dansen Aan Zee|BLØF|2000|5v5QMIx3BVG1b6sp9UXr_uWAs3pqh6xrl0l6
Onderweg|Abel|2000|65L-PLKBZfA-lL3fnF8xsC8Qyaginr20n842
Zij Maakt Het Verschil|De Poema's|2001|65SKF4G4dL3G7nu3QwNKGEDA26h9g7qhangf9
Bagagedrager|Spinvis|2002|37PuePBsrnGCMekIhmgp0jLQ1vzx2bdviezlg
Bloed, Zweet En Tranen|André Hazes|2002|5vDWB5cViPTE9AePwAUoEKUA2enigvuvmhg2
Brabant|Guus Meeuwis|2002|5vfZpayd-qE4odbniIDACQBw15z4trc34gj2h
Afscheid Nemen Bestaat Niet|Marco Borsato|2003|3hdhuL05m3MBWaHu7tMpuJpw3eyr1zxrpm956
Heb Je Even Voor Mij|Frans Bauer|2003|5vcwcwkkYy5lEt1Oe67c8TGQ3fygpybmmoqo8
Omarm|BLØF|2003|65ABaninouqRtTXHVH0lFZ6g2vsg3lqirrgmz
Oya Lélé|K3|2003|650gGXydhts2_M8dpR2BqDOQ28o65cz7fxatg
Holiday in Spain|BLØF|2004|37rBxobZtKKIVSsVQwJ458fw2mq5q96hnbsar
Als De Morgen Is Gekomen|Jan Smit|2006|37cpHyyM4eEnfMcMjtdI2Lfw68vq5wcnw6q1
Rood|Marco Borsato|2006|37mZgb9_h2VVokQ54Z-5zjQA19ymioxyysj8p
Schatje, Mag Ik Je Foto?|Gebroeders Ko|2006|65IEN74s0g3n6d083VRPyBhQ3mumal74fgyis
Alles Is Liefde|BLØF|2007|3hKwpsU4oC3-pniLyZ-Tg7Pg3ieqgjd1oum3s
Father & Friend|Alain Clark|2007|37shYwbaqqJeGUt1ZW5ecXTQz1hs07zdfals
Jij Bent Zo|Jeroen van der Boom|2007|3hhyC7almIsQ6WB9_59KYwMg1oekx6fpm1i9c
Kijk Omhoog|Nick & Simon|2007|65gqKLgcLU8ZGrHx_CT5owsw1qedaa55tbxip
Maak Me Gek|Gerard Joling|2007|65BWOrjSr3KdPaPdaIDhtmtw1dvmhti7y0thb
Pak Maar M'n Hand|Nick & Simon|2007|65SVC0y6hWsXTCXl57aDI7zw5z5glsqxbc5f
Rosanne|Nick & Simon|2007|5vLu9qGj51TtKVdOAJBMVQ8Q30t94vdoatvyr
Wat Is Dromen|3JS & Ellen Ten Damme|2007|5vxsi0EeJM0BGzDp82GqtuQA3b9zh55y5cq23
Dochters|Marco Borsato|2008|37wDmBSoSAzCt-1SLri4c1Dg3hmj9zqf8cay3
Je Naam In De Sterren|Jan Smit|2008|37t3VVwfASqDq8twqLV1cLQA2cqp91czkn15t
Stilte In De Storm|Jan Smit|2008|3h3KVcb7_cf6L9aVYOFgJ_iggyv1ew97fkrt
Viva Hollandia|Wolter Kroes|2008|5v5wkuzLID69QalLYDTv8shA1eaaxp59bwllb
Mi Rowsu (Tuintje In Mijn Hart)|Damaru & Jan Smit|2009|3hH2t-8k1qGYQp6JOycj06gw32zv48kket532
Kom Terug|Spinvis|2011|5v_gRt7vbVZyTSBvKF2hkxGw2l2sn0ropby9s
Beauty and the Brains|Nielson|2012|3hSikGzC-3pSwmAa7QZ9Yn5w2nboedfcuxojg
Beggin'|Sandra van Nieuwland|2012|5vRd2XklX4dk3LZ1SZIgXhGQ30z5eht35ohpn
Oceaan|Racoon|2012|37EVFwAyfVq8w7yxgXsSuCVw2v209706g83zb
Simone|The Kik|2012|3hBlU3ICrGczs3GcMwi8c82w1azbgp9bu52ei
Dat Ik Je Mis|Maaike Ouboter|2013|65u0ZmPHqC9W_u3Y6eXxyC0A1df3oymkokvsm
Jij Liet Me Vallen|Tino Martin|2014|5vOdXrV_UE3odgOW-gr_37ig2sbcg8s86ra15
Sexy Als Ik Dans|Nielson|2014|5vZOJStJ61_Kj6GBQaY9uiuQ215nc1j5hylf2
Als Je Gaat|Kenny B|2015|37KcEXtGRjOSqiDzYvEDGTDAyi4jklgk1l70
Goud|Bazart|2015|65QR8iJ59P8UKnA-qnJduFJA2hz3xyzh0v3co
Links Rechts|Snollebollekes|2015|5vj5b6Eizj50b7tUOfGKcahQ2jpygurxfag6b
Parijs|Kenny B|2015|37CVrj2mxICfxarHuwJjuaCw2z6815t1gl7kc
Slow Down|Douwe Bob|2016|5vw3AeW74wZsxNzPR6K84cXQ2f4hsz0kbz3lx
Tabee|Guus Meeuwis & Diggy Dex|2016|3huujMd2lKz6FwaET9VLBJcw2bso03vv5s4uj
Zin In Jou|Yves Berendse|2016|65nDCZSiCUalBHw3C8YVJgRQ1sebgi19j4pda
Gek Van Geluk|Nick & Simon|2017|38c_LofsNCb-6HDyMSfkfkFQ262gbdxtjew56
Zoutelande|BLØF ft. Geike|2017|5vNSAgLw2eDXsIbCGTBWnsvQjbywn8ha742t
Als Het Avond Is|Suzan & Freek|2018|3hIXg13Tn3dquwYtvS_DuzjAgjsd0sied78z
Diamant|Nielson|2018|3hUCCKOpQkiMqLy4iYRd0T-w1d281aqois8yz
Duurt Te Lang|Davina Michelle & Beste Zangers|2018|5v_b-prGhMCz43ESm1fL6rNAojd1veocl6xy
Hij Is Van Mij|Kris Kross Amsterdam, Maan & Tabitha ft. Bizzey|2018|5vBaJ3z483JhXLHHMuQ-FNSw2irz2vpx9ca5n
IJskoud|Nielson|2018|3h9UB8vKZ0YFr8iJmzoDGQfwjtmqrknoqysg
Lekker Met De Meiden|MEROL|2018|3hKzcVZdthQM9uHl74Eo7pOg35al7dftwdivn|e
Ome Robert|Joost|2018|5vRvXPaxnMeFvJ6dLk88nMBw17k4ol0hj2ntp|e
Zij Weet Het|Tino Martin|2018|37ljGA2pbmKemo3M5XSFzxlw2cmdqhol5ye87
Bitterzoet|Eefje de Visser|2019|65LfGQsh5LHdRg97OeeBZAwA1i72oaqwv8br5
Blauwe Dag|Suzan & Freek|2019|3hOxh8hn6Vmu0qfGczYfLMfg20f572b77e5kt
Hoe Het Danst|Marco Borsato, Armin van Buuren & Davina Michelle|2019|3hcRT_rBSJApRjCKCE6VAyFg3i201l2p3wpsf
Moment|Kris Kross Amsterdam, Kraantje Pappie & Tabitha|2019|5vqOc69Y3iUXzxavoXV_B_RQ2v3sm3ukfuntu
Witte Was|GOLDBAND|2019|65n20u4hHf0bdqHr14M3k1_Q3ilx4h0ybaa3x|e
Ze Huilt Maar Ze Lacht|Maan|2019|5vole88OBjegbrRhKE9m-6Xg3m2h7ln8qkeee
Beuk De Ballen Uit De Boom|Snollebollekes|2020|5vMkk-WaUDum0eVs2C9J6xFgs9tv7nusb4vu
De Overkant|Suzan & Freek & Snelle|2020|3hPzGdWLq8YfcpQyjQ1BVYDQ1h5cz1g9iyd2n
Door De Wind|Miss Montreal|2020|5vi_ki0DcR66CXNKHOqKn-yA2ctsn4awnehu1
Groter Dan Ik|Froukje|2020|37Pge2CJBHUxojpNg5wcg90A18yrsqyuu2elj|e
Hallo Met Mij|Tabitha|2020|5vXYYqjbn7EJ1yQgj-ls7lcAm61c27ermplr
Ik Wil Dansen|Froukje|2020|3hWJRYyFbu1-8RjwMwXMaagw3qo4s1ehcpkz0
Ja Ja Nee Nee|GOLDBAND|2020|5v_jsX0_sTdFC3d0rdBjpFMQ3oyiawiujyhut
Loop Niet Weg|Kris Kross Amsterdam, Tino Martin & Emma Heesters|2020|5vxlMdoqYrBINppI8L-c4a4Q45a4smx42z67
Waar Ga Je Heen|Emma Heesters|2020|37UR4Rne-3j2MKBmYYqOFbww20xelgqlzon56
Adem Je In|S10|2021|5vlvks1qYizQNexiOa6VPBaAa4akwhvs3z9r
Als Ik Je Weer Zie|Thomas Acda, Paul de Munnik, Maan & Typhoon|2021|5vgGoLKr8EFNXNfHrDzRRvoA24e42w4am18cw
Amsterdam|FLEMMING|2021|652W-Hw__ZxYnEw8QKRzYloA28ofb3ijjw9p8
Dat Heb Jij Gedaan|MEAU|2021|373O5wUcKEIEGGhmB2QrwgEQ3l55az9mreu1l
De Langste Nacht|GOLDBAND|2021|5vQIWOeakur2qepFffut10JQnwj8avu7jkp6
Goud|Suzan & Freek|2021|3heUMG6A7DZqdTja4WJqAnnA3k4piw2uvez8w
Ik Ga Zwemmen|Mart Hoogkamer|2021|5v44xHKFtN1UMmCyCbhq0nwA2ui61c3k7l4hv
Lichtje Branden|Suzan & Freek|2021|65hRb0Hp2w8F4rGYeSGCRWLA3ra050x0t9aj8
Noodgeval|GOLDBAND|2021|65LldEWZSNBorzP0Y6iKz8kg10zrblcp2x18x|e
Vuurwerk|Camille|2021|65SghpUsmzCpeCH5Pke10unA37k5wbte1wwoz
Als Ik Met De Wind Kon Dansen|Bente|2022|65f3D6Gi8Iei2ZFjylIoohlw3rmi75gedmnkv
Automatisch|FLEMMING|2022|65DO8cEr4R_RfxSYN2FPY7yA2229985h4mvmv
De Diepte|S10|2022|5vBi8tUbrUu3ow33Un_LplLw1klag6hmj6cnj
Engelbewaarder|Marco Schuitmaker|2022|65bPL93tTqn-Iq74CYu0UGOQ4stc6kx87gp5
Je Blik Richting Mij|Bankzitters|2022|65g1eNoSPh8WWrAyA2mrvWoAkjzg73wiz3dx|e
Ladada (Mon Dernier Mot)|Claude|2022|5vU2A1R--bIWJLGIkGgfn09Q2i5pn7v695ims
Paracetamollen|FLEMMING|2022|5vDJKql-p6iAy8KEsstkhACA1rooy3lx5auo4
Stiekem|Maan & Goldband|2022|659_kmd7kXeMNWzojfdBa2IQ18d7pwjvuynbm
Vanavond (Uit M'n Bol)|Kris Kross Amsterdam, Donnie & Tino Martin|2022|5v2xm07J-yD2bGYgqUQyeavw1huv4cbaojbh8
Anne-Fleur Vakantie|Roxy Dekker|2023|5v8hPRiS_SWlT15wh46l8Pkg2rrzbgfcm3wv1
Champions League|FLEMMING & Boef|2023|65oDHFKyYgv16EqueZthn9mA2uuv6q2bdma2q
Cupido|Bankzitters|2023|65mjiLUXAYBxnez4OLtCspAg1z71x3i9yipix|e
Erop Of Eronder|Pommelien Thijs|2023|658RHDbibSnCGKeD3Gh5appginna5n1mikcl
Satisfyer|Roxy Dekker|2023|65Pp1FFfhlYaNpmsx2JM1xKw2me11oqwu3la2
Terug In De Tijd|Yves Berendse|2023|5vRI64ah_pOpxuOvXHYF4mww1spjxukkxmdiu
Europapa|Joost|2024|5vSnaPthzMU5zLdR0OhDReCg24btc0ko8p018
Gaan We Weg?|Roxy Dekker ft. Ronnie Flex|2024|65x-iIYMhUC7wJWgSdXEGTwQ1nhve42io6s5d
Het Midden|Pommelien Thijs & MEAU|2024|5vIb3b0C9SNlUE6ZkWenj-0A3sm7ip9mhgy5o
Huisfeestje|Bankzitters ft. Roxy Dekker|2024|5vyYVW3SlB1dlEC13LrDpt7Q33crhfwosygbk
Ik Haat Hem Voor Jou|Froukje & S10|2024|5vx1xGjzK_btXqF2kaFtfkYA1p8qnsgf6uy10
Luchtballon|Joost|2024|650BTiojOWHRq3KAAWN0AQgA1uqjn7rhgmwn
Stukje Van Mij|MEAU|2024|65MDano4jSXqznjQyWpab7kA2mze1x8xbfulq
Sugardaddy|Roxy Dekker|2024|65dBCQUlv_L96l6dnGJ1XyFAg937llg0akbk
Vleugels|Kris Kross Amsterdam, Antoon & Zoë Tauran|2024|5vfUKwk_gKtdrX3lgDTFDbNwk4mc1wg97hle|e
Alles Wordt Beter|Emma Heesters|2025|65ULvQVkgilLzQYdWwbVIozA38qrcui6ua43p
C'est La Vie|Claude|2025|65Pr1WHaXHBrqddfmDyV8kww2cvambrkpxcg4
Echte Liefde Is Te Koop|Samuel Welten|2025|5vAh5VeDmb9_5kEA6gUKY0vA1rxmr7tywy0e4
Ga Dan!|Roxy Dekker|2025|5v-2l8ybdlLX8T4osUdQmC9Q3glv5tt5dbzzv
Ik Zing|Zoë Livay ft. Snelle|2025|5vlz40rakCUR5-Tb8GUyp0swb1unka0bu6iy
Nachtenlang|Donnie & Yves Berendse|2025|5v1R2JOodHLsBXQe6gWnwyAA35jh2psoxotpx
3.2.1.|Bente|2026|65iO3d6hBPM4dcUJhi3CK9rwsnxfm2w7sv1a
BOEM!|Samuel Welten & Russo|2026|5vKlRo3SURMbsDC_oehAZMMQcn5kzt77tj7e
Cheerio|Justen de Wildt|2026|658u8E2GP5UvcmMU2Q6rQH4Qhvg2i1ixozkh
Door Het Oog Van De Nacht|Flaire|2026|5vpc-oU395x98pEWUrGWvn7Qibzwgbo96lmv
Droom Jij Over Mij Vannacht|Yves Berendse|2026|65WceFKfKbRxSpPnyWSfg37w2veznn60k1qyb
Halverwege|Suzan & Freek|2026|5vwArUFIKvVkScGxoJ-Q-EYAagd6t22k7o3d
Hartenbreker|Emma Heesters|2026|5vBCEnkxrCoVFBpJlUNv_0zQ2y44ne2mzbl3k
Laat Het Licht Aan|Snelle|2026|5vwXZa8c2aSyUEcv6fYJqGIg2ow5b2hmpqil7
Loesoe|Marco Schuitmaker|2026|65bXSgiL3aR7R_xRHePpG1-A1zol51ioxp2gs
Maak Me Nou Niet Gek|Lil Kleine, Samuel Welten & De Amsterdamse Zomer|2026|65lKXEc01zPDfdvsra2436VA267778jvn2fyb
Parachute|Bente|2026|5v_uISL_trpgz2Owi2uPzXJQ1okwsdvlwbhr6
Pijnstiller|Suzan & Freek|2026|5vb1_39ou9vXLdzEIuo27wqAzi2cnuboczbe
Rapido|Bankzitters & Robert van Hemert|2026|5v1hKBKtru2FDywMrnPgCAhQ2y4npb1y7ajkb
Roze|Flaire|2026|5vvQw7x3O7OUJ9TTTaPm-QVgmqkglq8y2zts
Sluit Me In Je Armen|Zoë Livay|2026|65xODchSga0CktwrmTNz--Kw15grvymzwy5rg
Spijt Komt Later|Isabèl Usher & Kraantje Pappie|2026|65wfp-9yB46KxpuQdfJXZD-g16b77uh8k5ra4|e
SUPERSTAR|Roxy Dekker|2026|65VD5hVT-wg73HoDpmrlky6g1kmggxft68y83|e
Uitslover|Samuel Welten & Bankzitters|2026|65mC9v8zZvFg0RmIUjmQ5G4Agxbop3ur7u9i
Waar Blijf Je Nou|Donnie & Senna|2026|5vmgutq_HJVoG7OtyeDgnvag3my649kv732u8
Zij Hoort Bij Mij|Kris Kross Amsterdam, Jan Smit & Frans Bauer|2026|65j8LByLxtXkt4dc9tLm7cLgq9c8ygrv4crj
Zwoele Zomernachten|Rutger van Barneveld|2026|65Es73EaqQ6Y4dbeWYaTZqug1ownqdqtc6qfd
#Hiphop
Rapper's Delight|The Sugarhill Gang|1979|5vj7m8csKVUcN6byMxnLKKiw1nvgrotddb3z1
The Breaks|Kurtis Blow|1980|379uxHXfniMlfz5PTICWtong292clydhaxqcw
The Message|Grandmaster Flash & The Furious Five|1982|65eLiLq37FjWXy7qip9NhOvQ2od1qll97r85j
It's Like That|Run-DMC|1983|650_cAHafeu-3p11ZYNnAd0w3p4vmgrt8f9hx
Fight for Your Right|Beastie Boys|1986|65ge0brTvhO8aUJaEAhIXdNw29r2uzdep4ymj
It's Tricky|Run-DMC|1986|65w95fpHsakeKqvCGlBHlDtQ3nx9snppq0fen
Walk This Way|Run-DMC ft. Aerosmith|1986|5vDH2wOu3K4FSKQCkkDjQtDw9m9bnp9l4294
I Need Love|LL Cool J|1987|5vwcqAu8bxt20YxA32REZfhw1tb5pvv4n3zye
Paid in Full|Eric B. & Rakim|1987|65581f-wCQXWmKypCBSgbxsg2ullt0dfuz6jx
Push It|Salt-N-Pepa|1987|5vQkJHAsBEpFzNQHidqfvVCQ2jrjkt1zlxyr1
Express Yourself|N.W.A|1988|5v1_YK0JG-D5MQW3bqx2n-OQ3rd4n1fdk9ln8|e
It Takes Two|Rob Base & DJ EZ Rock|1988|5vRxex4EvmvTPBfCuvX3A1vA1fbgrfq3pvddm
Straight Outta Compton|N.W.A|1988|65gIw9yCOqui3XWLi0yIt5Qw2m2glq6v9yaq1|e
Wild Thing|Tone-Loc|1988|5vftPFS9I9hwE-tgCfwkF7iA28iwkm2mz3bsk
Bust a Move|Young MC|1989|5vA7Isnk1rpj8VGx4oeViNaQ298gjqkzqba88
Fight the Power|Public Enemy|1989|5v4WEyFzXux_JWDEUMH5A0wA1cfvq8o809n6i
Just a Friend|Biz Markie|1989|65_LEvDWLWd9qyf5GMa_Rx_Aji32c8rpjjsz
Me Myself and I|De La Soul|1989|65WfmxbukxKyUmf6jf11gfyQ2q0gi949xq63s
Can I Kick It?|A Tribe Called Quest|1990|65CfgYVMeX-GYCCAxmEV1Lqw2igy0znj1nc4v
Ice Ice Baby|Vanilla Ice|1990|5vLeJ85wZz-OAw58eQhOpaEQ207pzyplu543i
Let's Talk About Sex|Salt-N-Pepa|1990|5vTLoEMdZ7VGNGTaKrcjjQrw1cwejcb4uom5w
Mama Said Knock You Out|LL Cool J|1990|5v7w5Q10A4FELiM1-hEZVr2w3hlwjq57lbuzd|e
The Humpty Dance|Digital Underground|1990|65HMCEJC8RugBhzIbVVM-KEg1vtw100hva4t5
U Can't Touch This|MC Hammer|1990|5vHZadavgA40POnGC5sghymQ2zohjo8agcln5
O.P.P.|Naughty By Nature|1991|5vLW8JUZzPq8ZnrT6EX3h_Tw2crhm08zl0pdv
Summertime|DJ Jazzy Jeff & The Fresh Prince|1991|65eSVRaraNA7mR8cMpBBbo9w1pdqsoqar2wtt
The Choice Is Yours|Black Sheep|1991|5vNEfK5PQxnZdB1pgeYiESEw8plezrrewswg
Baby Got Back|Sir Mix-A-Lot|1992|5vJ71JiJWQkdm6nV3jJg1RaQ36j5zlq8d0xl6
It Was a Good Day|Ice Cube|1992|5vbpxciEWPCL5rupHJsLK9Rgwprgyxdny4d4|e
Jump|Kris Kross|1992|5vulssimwG0SS19FJpNRPSPQrzr3ug7qslw1
Jump Around|House of Pain|1992|65G_9GFZMnvIX-87kzS_VciQyudy7epvs2ts
Mr. Wendal|Arrested Development|1992|65ouXQ9T1JVcvArBIFTjJsuA3mh8nxl9uq0hx
Nuthin' But a "G" Thang|Dr. Dre ft. Snoop Dogg|1992|65-gAraNh3gI2faM-Om7ZOSg230iasxk3m01k
Rump Shaker|Wreckx-N-Effect|1992|5vQJn-QyGmEu7NQ2jI_aiGsQtyd1v9iyg4vk
Boom! Shake the Room|DJ Jazzy Jeff & The Fresh Prince|1993|65hJN5YB0rcAzH9UDg-Sgdpg10lew1r7crzs
C.R.E.A.M.|Wu-Tang Clan|1993|655V0yeP89QdEC3JQnQOsMAQ18gjesf8jbw0w|e
Electric Relaxation|A Tribe Called Quest|1993|5vGxrygzqNcc55qXxuvbJspA1pikleci2x5ly
Gin and Juice|Snoop Dogg|1993|5vWEaHfgRTW6TsV9S69TOxxAjshm6wl10ml0|e
Hip Hop Hooray|Naughty By Nature|1993|65uHpdQ6XV5zeFt1pFTMBtEw3am20k8cefygu
Insane in the Brain|Cypress Hill|1993|65Fa7cN8c6oY-bW_qmRVubyQ1ncvtwbriiue5|e
Shoop|Salt-N-Pepa|1993|5v_0ORMA9rdvV1bbe6Z6G0Dg1vykpot38847u
Slam|Onyx|1993|65VSPpIZzqY6eG81j7SSjQRQ12xw1dmaltbzo|e
Whatta Man|Salt-N-Pepa ft. En Vogue|1993|5v7Wxr-BohnSlipDZ5COeVCA27s08lhceauhu
Who Am I (What's My Name)?|Snoop Dogg|1993|5vZ2KFr2K0pFS1HjUtSFaQzg1i0onfxxhlhsb|e
Big Poppa|The Notorious B.I.G.|1994|657_Zj1KJzH9inUb4eFJFJfw196w888ohcqgm|e
Bring the Pain|Method Man|1994|65t3vEUBwYH6-4haPMOdwKZQ1s2nph3q5q9zv|e
Juicy|The Notorious B.I.G.|1994|5vKvg3ZWArrnw08mz-URI2Jw13ebq454h6lba|e
N.Y. State of Mind|Nas|1994|650ntVLyB_-ugMXD1uGC0RKQ1zhwj9tk81q7d|e
Regulate|Warren G ft. Nate Dogg|1994|5vXS9eKsNTcvNqql-0DhjcEQeckqd7obaz8x|e
Sabotage|Beastie Boys|1994|5vXeMY_vRVHemHoR-TkCXt5w1xn15ist7pvjr|e
California Love|2Pac|1995|5vf4xeHLUvc-c_G8BgQ3rtEw1o4faxmmnxogm|e
Dear Mama|2Pac|1995|65kh3jMrpl7KEuUur934w7Ug8065waip1dq1|e
Gangsta's Paradise|Coolio ft. L.V.|1995|5vkY9gWvip6Xb0Ohu18KgZnQ2h12t3nm4w5bl
Hey Lover|LL Cool J ft. Boyz II Men|1995|65_rHLwqzptBP1PVg7uHcGVA20x5vyy3e4n8f
I Got 5 On It|Luniz ft. Michael Marshall|1995|65f0Q1tzuYFEiBf6Ph7C04DA2x2mh55ozvwnm
I Wish|Skee-Lo|1995|6557urtjt-htTKzA34PaAmxQ1q8ym5jel2biz
Shook Ones, Pt. II|Mobb Deep|1995|65VxBgzjTAXPwf18hWHj27AQ1xrb7yj4z2qkz|e
All Eyez on Me|2Pac ft. Big Syke|1996|65_Rmnq_A3c4tlTAvIA3B_rA4k7ccaiuwovd|e
Can't Knock the Hustle|Jay-Z ft. Mary J. Blige|1996|5v1E2bwS5J7lD8xXNJlLolhAjwanuojuu69o|e
Hit 'Em Up|2Pac ft. Outlawz|1996|5v2PlzmzUAKFfA_WPRqFCa_g2j31o8k65drdz|e
I'll Be|Foxy Brown ft. JAŸ-Z|1996|5vOkVQnBTmbNEGH6VfZNjeTg3v1bt38o3zgtz|e
If I Ruled the World|Nas ft. Lauryn Hill|1996|6564D9Xs_ejxyJQUhGIlN-wQ2a6h9r6rdz885|e
Killing Me Softly With His Song|Fugees|1996|65JM2e_bgBajYuUZ3elwLzZQ3u2qc1x5mhtb6
Ready or Not|Fugees|1996|5vAIhAZ4ppkSqRuDadPAXGoQ3duh5ebebegqh
Tha Crossroads|Bone Thugs-N-Harmony|1996|5v1JOffY0wSpeBjk8Cj6OVEQ189apqty5fyda|e
Feel So Good|Mase|1997|5v1nfh8iqjxXqQgyQAuCBZhwndvtfjimqlfe|e
Gettin' Jiggy Wit It|Will Smith|1997|5vU4rzjQ_NhnU2S9mb9Y2RTw37hv5nh8f957n
Hypnotize|The Notorious B.I.G.|1997|65YIJuYxurg7hk25VYjHYbfw2o1d2qwppueyw|e
Men in Black|Will Smith|1997|65-AAYsGHjFfNann4PEqfZzgi566k7xndv8r
Miami|Will Smith|1997|5vmBHw5uGPPUKVfRzruriyPQ17vfhz1gqcvpa
Mo Money Mo Problems|The Notorious B.I.G. ft. Ma$e & Puff Daddy|1997|65CYpJBmpBQo6zQyIccIoy5A1y97qv220s9hb|e
Put Your Hands Where My Eyes Could See|Busta Rhymes|1997|65kVx7lM9uvFN4lPtf-wFalQ2lhx355aiziwa|e
Changes|2Pac ft. Talent|1998|5vJ_ywA2ICvtStvPANzm0lBA2ml3lpnve3ej4|e
Doo Wop (That Thing)|Lauryn Hill|1998|5v2SxwjxpK0CLhiKdezXYrdQ71h2275do9d5
Ex-Factor|Lauryn Hill|1998|5vSrFNcfFb2wVEGag-J2K8jQ1wigxnhg8h3fe
Ghetto Supastar|Pras|1998|65vta9hgNjUyaA6KTm54uKNw1127nv65rcz1m
Hard Knock Life (Ghetto Anthem)|JAY-Z|1998|65h54ay5jBqFRBWAvmWHbVWw2kjs0oi7fjh7w|e
Intergalactic|Beastie Boys|1998|37VvZu3cMjPiCr8aeyws8tDA3l0qthiq7bpjq
Ruff Ryders' Anthem|DMX|1998|5v82aaKb1bj9LYN22KdQpDAw2q0shs6kjmdcf|e
Still Not a Player|Big Punisher ft. Joe|1998|65AKsSW-eoEBlAbDr7yyk_JA2t089743tr6p3
Big Pimpin'|JAY-Z ft. UGK|1999|5vUzViDMBBQJ_DrI19evfP3g28iw9q52irnh8|e
Forgot About Dre|Dr. Dre ft. Eminem|1999|65NBgFb_Fy6DsFd_X0VwKH2Q33jy1neilh551|e
Ms. Fat Booty|Mos Def|1999|65vpN3ZzCUZgw7T_LfYTPG4A149t6mxt1lx9o|e
My Name Is|Eminem|1999|659mX1KylLgt15RTv4zpvp1w3ne1xzetineru|e
Party Up|DMX|1999|5vPN9NOcTERTM9TsP6jO3d-g1yz63js7vrwq3|e
Still D.R.E.|Dr. Dre ft. Snoop Dogg|1999|5vA1qf73Ti-SDV7pWCITtlkg36hpmg0ypiakw|e
The Next Episode|Dr. Dre ft. Snoop Dogg|1999|5vkROmECDHfNUINLuFQalwyA20n676iufzl6r|e
You Can Do It|Ice Cube ft. Mack 10 & Ms. Toi|1999|65e5smFK3u64PygYAtF-Py0A3jqm2fxrm9xin|e
(Rock) Superstar|Cypress Hill ft. Chino Moreno & Everlast|2000|65xwJHTJy8KXj2Qb_MkYq2NQ2f6f69mdzgapz|e
Country Grammar|Nelly|2000|5vhDeXFyB7knvF2rIj7bezjA8yzjuy2jytcm|e
Gravel Pit|Wu-Tang Clan|2000|65U_JCqZ66Zmg2lUk8prk26w37p1ovzp2c9ig|e
Ms. Jackson|OutKast|2000|651BH3FVr8XKpuE8EP1-DgeQ1kkuk56823god|e
Ride Wit Me|Nelly ft. City Spud|2000|5vYyVO1UPRju0NhIwYptJj4A31gtlgsavp3e|e
Stan|Eminem ft. Dido|2000|5vUyWKZnGKJv539qKeCw5L7Qwq6ixxzpllfx|e
The Light|Common|2000|65GSW_o4cepRtzsTIrdMyosQ2y876sesvzuqk|e
The Real Slim Shady|Eminem|2000|5vntAEnHulObThoKIi9cU59g5cftabzruhsr|e
X|Xzibit|2000|65lfQJyb5QqoLXwka8eOXyWQ1t8dx50f11j0m|e
Always On Time|Ja Rule ft. Ashanti|2001|5vZpKj0ArIP1hq2bzJn-R58g2n5pjqo13a2e8|e
Break Ya Neck|Busta Rhymes|2001|65JFRQ5znX_ZB-PEO6xFYeMQfeqnn0hh2mek|e
Get Ur Freak On|Missy Elliott|2001|5vyDkSN2BGEKian9bL8-jxvg130e33weufs45|e
Izzo (H.O.V.A.)|JAY-Z|2001|5vz1t8T98zST6e7-G5f3K9Ww2awt2yzhai5j9|e
Lady Marmalade|Christina Aguilera, Lil' Kim, Mýa & P!nk|2001|65XB4-k_iop_O1t93uMSQH5A2j6nfurpvugqd
Lapdance|N.E.R.D ft. Lee Harvey & Vita|2001|3hAqdvlR3PXk1rdzhuH9ORug3910v3b6gkhk9|e
Let Me Blow Ya Mind|Eve ft. Gwen Stefani & Stevie J.|2001|5vTAtr1CulU43QjhN33QP47g3n8yh9eweyx41|e
Livin' It Up|Ja Rule ft. Case|2001|65ICqxlMeYiTpmS2zrwff3ZA1phxa3sjmr5kw
My Baby|Lil' Romeo|2001|65vH0qomcu66jl6_Iw48VFyg1qy05sqx6risu
Purple Pills|D12|2001|5vH-BFJ9YIYMxtv1K2J7LOMg28g4dbicqktj4|e
Beautiful|Snoop Dogg ft. Pharrell Williams & Uncle Charlie Wilson|2002|5vSvRrJeahPZVbiH1NhO23WQhe7kl6r88uo9|e
Dilemma|Nelly ft. Kelly Rowland|2002|5vH8diFQpN0YIfsUnR6cw2ZQ3gi5kd236o425|e
Get Low|Lil Jon & The East Side Boyz ft. Ying Yang Twins|2002|5v0vsjI2xc7ouu3I_MaalJmQ3invsf6950ldj|e
Grindin'|Clipse|2002|5vwQF4wxTfhYpR2LAiCaiXGg9opkid5lhig2|e
Hot in Herre|Nelly|2002|5vfPVzACKm1hCCuzV0OrcEyA2eumfmmucyv8g|e
I Can|Nas|2002|5vD3HspZpT2aOZYiphoKmYpg25dcczvf03e0n
Lose Yourself|Eminem|2002|5vvTODoCjb4ih-kS_IU6afmw3ahh8o53zwx6h|e
Without Me|Eminem|2002|654mdkNrjvDZIsrzRzMM-0-g3acfukg1hpt93|e
Work It|Missy Elliott|2002|5vQv2hePE3cpek0xT3FIZ0hw2t5luani7uxzb|e
X Gon' Give It to Ya|DMX|2002|65j446jQU0NV3f-J7uw5snwAdlsdi2qxet21|e
21 Questions|50 Cent ft. Nate Dogg|2003|65x49rpPS_I138jYF_cji4eA1kf3s01n6mfe9|e
99 Problems|JAY-Z|2003|5vy63w1K8HE7mKDzni8b61-g3i9uuxhnmtaq2|e
Got Some Teeth|Obie Trice|2003|65S4IDM2hehlh_rfaqrZWqeA2yy74c6pnh9d4|e
Hey Ya!|OutKast|2003|65aOxQFHLK7wIf4DQ2WKKYtA11ujhdk9f96n1|e
In Da Club|50 Cent|2003|65o-oGRs1Z3oyD1E6hVc7Dxg1ig6bstzk84zq|e
P.I.M.P.|50 Cent|2003|5vxmsJgA0s0jQnrxewGr8SEglgvmx91msoj0|e
Roses|OutKast|2003|5vE90En8PV9SskBarwkx2Vnw37bwn0r1er21a|e
Shut Up|The Black Eyed Peas|2003|38zsrE7CjGc5T9RmgYDFWrxw2183p44h08d6b|e
Slow Jamz|Twista ft. Kanye West & Jamie Foxx|2003|5vK1PhqahgYjr1TtlZsRHUIA3sj337qz95u4y|e
Stand Up|Ludacris ft. Shawnna|2003|5vWtbkuCd3LHsaouAMP_8UzQ1lw6718tu5ewx|e
The Way You Move|OutKast ft. Sleepy Brown|2003|5vx97OzFp827lK_fcUUlhhQA2j4xuv4zqrn29|e
Through the Wire|Kanye West|2003|65btL_pgWmDMHTSD_-HMSiMAot3jzg2tw6j|e
Where Is the Love?|The Black Eyed Peas|2003|65We1uKe70GtpuShpg-h59MA1fwwd8t0roccc
Drop It Like It's Hot|Snoop Dogg ft. Pharrell Williams|2004|5vlWLg65CpYHxg_N-gdNrMowcred5iuo4uep|e
Dry Your Eyes|The Streets|2004|65RZhgS3hR1Sb2F-iDd2pFgAxsudx6xmnzom|e
Fit but You Know It|The Streets|2004|5vnN1Z6K63H9urbcXFu4RNSg2e36nfyb72e2i|e
How We Do|The Game ft. 50 Cent|2004|65T20fH_HvUDp6rKyu0poAxA1ekw0dpjtew1w|e
Lean Back|Terror Squad ft. Fat Joe & Remy Ma|2004|65G0EC1CuC6iExKvcy3sjIXQ131b03uhubqsw|e
Lonely|Akon|2004|65hlQNaQhZp5FSV2onhPgQlQcj47axn6ybj2
Mockingbird|Eminem|2004|5v0EV9raCTPDYZ0zNR3aLt3gdxsqfgtln2g5|e
My Band|D12|2004|5vbSSJ-o6_xhWiLqZwvLIohg36b536kylv5bb|e
She Wants to Move|N.E.R.D|2004|65EixUHwH36HPK_lDl8RyEag9zjs79hukc17
Candy Shop|50 Cent ft. Olivia|2005|5vnJ_QDswsSzMUor2SRw2aeQ36hlo5kat500k|e
Gold Digger|Kanye West ft. Jamie Foxx|2005|65D1KfWmbb3iBTZsyFvVmOFQ1c0lcalntzw0w|e
Hate It or Love It|The Game ft. 50 Cent|2005|5vusdtIZBnNZYGtrWVdXzTPg2x1z7y2a6zity|e
Just a Lil Bit|50 Cent|2005|5vUGT3jsmkoYoSPnWomxNxrQ3n1qc6a71rgix|e
Lose Control|Missy Elliott ft. Ciara & Fat Man Scoop|2005|65I07-tvt5NZ1kfQVsgY8O9g2vks9oxf56im1|e
Remember the Name|Fort Minor ft. Styles of Beyond|2005|5vGew5lM38HYRaEpLF3ghPog27hbl8hjmxkh2|e
Ridin'|Chamillionaire ft. Krayzie Bone|2005|34EZUrsDjL3ANznxlQIvV_xQ1un6mm5fyii3g|e
Touch It|Busta Rhymes|2005|6505GyBIkyIV2n-AP4Yrr47w3ikpkcbfp6t5q|e
Where'd You Go|Fort Minor ft. Holly Brook & Jonah Matranga|2005|5v8d0KWFm3Qvgr8b-D76HwyQ1x2oaukdhn5lu|e
Hustlin'|Rick Ross|2006|5vM8eZuM-RNRLWLPMNc-a7Zw1h1jf7n48rwgg|e
It's Goin' Down|Yung Joc ft. Nitti|2006|5vhlxHneEMMthGQzcaqsis1g1d75wjz5xvm30|e
Money Maker|Ludacris ft. Pharrell Williams|2006|65hVuyvvgfimPDxFMUMvYj0Q1debqwixh3heo|e
Smack That|Akon ft. Eminem|2006|5vgNRhpaM73V-d7uXmVBMrcg3fjfwdrct6y8w|e
Ayo Technology|50 Cent ft. Justin Timberlake|2007|5vTmRzYQsaSe5gszJaIOkx-g2ldmxb4yytk76|e
Beautiful Girls|Sean Kingston|2007|65gtmgKIKrA4GkWACJKxl0Ww3fhgj4z03i5j4
Crank That (Soulja Boy)|Soulja Boy Tell 'Em|2007|5v2gv2G-49jsDgPq4tzo967g27hrfl9itciw2
Flashing Lights|Kanye West ft. Dwele|2007|5vg8_a4PaokuwtC71n5FQfsw28a999jsm2kq6|e
Low|Flo Rida ft. T-Pain|2007|65TFMGFtfisQjlywui9qGhQQ3rtoqf5u47u1q
Paper Planes|M.I.A.|2007|65MAG2JOLgOpS5MQ7i2FMsUA3jdiafkdzdirv
Sensual Seduction|Snoop Dogg|2007|37DDgFf9oEh5ZUorWsTMjc5g1ss72ema7ncop
Stronger|Kanye West|2007|65fDDnT1CD98ytTGDIeDlCUAmn8jh3vevfox|e
Superstar|Lupe Fiasco ft. Matthew Santos|2007|5v7SYnPXNGIGnA6v4rtQiQVw2kvl4tlea4p0k
This Is Why I'm Hot|Mims|2007|65rKOuIsoXpW-Tfk8ApQejmw3eqscyi5d12yz|e
A Milli|Lil Wayne|2008|3h6NHyhypB_S6AKR8p_eltYw2be5rh5whv7t2
American Boy|Estelle ft. Kanye West|2008|65KcoBmLXakppJG31uJ-HKDw3jcr918k3dsoy|e
Dance wiv Me|Dizzee Rascal|2008|37uI4Hva4j50_4etL1fTmK_gf96t2jmd056y
Day 'N' Nite|Kid Cudi|2008|6545gvtCPthxIOxZOZpCMMEA2t34my8gftbrp
Heartless|Kanye West|2008|658KoAA0Klt57VJPQLzVXwuA1bymkdx8npakj
Live Your Life|T.I. ft. Rihanna|2008|5v9VyyfrdDlW5j65BGFQtQ8wtwfb3e4s2dp4|e
Lollipop|Lil Wayne|2008|65BVf22iURmilQTw0SnEcWLw1zvdwh1ukipmv|e
Wearing My Rolex|Wiley|2008|3eQ3rKBq8mx5peb6bc58d0VQ3ls18yy8ufqqx
Whatever You Like|T.I.|2008|5v0tLGh_chuP1ABFR9OlXTVw1g8sre1ugh3n4|e
Best I Ever Had|Drake|2009|65sLAek_BRfUJmWcOMX-hSsQ2boy9tfkctr4f|e
Bonkers|Dizzee Rascal|2009|37cCePC5fWPf5KoDqFp-Ve9g2k58x462mpxvu
Empire State of Mind|JAY-Z ft. Alicia Keys|2009|65ENSLxZYds1om70sLrfM3jA3sxcrw741elvf|e
Nothin' on You|B.o.B ft. Bruno Mars|2009|5vl2qnRvsaouO6R6QMynN2Rw29x8yfzvkdfoc
Number 1|Tinchy Stryder ft. N-Dubz|2009|5vfwInoDSA8WLQ4kZQVm7wIA2wkhhuf89o8ka
Oopsy Daisy|Chipmunk|2009|65YGxq0eXOKjdtLjD6Wg0dZg1zjjpp16lmt6h|e
Pursuit of Happiness|Kid Cudi ft. MGMT & Ratatat|2009|5v5WuXvD9VQfTXJpZpyB5jnA3q5zvxwt60yub|e
Right Round|Flo Rida ft. Ke$ha|2009|5v-HkecQkiiMzEqAwxJwafoQ2wu1146z2vsvm
6 Foot 7 Foot|Lil Wayne ft. Cory Gunz|2010|5vxuTo4aPMNigjJBDRvL_YcA9oh5axdmz2b1|e
Airplanes|B.o.B ft. Hayley Williams of Paramore|2010|5vjo-PWUP2xItS-qBIdSBreA1vtsiq86shhw4|e
Black and Yellow|Wiz Khalifa|2010|5vHpwwcKmmn4d3hJbtLw6JmQ1jtjjd9jmmzyi|e
Like a G6|Far East Movement ft. Cataracs & Dev|2010|5vcAs8aRg6Ymse0AtgpzEvdQ3q0evnkph1vdx
Love the Way You Lie|Eminem ft. Rihanna|2010|65vXXgbwOnYN1eJRq-CqGGEg23zlc3b9g1hst|e
Not Afraid|Eminem|2010|5v2Y9br_Qtzs2WE2mKm65FNgw9i9djbe5ekd|e
Pass Out|Tinie Tempah|2010|5vz3urrC5aXX_bx4H6oL1j-w1ua8g1mmfofp4|e
She Said|Plan B|2010|37NkrY_LaSx4FsSphwTgiwag1pqteahzg6p40
Super Bass|Nicki Minaj|2010|5v2SynZ42Z21D7exAvTQ-mDg3m097s5nvl447|e
The Show Goes On|Lupe Fiasco|2010|34KjP2ioH-qeXj0C5ERNLjmg2xsmasna6rvl4|e
The Spins|Mac Miller & Empire Of The Sun|2010|5vkPGK8p4v3BgJIQdi44yg1Aw3nqhnxpveze|e
Written in the Stars|Tinie Tempah ft. Eric Turner|2010|65Tk_fx22qASZB9-tzPG2tqg2r2i4vezphmf1
212|Azealia Banks ft. Lazy Jay|2011|5v8kVmePre2G7SGMBP-MuMfA2t8ejdwgyobas|e
Changed the Way You Kiss Me|Example|2011|65dkKB7MhgEhSWlYjjrVRi8Q3cnhorg886s09
Earthquake|Labrinth ft. Tinie Tempah|2011|65VUg6e1yfwFMqva2FlmztVg2h7beq86obput|e
Good Feeling|Flo Rida|2011|65v5Yo27ehWnNKJ5vaHPIAXw3sbli6ya1iwri
Headlines|Drake|2011|65lW4Cq5dq-5JFfx190IUmuQ2k5d0v0h80bxi|e
International Love|Pitbull ft. Chris Brown|2011|65CbDJBHY0BJDWP8KVxIvxEQ3359pszfgfks9
Rack City|Tyga|2011|6552hfuwdysTN-TaLgCirY1w3jhfcizscapvj|e
Read All About It|Professor Green ft. Dolcenera|2011|5vimrnFbkWzZdlcK0vvp4X4w3l3ve1lh78yqy
Stereo Hearts|Gym Class Heroes ft. Adam Levine|2011|65TODVA9-TdvwU2HJpobRUYw2bo2rtxpligfx
Take Care|Drake ft. Rihanna|2011|65ulkHkCkF9aDVUZwZI3VcnA2u18y7okeg089|e
Work Out|J. Cole|2011|65z1HQFrqLgKLXZdppkIG8cg2e8z5th8q560c|e
Young, Wild & Free|Snoop Dogg & Wiz Khalifa ft. Bruno Mars|2011|655oBxDAu8zEJ-LmV8sebagg1hh36dxgqoyot|e
Bad Girls|M.I.A.|2012|5v0xftwmLuMxVUUPtgymTkrw3qb2e4kt9njn8
Heatwave|Wiley ft. Ms D|2012|5vwRL5OEYEfr9YCoqXZxahrg1zgxb9ftzngoy
I'm Different|2 Chainz|2012|5vP6X5Josfffju97qzGDupDw60tyu750wpk8|e
Money Trees|Kendrick Lamar ft. Jay Rock|2012|657SI6f8yd1lzxe_mFZlPDMA2brzcizv06nqu|e
Starships|Nicki Minaj|2012|65tpbr2lYLKCBH7weK6SLJLA3uqpgst8ryq2d|e
Swimming Pools (Drank)|Kendrick Lamar|2012|5vtEPKL28Axmaq2TiFk9-aYw2ynpfry75ax6y|e
Thrift Shop|Macklemore & Ryan Lewis ft. Wanz|2012|5vzlyqcv9zIh7MgylcI7zkNA1rgwthyh14ck7
Whistle|Flo Rida|2012|5vfYx7go8U13DxTrVWdd7UxA29e1q3673rfcv
3005|Childish Gambino|2013|5vKawVmFNJfbpERRxqlK57mwmxh2obp6mwrm|e
Collard Greens|Schoolboy Q ft. Kendrick Lamar|2013|5veDL-xRg2-9vHUOaWSbTSnw3qnx6xuoe3wej|e
Hold On, We're Going Home|Drake ft. Majid Jordan|2013|5vQFoXg3NZg2Q37VWtRN_jZA35ufi2tgnej71
Rap God|Eminem|2013|5v6PuK8l623i5ZkFCTB-A4nA3munqg9uw9d51|e
Started From the Bottom|Drake|2013|65gDSYolTbbboX7QgG463tfgszvz76vcc8ea|e
The Monster|Eminem ft. Rihanna|2013|5vB_koNlf5fN4bWyf6kOw_WQ3chq4rpi5euxh|e
Anaconda|Nicki Minaj|2014|655nN9Uo1ljeOqp4Gd08krsg16nyc1qs79rhs|e
Fancy|Iggy Azalea ft. Charli XCX|2014|5vjb73NbodAA7Sj-_C_YVY5g29kvpp5eo4ley|e
I Don't F**k With You|Big Sean ft. E-40|2014|5v_HzWbx8x5riIKKBETE9_nAhzgbwuwr1wue
No Role Modelz|J. Cole|2014|5vZ10hBaA7tCNM4xkd0uj6SA9mf5ecirojt8|e
That's Not Me|Skepta ft. JME|2014|5vpklgGcuv4hJ56ZV5xfYA3g3u0kxih8hz1cu|e
Trap Queen|Fetty Wap|2014|65SLnymPg2egrxEadpSKU4EA3vbuzo6jvu7v|e
Ain't Nothing Changed|Loyle Carner|2015|653grB88WxuHeT6BDL3VMtkQflqbwoh66db0|e
Alright|Kendrick Lamar|2015|5vYvaV-WMxspKCE2cx9BxkYwy9rlgm57fddv|e
Freak of the Week|Krept & Konan ft. Jeremih|2015|65Mi2Pdc2HyAYbJvh-1w5cjwdemq08ior92m|e
Hotline Bling|Drake|2015|65Wz8d1U79sCFJsJ0UywglCw2nnv0o950qrum
King Kunta|Kendrick Lamar|2015|65JhVkOFXi7u8nKxgKFjQIXA192iskwirl172|e
Me, Myself & I|G-Eazy x Bebe Rexha|2015|5vGBR23hNkYcH1rug3QUvu1Q3vvmtgj3e1vgg|e
Not Letting Go|Tinie Tempah ft. Jess Glynne|2015|65l7p98lyCUbsTdp_WLMnGLQwpl993rtzwo9
One Night|Lil Yachty|2015|5vAu9LGFIvfM8yR-l16I2X0w1u9ivgg2n3zzt|e
Panda|Desiigner|2015|5vW1_DvAV0jVpDuKxBPIZflQ15292lnq32vlr|e
See You Again|Wiz Khalifa ft. Charlie Puth|2015|6571Q9VVjLMg6NxwhDNtlh0A3b4ibf8k6sw88
Shut Up|Stormzy|2015|65IVWjBcdmasFcWLj1ZhaMUg1wpgks2pf4px2|e
Shutdown|Skepta|2015|5vY6nPBDxv9cvcUDZ7-Ygj5A2ycajsxkw70qc|e
White Iverson|Post Malone|2015|5vGvaNDd-SjBLqgcKq8NGJNg1b7wkeh62z5uv|e
Bad and Boujee|Migos ft. Lil Uzi Vert|2016|655WHtmOwKUwt576kSK-jqsA2dlq39l8eyait|e
Bad Things|mgk & Camila Cabello|2016|65LaQDZ5iJfnxaVbLcgfLuOw126ncspvqpy8r
Black Beatles|Rae Sremmurd ft. Gucci Mane|2016|5vXORSMv0c0HrPVSW-PGF9aw1so2rjt7s2vy1|e
goosebumps|Travis Scott|2016|65rQJ0X3--fiysMmMtxN7aww3bsxk6dftq5he|e
One Dance|Drake ft. Wizkid & Kyla|2016|5vmckCYe7i-aXxQ3SW3KFYOwr6ccqplrk4yq
1-800-273-8255|Logic ft. Alessia Cara & Khalid|2017|65OXv93adihe4Uc_FfbDJuZw3qv191w05ur80|e
Addison Lee|Not3s|2017|37GxPCHgtZrsK9CVDT0oUTgQjk8xymzg73vt
Bank Account|21 Savage|2017|654YXZ1De3WseQiZNfaPkK8w1mp92bf35ev45|e
Bodak Yellow|Cardi B|2017|65cbQcfYJ9418rrUoMH1BF3Q1orgeroes8l33|e
Did You See|J Hus|2017|5vQfVGFgwZP2WmLjxRdh6LdQ2ne2k01ohu22i|e
DNA.|Kendrick Lamar|2017|5vfXFRDPxl17PXqArk2yHwDQ1hwkrxkzqgwfk|e
Gucci Gang|Lil Pump|2017|5vNb_rXef5I24gws9dyACYLg1gtwn20qvc5fk|e
HUMBLE.|Kendrick Lamar|2017|65u1_9JHOPKCocrWiofkPD1Q1bf7kh4qsahbv|e
I'm Not Racist|Joyner Lucas|2017|65g1zbYlTQx0CwlavUizacyweer5e9pe6j0a|e
I'm the One|DJ Khaled|2017|5vExlsdqoBsJOVLuZgSpizmgh052foqskm3o|e
Let You Down|NF|2017|5vROp_nZHf4mGvO_5B4EssIw1hu1q5xsydd42
LOVE.|Kendrick Lamar ft. Zacari|2017|65cnGJVzR1j282ha7dRw3cIAuq9nggvzicbe
Magnolia|Playboi Carti|2017|5v1s3vXbqqrPsR2jEDJ4rUOAfd1d6bus1i4a|e
Mask Off|Future|2017|659dnSWxPGTDPwKbvhN49W7wot8vne5akaa8|e
No Limit|G-Eazy ft. A$AP Rocky & Cardi B|2017|65M64JYzWDxKo3pMpYttXLMA1iv37ypgmmjih|e
Passionfruit|Drake|2017|658GIkygC_74aQguKHMAgoQw23w9aoi9megke|e
Plain Jane|A$AP Ferg|2017|5vhEH76kWaHSE408UpbO58SQ2c64e0qbtjzme|e
rockstar|Post Malone ft. 21 Savage|2017|5vzlUyvBL8b9e697YVwFViQw3cg8xrslddhc2|e
See You Again|Tyler, The Creator ft. Kali Uchis|2017|5vMQJ0GVNopEdfvdBS2dPLxA2eyjfvia7wh81|e
Truth Hurts|Lizzo|2017|65zIwDUNCeBSEf1k9_YzQU1A2vfz5uloftpap|e
Unforgettable|French Montana ft. Swae Lee|2017|5vkGXOd4x3kaZJtGPOaHZ9mg28bovhnk8krk5|e
Wild Thoughts|DJ Khaled ft. Rihanna & Bryson Tiller|2017|5vBihy7tYgVlp6Gat6lnB1rw1hy8hknlerk77|e
XO Tour Llif3|Lil Uzi Vert|2017|5vtGQhwIIipcDnwQr5dlASCQuww2q0flrdnx|e
a lot|21 Savage|2018|65JJOiV5YdSbPNp9AZiHb0bg1ltlbib67t7g|e
Act Up|City Girls|2018|5vp9IKjzGdoLn3lL7W_40SiQ1n0kjp23yi9cw|e
All Girls Are the Same|Juice WRLD|2018|65Ov7L_kqJR2nRydWBoQZhHQ16swrdbykqifs|e
All the Stars|Kendrick Lamar, SZA|2018|5vpP-RP4N4Gzqqnf1UCsYfuA3fmp2gmt9netu|e
Better Now|Post Malone|2018|5v774An20nZ8VPauzOWMDdoQegqyez7jtvvg|e
Drip Too Hard|Lil Baby & Gunna|2018|5vSXZa5XTPyTfnyS_XzWFTbQ1105yaefd0z2i|e
Funky Friday|Dave & Fredo|2018|65OXhArjsTndxcfF22-bz4nAycqo6t8ws09v|e
God's Plan|Drake|2018|5v7N53dOs5LkcG5NvZEb57dQ18xod9m9kbwt5|e
I Like It|Cardi B ft. Kontra K and AK Ausserkontrolle|2018|37QXx9q7OQiB6yDrj2G2L7nQ3tn67g1u5oohx|e
In My Feelings|Drake|2018|5vbFkvm5mvSFpGH_N5qY_REAutsy9389o4x1|e
Look Alive|BlocBoy JB ft. Drake|2018|5vJXZFRD8x36dYbBL_ihz2ZAbo5w37itks8g|e
Lucid Dreams|Juice WRLD|2018|659Mirr8mSa1nw6eylMXjF0Ai45yjiauavxt|e
Nice For What|Drake|2018|5vu3az8xPvhZFgk2pCDNaQXg1mzuj8psouofb|e
Praise The Lord (Da Shine)|A$AP Rocky ft. Skepta|2018|659n1FH7l8BPwjaU6dOgXy-g3u66e95c7efs9|e
Psycho|Post Malone ft. Ty Dolla $ign|2018|5v1ng1V3893FkRiHYUxVBIzg2fz5vqnjyha7b|e
Self Care|Mac Miller|2018|5vVN-i_jjzuw_b-YFxR1EQ7g225l34xb26w2m|e
SICKO MODE|Travis Scott|2018|5v1i8BEghkQONHPQkY2C3ePw215iaxp0p4qge|e
Sunflower|Post Malone & Swae Lee|2018|5v3y6yG-aB0-v9PpA2G0A7UAd9rzo3or1m0c
Taste|Tyga ft. Offset|2018|65977fuPMxRPyCxWuxeeb11A29wfw9xmedjbw|e
This Is America|Childish Gambino|2018|5vgKFjZowuwg0whG1wDJEg5gx23hajc7rudx|e
Thotiana|Blueface|2018|6537nWTL1Qt1R_Dos8Dh6x7A15v04bu99w88a|e
Walk It Talk It|Migos ft. Drake|2018|5vZHtbQ04mdPgIrVJynwrn3Qjvnzuk6hxknr|e
ZEZE|Kodak Black ft. Travis Scott & Offset|2018|65z3t0uw6EEpn7FUBfZaBypg3hxcgwxh912mf|e
18HUNNA|Headie One ft. Dave|2019|5vMxIz3cKmvQMisBE749wKKw2ib0megmmqjju|e
Circles|Post Malone|2019|65-bGq7T4kIn8VPZmWn4uEZA1bnliz0o18x40
Dior|Pop Smoke|2019|5v8eBWCoyyfddLhT8NH6oSeA2gyv2zmh2kiby|e
EARFQUAKE|Tyler, The Creator|2019|5vvbVH-9SCNdC7VUeKSLu11Q3m2n449c9pvls|e
Heart On Ice|Rod Wave|2019|5vACBTgHvpp8IdhgUXnD1Etw2vl0jtd6mgwvq|e
HIGHEST IN THE ROOM|Travis Scott|2019|5vuNeBMKsiwpXTpNAggm5hHA9z2hedcb1rn5|e
Juice|Lizzo|2019|5vxEB7N4ijZNFzPoo-ROwfng2xggxwyzrchgk|e
Ladbroke Grove|AJ Tracey|2019|65GMzWNR3ACf3TMFvGxkcg9Q12byzbsuril24
Location|Dave & Burna Boy|2019|651fRAvXqqVPLobj6svrh0dg3qrvgtreowwbf|e
MIDDLE CHILD|J. Cole|2019|5v80XeeelrmdMmcK3IvYN1kw1fy019qxvkv2k|e
My Type|Saweetie|2019|65NBTgRmR3h0GlTv4qPcG_oQ2xw7e5lyoqno0|e
Old Town Road|Lil Nas X ft. Billy Ray Cyrus|2019|657uVS25079sYpoOMz3pevoQ2b9r7txbnq7db
Own It|Stormzy ft. Ed Sheeran & Burna Boy|2019|65fAiuLtqyQ3DHYPLIS81t6w3gvbd1zmucbcd
Ransom|Lil Tecca|2019|5vOcNYcF2z957I0Nk74t4hGQ3j8ecy6wj9gfh|e
Robbery|Juice WRLD|2019|5vIAUaKY0ft5UdyaeabQ7QyAfwka83wqkf66|e
Say So|Doja Cat|2019|5v2lLDLVExvbsRFuAPkE3n0g303dbant4f5va|e
Taste (Make It Shake)|Aitch|2019|5vZ_r6h_dIIxCfePsjq33Xog2wijtd99w5uuw|e
The Box|Roddy Ricch|2019|65WFkI0KH6MT8kePZabUWTmQ3bareg19p7iln|e
Venom|Little Simz|2019|5v_lZ5uH-xf1R7nFbQww7-0w2u170k34mu2wn|e
Vossi Bop|Stormzy|2019|650LHZ3XtxOg6ff6JyEf40Bwwg53lgf6aq3z|e
After Party|Don Toliver|2020|5va0TVRg_W-11AYSjNOo16Hw12xglkc3i85b0|e
Godzilla|Eminem ft. Juice WRLD|2020|65kCYfSbtUQvLiVnAnZ2GSwQ28d1av3f9us97|e
Laugh Now Cry Later|Drake ft. Lil Durk|2020|5vSmOf6KpnD84KvlQ1pTX84gqwh9zmw4uzg8|e
Life Is Good|Future ft. Drake|2020|5vUJg7FWwonuzraXN5p_8JEQ2g9qbwwfdzawt|e
Loading|Central Cee|2020|65QPF-j9Oihk23EFAQ4zeLkQ1fjldo2ypb43m|e
Mood|24kGoldn ft. iann dior|2020|5vdW04gvxsMESo6vfQoo4xgA2r4x06ebqui4l|e
ROCKSTAR|DaBaby ft. Roddy Ricch|2020|65eRStZxjxNq5XgQF7S5PfEAn0agtianxymo|e
Savage|Megan Thee Stallion|2020|5vlK4BMSUhPqoIiokMVx9q0Q3eef5uenvos2y|e
Toosie Slide|Drake|2020|65U0hY5ixjN10AoVbVcAanyg3ktf1txqyr3eg|e
WAP|Cardi B ft. Megan Thee Stallion|2020|5v2fiaoelOz7h47oQW8x_Izw1bdhveylv198h
What You Know Bout Love|Pop Smoke|2020|5vxpZmIHJcCx5x45XyPtCzIg1otm2ox2ygqju|e
WHATS POPPIN|Jack Harlow|2020|65MotBClq1LUPevzeI_MOjFw35jt9tzblqmvg|e
Best Friend|Saweetie ft. Doja Cat|2021|65oi-xzNWifcq7XP6jB8djxA1ogy4ugj082y3|e
Big Energy|Latto|2021|65N3kp6f4bRSBRa8-pMS0fEA3ou0x5421jf6o|e
Body|Russ Millions x Tion Wayne|2021|65XnXDlifKwPNDzz4XrKw6MQ817o6epljjbn|e
family ties|Baby Keem & Kendrick Lamar|2021|5vcY1hK-Uh-4HRl_rp6LnhoA53hd2mpc414v|e
Flowers (Say My Name)|ArrDee|2021|65HEzFtYyAFX3Qv4PFBdULIA2ukfmvzj7o1g0|e
INDUSTRY BABY|Lil Nas X & Jack Harlow|2021|5v3NajsbqiypN80XbDmI7t3w1l6t76qbdvxoo|e
Kiss Me More|Doja Cat ft. SZA|2021|650t8I9rngWheQbo-sloP8qw3q62o76h2n55o|e
MONTERO (Call Me By Your Name)|Lil Nas X|2021|3gae9UOzSxpHOUT1F4s1OXHA30x765y4mky2t|e
Monëy So Big|Yeat|2021|5vOUADvKuSv9QmBPlOMWlVNgseddef73q44l|e
Obsessed With You|Central Cee|2021|5vaG8G8rHzBSibsqPLOLNfrg3dd2xj70pwx8e|e
RAPSTAR|Polo G|2021|65EVCVXFDPfJ6vByMAwJskgQ282lyg7l6e6b|e
Woman|Doja Cat|2021|65Xh0hCC4aWVnjGASokCfXPQ1pp1svor0ulw2|e
About Damn Time|Lizzo|2022|65UpT5D_4ftcKug0f8907pMw1bf91lwnkgz8i
Creepin'|Metro Boomin, The Weeknd & 21 Savage|2022|5v4N9xquf6SrZj_NMV0_cCKw2pnscdjnfv0zp|e
Doja|Central Cee|2022|65zGwdwvTKbOE_YNruz_7tkAm8r8huuhq17q|e
First Class|Jack Harlow|2022|3eASND6qeaXRDMw3LfU-p51A32in6c01gors8|e
Gorilla|Little Simz|2022|5vEtDE48aS1Tm5ifURk3PvTw1gkv104jdrw1v|e
Just Wanna Rock|Lil Uzi Vert|2022|5v756pHxipZn1RMHMcMwRaCQqctqy3v9v6o3|e
Munch (Feelin' U)|Ice Spice|2022|65M3PwbprbKqpczjt5PBSJogzoqfxfqv9ujd|e
N95|Kendrick Lamar|2022|5v8rqDIeteKMiHfv-5k7VlBg1njfgdcdrluoa|e
Payback|Kojey Radical ft. Knucks|2022|65Gw8Ufhwq65AC5prUaWC2MArf2jbr79qbno|e
Players|Coi Leray|2022|65FPz10WFe3MnieI9TtFz1tA2ilbjw3wklgvf|e
Rich Flex|Drake & 21 Savage|2022|5vZpxTphTib_pMakEOio7OyQ2uvf85ui9dclm|e
Starlight|Dave|2022|5v5UgyCsul38SKkeQFua199Ajd60hhv4ya02
Super Freaky Girl|Nicki Minaj|2022|6547Z7_dQeFwqIjO8zlGr_GAi3d7ywhp12nk|e
Superhero (Heroes & Villains)|Metro Boomin, Future & Chris Brown|2022|5v-q5scFl6KlqJ3SUHXCMoAgzoemzz4l4hlz|e
WAIT FOR U|Future ft. Drake & Tems|2022|5vd2eQJYqAQqK7zTNd0IMpWw2ghk0cd1vnxli|e
Agora Hills|Doja Cat|2023|65yDEtteYmuJQ1M2oFkuzmsw1ak4ze6g0swsb|e
All My Life|Lil Durk ft. J. Cole|2023|65b2POsjTYljf9Lb1DvHtsDwa9fq72moqef|e
Boy's a liar Pt. 2|PinkPantheress & Ice Spice|2023|654ragIis6Di-w5kmlRQrbdQ3fjiexl7r5ji2|e
FE!N|Travis Scott ft. Playboi Carti|2023|65O6gJtg5reRNOq0GDye40lQxkvfkapnlrj2|e
First Person Shooter|Drake ft. J. Cole|2023|5vOHl4lrHjfTZsyStfk6h3dw38m7gh4zvutrl|e
fukumean|Gunna|2023|5v5NYiBeM_4ziykZWEN2RB-w12pa0ukntilx4|e
In Ha Mood|Ice Spice|2023|65Bh7cn9sTvqB7tvzoS7WQ_A21367r5gxxmof|e
Lovin On Me|Jack Harlow|2023|65jMlPBGeX9WbRRWXuCKwU9Q3toh9hejj50v8|e
Never Lose Me|Flo Milli|2023|5vG2hJsqbRw_HkOdeI2KDRkQ11qhy691cy872|e
Paint The Town Red|Doja Cat|2023|5vvUWcUxLJI8vUwgWyVeG53Q3l79nhdq4x4z7|e
Sprinter|Dave & Central Cee|2023|657o7tCS8KTMd5zdEJFrZWpQ3ge6aww6e9jrx|e
Who Told You|J Hus ft. Drake|2023|5v7wsG0DKn1cvLXrrMbQzeeA1l2qb4oshb1l8|e
BAND4BAND|Central Cee & Lil Baby|2024|5vcGIf4C0dGVmrr0WP8NjK3A1w5z45nlwswwg|e
Big Dawgs|Hanumankind & Kalmi|2024|654-T3VKIQkKjCy4C23oIrgw2bqtf60e626sq|e
DENIAL IS A RIVER|Doechii|2024|5vS3P1nmTbeQlukMmloTNtcQno1o707s0y08|e
Drink Don't Need No Mix|Shaboozey & BigXthaPlug|2024|5vX8aIRGbyNsUJtGVRLWLwZQ1931wajjkbkin|e
Get It Sexyy|Sexyy Red|2024|65DSkNs131b0m98v_KSVo2HQjwm1tlcz6etu|e
Houdini|Eminem|2024|65tRwwml0XlQ9xdUcHJeWTDQ1pnwb1sap3iqd|e
Like That|Future, Metro Boomin & Kendrick Lamar|2024|5vDUN3TlzrXvDW70E6r-39qQq2dmgsujjstc|e
luther|Kendrick Lamar|2024|654B2YgQlT8O2wPTpL1vPHaQ1qxmpt5ostwy4
Mamushi|Megan Thee Stallion ft. Yuki Chiba|2024|5v00UBULJ-mjOFap4x_ZW7kg2lawqu1u4q5np|e
Not Like Us|Kendrick Lamar|2024|65lvj4C9u18spxTpw51dxoRgyxyh7av5qb9b|e
redrum|21 Savage|2024|65iqTe7hkcejgtXWrKmKcGFg35pb6gthvsgnc|e
St. Chroma|Tyler, The Creator ft. Daniel Caesar|2024|65KbUi_55As7uDirPmyfqi_A3rartc9itf1uj|e
Sticky|Tyler, The Creator ft. GloRilla, Sexyy Red & Lil Wayne|2024|5v5aHWaYDocaZEFGMSZ36fcA35asrwajwiksa
TGIF|GloRilla|2024|5vOnUr0rWVt_Xl-iOihJcGPg2bs3nf0gz0xzw|e
tv off|Kendrick Lamar ft. Lefty Gunplay|2024|5vQSIzEW0IUwEZKX2B0cnM0w3uyx72iwnhzir|e
Yeah Glo!|GloRilla|2024|5v73YbCkFh_LkLnqyPyPhInw1md4k03jqr0b6|e
All The Way|BigXthaPlug & Bailey Zimmerman|2025|5vf89i03rAXTttNcSh6-S6TQmr1rzaiet1ai|e
Anxiety|Doechii|2025|65EWNCGpilswWQIkq9-ibo2w23idc9v9ec9oo|e
Chains & Whips|Clipse, Kendrick Lamar, Pusha T & Malice|2025|5vwDJG93CmtmGWvqFQDHydvg1123g4bw7b79a|e
Dum, Dumb, and Dumber|Lil Baby, Young Thug & Future|2025|5vVcRdpFoOY611kBE0Cr_L3A3o49luxlrbedh|e
EVIL J0RDAN|Playboi Carti|2025|5vNTHTEWvXe5WS79v_tYJtdA1m5eerv1w9otw|e
GBP|Central Cee & 21 Savage|2025|5vDyzXtcxB_yac1SyM9NDIfg2v0gg4cdq27ct|e
Illegal|PinkPantheress|2025|5veunDnZHxku2mHf3DHD68Vw3p06digxb90zp
NOKIA|Drake|2025|5vCceSbK7O-fhiACRQwaioGQ3tjarzqu9x9i6|e
Raindance|Dave & Tems|2025|651vRxN0O2jc5LLAgnBFxorg37osodiiq0g01
Sugar On My Tongue|Tyler, The Creator|2025|5v2a_ojR9r3EE9lSNGQFTqOw35myidfmm2cff|e
What Did I Miss?|Drake|2025|5vh4V3MpqmzgHvQLOe7TZd8Q25f0rkexmhei3|e
What You Saying|Lil Uzi Vert|2025|5vAlYe-NYmGTFKgpDtEPCOMg1z36ui5z0tae0
WHIM WHAMIEE|PLUTO & YKNIECE|2025|5vkM2vSeYXQI5HRvvhCjd7kw3f52gfoge2syd
E85|Don Toliver|2026|65YiKxzY0r8xBFKa7YAGPYdw2wx1o02ykwg2s|e
Janice STFU|Drake|2026|65oqMYk3bbYn4JhWxyC-FAtAzyhgdh1yd47s|e
RHYNO|Travis Scott|2026|659qp2o5YIEGDALlWxdWTR2Q2qiq7ftzugkvr|e
RMB (Ring My Bell)|Aitch|2026|653C98JY1ctlAtKh8OpF2kTg21fhvily0sude|e
Shabang|Drake|2026|5v5zrWiuVVZwksDe6f497IXg3583ksu9w4pqt|e
STAY HERE 4 LIFE|A$AP Rocky ft. Brent Faiyaz|2026|65ID1QUAZOOCrcZ8V1aAbTOw2y0wsbhblmm34|e
Ya Hit|Future ft. Drake, Travis Scott & Loe Shimmy|2026|5vu8_5ftZpao_9nDXavts8Ywjupkfoha7n10|e
#Rap wereldwijd
Der Kommissar|Falco|1981|65KSxqwJwlPTNlkdFD9bOvwQ3go10hcdt28n1
Rock Me Amadeus|Falco|1985|5vMSHPLmnBxhuM_jj_KQX7Eg16hwioarphy22
Caroline|MC Solaar|1991|5vM-d0uULFOncquv-ppm6iVA2c1o5lixxp89p
Die da!?!|Die Fantastischen Vier|1992|37JQ84t0CDmtEU8Kj8HLaHyQ6q3j62rb6v9q
Je danse le Mia|IAM|1993|5v5mAk2MvmTURCnyaKgf0MkQ1jijnlehekua5
Nouveau Western|MC Solaar|1994|5vd_A_T8V4zvjM5FmGLJP53gvjw3ttvyhd90
Serenata Rap|Jovanotti|1994|5vcKchthAYIFIyOf1aiLFEcA1kl8ipswlzvjw
L'ombelico del mondo|Jovanotti|1995|65fd4XxrPYPWDrElqhxsQoIQ3crjti2jjject
Respect|Alliance Ethnik ft. Vinia Mojica|1995|65e_5ScZGqk9m4PEyj3R48Qgpo6eeq1n23fk
Jein|Fettes Brot|1996|5viqN6hDbojc0LXOJTLYss8gtds21hggqq0f
Laisse pas traîner ton fils|Suprême NTM|1998|65n52kpwfZPtxrcUUzIrq11w1wiqsznaeff0u|e
Ma Benz|Suprême NTM|1998|5vaujpeyC3xHrgWBOaJb5WkQvaznkneqiez0|e
Mundian to Bach Ke|Panjabi MC|1998|5v0oc8J4bws0m-mM2rFCn8fg23twy8cywge3i
Dickes B|Seeed ft. Black Kappa|2001|65g3AwwKfjTPSbtidxeh9oqQc1gfow6306kd
Mein Block|Sido|2004|5vr4nPNe0DXVoBujRQnyia4A15qxbtendcszd|e
Ding|Seeed|2005|5vllj88vBfHKA1vxN0Uqz6QQ2eaybzm4q8mfg
Emanuela|Fettes Brot|2005|65_e2BtysNWVNU6OmsHQfaOw26dpl0nh7b6fz
Alles neu|Peter Fox|2008|5vJT4L0kA_LXd3K9VykyhFlw20eu8yn7fjm9d
Für immer jung|Bushido ft. Karel Gott|2008|37xGwyn2LOCmxKMr3c9dQeHA1p1kdjav9ha23
Haus am See|Peter Fox|2008|5vTdzv7Gt_s7TGmsZxya3Yug3i4d1b8j8i2wc
Vieni a ballare in Puglia|Caparezza|2008|5veT2bMsT6zKD5qtXIGfMWYA3rv0t44albx63
Alors on danse|Stromae|2009|65h4SuK445AFMjrZQL8vadhw3g9ldqod54nmv
Désolé|Sexion d'Assaut|2010|5vl7MZF7qdXiSkCoPrXinBjgcr34q3wv7wh7
Enter the Ninja|Die Antwoord|2010|5vocAiWz2jIMq2bdlWby_6Xg2ffdm0nul2nzu|e
Tranne te|Fabri Fibra|2010|65q0uzqZ0ssetw9EdXPxRQ_Q2z5ysv8lgf6rl|e
Augenbling|Seeed|2012|5v4fWQU4WN7k9ygWRkS1C0Vg1vlbzje53922n
Avant qu'elle parte|Sexion d'Assaut|2012|653X9d5Yn2aZ9Irqa4bI0OZg1nk4wtmz3wiqp
Bilder im Kopf|Sido|2012|5vLUQwaTVgTsQHAqI5iCUIFw2hamyp72y2e8o
Easy|Cro|2012|5vponww8l95lCDDCyOsckzKw219bxdphqe1ag|e
Lila Wolken|Marteria, Yasha & Miss Platnum|2012|5voUdLCysk8zBDRX--ghLbpw2abx8v1h9cjkq
Bella|GIMS|2013|5v2mU2cTB9KlqaQF_DmwaITA2vija3grod9gx
Formidable|Stromae|2013|5vHy6Lz8iv6GnL7tuXpCs5Yg2cowwe6ia94hx|e
Ginseng Strip 2002|Yung Lean|2013|5v0oc3oWroXDk1DVUwniJveg2yx7sq2lpbc8o|e
J'me tire|GIMS|2013|5vEiGkcoaT8fX2kO3Y6GZ6IQ1eercmcp9wau4
Papaoutai|Stromae|2013|5v9XQXOW5KItF9HPsdg81I-g1hv8d2wzafuud
Tous les mêmes|Stromae|2013|5v48Hl3adcOEkYtk3pUMhQnA3u4qw376e6dt4
Cosmo|Soprano|2014|65CmmlwzCgjWtSx2UPY8_v1w1mbrud95ommk1
Sur ma route|Black M|2014|65WPxUc_BehwADjnfD4bjZEQ2n5hw54vl7tp0
Traum|Cro|2014|5vsCHhQmkmjb4mGT_5maXHcAxncpwmw4irpd
Ugly Boy|Die Antwoord|2014|5vh0ahhpBGblqrIjgves0-aA1yeo36b6ta0x8|e
Afro Trap, Pt. 3 (Champions League)|MHD|2015|655_nOZluM-AxsUiOCeG96Rg7b7vf33oqzb1|e
Astronaut|Sido ft. Andreas Bourani|2015|65vmoIBw7a1icV8px9MeStDw2pvhj184qk8eo
Est-ce que tu m'aimes ?|GIMS|2015|65vUtA6pN-N2ARNWM_gvRXQA13i97k7w23dqz
Sapés comme jamais|GIMS ft. Niska|2015|5vIooWSvMyjWl9z_dcF6rARg1rw0qrod92ni
A Kele Nta|MHD|2016|5vJRZLAVFEc8wu5bZe3a9M4Q1622jwsym9rjw
Bazardée|KeBlack|2016|659-asJc6AwjtUhHCbqEtN8g3q9e15sjjo97y
DA|PNL|2016|65JafeNvB98mcScaY3Sq4Itgrx7urdowrlgc
Ohne mein Team|Bonez MC & RAF Camora ft. Maxwell|2016|5v0nkLUEaQUs9ETGC1-R_t2w39srphm9ahbqg|e
Palmen aus Plastik|Bonez MC & RAF Camora|2016|5vJ4TZ9WRIyOIj5-YZMQ5S3g3agwzr1v0l0bu|e
Tchikita|JUL|2016|5vtAHQ6OAqv8nGwr1twnPV4g2eupe9vz5hvko
Vorrei ma non posto|J-Ax & Fedez|2016|65PWiEhiql04T4MgH3WpAfWg3aadlk6ayb43x
Basique|OrelSan|2017|5vaxpIQPCr6pRGv_cKKDThxwdhorijbcjw57
Dommage|Bigflo & Oli|2017|65m-AcLEjynLl2w0HC9a9adg3urxnt5k33rmm
Macarena|Damso|2017|5v7jEQZi0YIQ2td5x4dBPt1Q1c0nn4kawcb7m|e
Reine|Dadju|2017|65jpRYJQ3q1vfpeq1ff-M7yA37kpmx7wkbvef
Réseaux|Niska ft. Quavo & Stefflon Don|2017|3hIDw2V9zVfjape6dyRG3X-w3r9gwsop7kuq4|e
500 PS|Bonez MC & RAF Camora|2018|5vqR_VXLuuzVvrM3O-D0rxyw1hfilln4jqygy|e
Cara Italia|Ghali|2018|5vuUjnqQvaeyvQJhUTHQj5TA2oyikn74m3zry|e
Copines|Aya Nakamura|2018|5vWjSazXoeBsTcuqc1rXOIGA29n1f7hengcdo
Cupido|Sfera Ebbasta ft. Quavo|2018|3e0fjz2zb1cdtFwngFwn_jOg7moppxu70cim|e
Djadja|Aya Nakamura|2018|5ve_hzeOhLRxo3KY0dBUbumg3krruz47i6q7f
Guérilla|Soolking|2018|65FljIzqQE6WVhlBtSgo3S9g1diaj7je3axj8|e
Skibidi|Little Big|2018|65QedBLmhZR1_kvcN8UqXE_g17crsfgzy90jg
Au DD|PNL|2019|5vxqLjiWTqCdW38WrZe8J1FA3r564l6s9ns4s|e
Cherry Lady|Capital Bra|2019|65_3uZsjGeUVkym54poNTdNg27pfjx65zmbt3
Gib ihm|SHIRIN DAVID|2019|5vyYomJSzaYd-K0UaZlnYaCQ13u08ah8vio3z|e
Pookie|Aya Nakamura|2019|5vxk3Z0gGue1Pxk4k1d5nhWA2z2wlr9jqnr5t
Prinzessa|Capital Bra|2019|65D1_XnFLb4zqPVB_lPj8zeQ2de1s8bv2ftt6|e
Roller|Apache 207|2019|5vEhVu3Bm3LWKoTDfhJTOOcgm3p4em6pe5dm|e
Soldi|Mahmood|2019|5vd4gpbe7DrbE8RnG0VsFVrQ15qn2wd5ivflt
A un passo dalla luna|Rocco Hunt & Ana Mena|2020|65yC1p3j9YqJXK0lHFweGrbw3numc5tt9cxnn
Anissa|Wejdene|2020|5vdtDj1uIUOQLwKLteWB0-mA2gddbry7rkxce
Bande organisée|13'Organisé|2020|65cMhj-IqJc8hOIUNwPSqhNw2fn9vs863142j|e
Jolie nana|Aya Nakamura|2020|65e2NMoAcbNoIZv5CVy5mqFw38olfr1hxv0kv
Lettre à une femme|Ninho|2020|5vt3t-UNI1aSuZZQzUNHMvrw3pyshmm1z57mj|e
Sousou|JUL|2020|5vAdLRpupklCvp1HSiGWlBXQ3pi7y3y0p7xcx|e
La kiffance|Naps|2021|5vEZKZU6TxhrbR89PIIvxAcA1vhzuen72qs9j|e
La quête|OrelSan|2021|65taD-MuEQHB1QZDpXkxzmnQviwbs7lj98pw
MILLE|Fedez, Achille Lauro & Orietta Berti|2021|5v-g2JEcabsomsWp224uJCVw3gfsi3eab4pxs
Pelele|Morad|2021|65bZ9tpDcSoeO_MunhkJXimQwjny1k1cd301
Santé|Stromae|2021|65NZZvyFwNF_cI0ZHi1DQrtQkxps020zo4y4
Bamba|Luciano & Aitch ft. BIA|2022|5v-UfWnS0on--aF249ivpBxQd7asatqtn58y|e
Beautiful Girl|Luciano|2022|65XpEYQEPJuO4m19o3MVRv5g2x4ten1wqf8qu
DIE|Gazo|2022|5vAhUFhWIVrSyEbrT1VlxXDg1yr5k0kwkxi2e|e
L'enfer|Stromae|2022|5vFV1mp4-OsMHMA6oqPnIm9A3teyd2bp6d30s
Meuda|Tiakola|2022|65KzwuvJH2VutLyfn-JqGTpA19v73utg8idul|e
Party Sahne|Ski Aggu, Endzone & Ericson|2022|5voREiOQpkEo_RpRwUcVs_awddhmnwcysubm|e
Stefania|KALUSH & Kalush Orchestra|2022|5vjluG7Li2RyJN9GUbMGnnHQ1r9vancedwqh1
Suavemente|Soolking|2022|65jjBdCaRXNPK3HjMc6mxtaQ2j6v2rvrlqmys
Tiki Taka|Vacra|2022|65gFsDXJohsVU3o1vfy-83YA1e4paoijx55q8
Wildberry Lillet|Nina Chuba|2022|65pT8JkVVrzbJEbcSOfRYtSQ1n4a5eglsdei2
Zukunft Pink|Peter Fox ft. Inéz|2022|65ifJiFnePqf-JHejtJDfn2w1zcdztj0d2cb7|e
CENERE|Lazza|2023|5v_55DWMhXQZMs90sAYUSC-A276o9fhal6nny
Cha Cha Cha|Käärijä|2023|65V9gnvx9AC7AHgSG13SQkVA3oh26ljionxgm
Friesenjung|Ski Aggu, Joost & Otto Waalkes|2023|5vU9N2GPEgiC1j5fPsqFZQng3aaxgis8ik88e|e
Komet|Udo Lindenberg & Apache 207|2023|65yEs7F6bRuyfzB1Z7VDeoHAeo5om91l0vai
La|DYSTINCT|2023|5vAZXJzSwV5QoP7LaEVizQXg3ko7iy1mknzbd
Tek Tek|DYSTINCT ft. MHD|2023|5vOmpUlUKceyz04ROZZ8RNIgpl3rtctqnfy6
Bauch Beine Po|SHIRIN DAVID|2024|65AErZtbTubfWhA-o3o5zTFQ2w2hu7lw41q4v|e
Espresso Macchiato|Tommy Cash|2024|5vLPft8AogftGYM-sNzXBIzg238xtemjnkeht
KONGOLESE SOUS BBL|Theodora|2024|5v1pxcj58cZtKtE2KVtpS-Vw1kfpys2ffsd9i|e
Position|Franglish|2024|657RCpFGM3VUOBev4MXdDKQw1rrstxf508bap
TUTA GOLD|Mahmood|2024|5vkh2DAVhmsl2uqd8KaSNw2w25brsdw152fj8|e
CHARGER|TRIANGLE DES BERMUDES|2025|5vzYfGgHU_64Dk4-tSh5nuJAcz1hmrese4vb
NINAO|GIMS|2025|5vAt7cTkCyJ1PvdwsZoB7iOA1773nr003i01h
Pilé|Mauvais djo|2025|65qmzMOI9HLZIXpKIW1O9rSg23ra8dhdq4clw
Sexy Nana|Aya Nakamura & La Rvfleuze|2025|65rmjICA-k9JrCY3Z9eSonUQ1bprcqxi2qy8p
Unsicher|Nina Chuba|2025|5vFG10muAgdkuv9WXjxdsKvQ2mbwtt536edz9
Allo Doudou|Niska, litleboy lsbeats767 & Miimii KDS|2026|65hqCxQmvOjSvoz1EKPU2OPQ1nye6cfck3jaf|e
La Nocturne|Tiakola & Theodora|2026|5vWDPkVSvJ0Xur9Q4jfSmBLg15puupfd6nmzu|e
LES DIAMANTS DE BOKASSA|Ninho & Tiakola|2026|65jF7FdeI1TQCwHAkLTq5SkQ26sh3wh27lryj|e
Ma préférée|Jul & J Balvin|2026|5vrdmZk_WsPbkMuEajJxCvpA2m4xsx3zc26gz|e
Macronie|Niska|2026|65uReW7RFUaXVHzfUGp7g0jA3bczjguutb1dx|e
Maladie|Mauvais djo|2026|65sowwuftwFj0fBGXb91dFeg1ovboib5c3zvw
MO' MONEY MO' HATERS|Summer Cem & Shirin David|2026|5v_-ifvm15lWJbshaqZ9yfpw3574kiih23v7q|e
Mélo Décalé|Tiakola|2026|655AqGiXVoYJNF_Fsbj4KuQAz6y62qo1e7ho|e
Pocahontas|PLK|2026|5vXAzTLVHd5If4hOwLJFeSIQ14c5afngonsj3|e
Sex Model|PLK & Theodora|2026|65bWmC2MCbXZuu7by27ID2PA2zzpqbtvsy8w7
SPA|GIMS & Theodora|2026|65PW1c8sJyDD9twWN9M6yZ7A1v22a2uh5nbe5
Tilt!|Peter Fox & 2nd Movement|2026|653kUM4nt4fMN5BVlu_QNc0g35ce9w2avijg1
Uber|Franglish, KeBlack & Mauvais Djo|2026|5vjg1jziV8A1Z9X8zPEOhiKQ1ikfwxltq8ik9
VIVE LA MONNAIE|GIMS & Mauvais Djo|2026|5vVH1FuU8A1tItmxboFdGZfw3f9klt4sz4p8c
#R&B en soul
Shout|The Isley Brothers|1959|38XcIpS0KX0DxfcB4IGrKc-Q3pi26moyn0cbc
What'd I Say|Ray Charles|1959|5vqWlzlfuFdDDJkpYmC-CYkgtjd30y0eqihr
At Last|Etta James|1960|5vA-UW38ykK4DLX57RWPiE6w1lq75ylvm925
Wonderful World|Sam Cooke|1960|37au4BJg1aZUUWw0EtvgJEpA1e91929kp93ft
Hit the Road Jack|Ray Charles|1961|651usR6gZNMeVeSEKAqKo_zA3ejo6riyq0zvc
Stand By Me|Ben E. King|1961|659PjsecelAyRfrfirjIsfswjkrfozkldjwd
Be My Baby|The Ronettes|1963|5vBs5wHqxBYhHi9S2K0smiFA7xurt48b61ct
A Change Is Gonna Come|Sam Cooke|1964|653Qhk7lPfUAKfh1fQiMTFMA2dyn2uv8dli6r
Baby Love|The Supremes|1964|65kZ9ySBeWNqj4WyfTwBB9fA1waujmaccernq
My Girl|The Temptations|1964|65mbPvAD50XfoNLkEo71qfDA2puqkq42nthm6
I Got You (I Feel Good)|James Brown|1965|5v3P_eOMWiyAWXDzGFuj40tw3kxt91it0fhz9
In the Midnight Hour|Wilson Pickett|1965|65y0SQ6dl3KChBzNinyohzcQ3uyo4t3cq9fo8
Stop! In the Name of Love|The Supremes|1965|65RpyrUlFyg2pR580fB_A-rg3rdnbyo3ar85a
It's a Man's Man's Man's World|James Brown|1966|65nmxQidJC9zIcZQx-tDoltA3sawkiiw4k1cz
Reach Out (I'll Be There)|Four Tops|1966|65V6mHKctjKD6mwZlvwVEMyw423sq2y520q0
Try a Little Tenderness|Otis Redding|1966|651qjMAup_1asB-wSUFdW1sw2n870wl8ic4xf
When a Man Loves a Woman|Percy Sledge|1966|654YlP_FxnAKCbL0NYcyyDJQ1x9p30kzjwlcz
You Can't Hurry Love|The Supremes|1966|5vPVcVNWFZmS1j6yCIIansjA3m1lmigyvpks8
(You Make Me Feel Like) A Natural Woman|Aretha Franklin|1967|5vgSjbLAprgw-tYoSZeDcoxA2chh87y6p2ya0
Ain't No Mountain High Enough|Marvin Gaye & Tammi Terrell|1967|5vgWcylNYKVTgzcw0g5mHWBg34zax5loamlpx
Respect|Aretha Franklin|1967|65aaT9JdxRsmkFfUJyDZwu5Q1nzk4j9hmzxj8
Soul Man|Sam & Dave|1967|5vT-Hy8j_DF6D8KJMv1fDG2A130dw48u1pvgj
(Sittin' On) The Dock of the Bay|Otis Redding|1968|65BO2q5j4STcFH3522suOW2Q19u3o7871xjsx
I Heard It Through the Grapevine|Marvin Gaye|1968|5vh4zvrRLOaeCFUbCuxGLyZg1gdbnr32rkd9z
I Say a Little Prayer|Aretha Franklin|1968|5vVNp_jCqlAzOjnEGHclmTWw1vnyc82u43veq
Think|Aretha Franklin|1968|5vKydZabdqP86S7GMdmgAJtA34ez16bqebgqe
I Want You Back|The Jackson 5|1969|5vUcUn9cn9j8cXW1PDZcE2ZA1mzg3n3c7ox7r
ABC|The Jackson 5|1970|65DC_y1B0VzLFke2b-MY2kEg3w3htacg8vk1g
Get Up (I Feel Like Being A) Sex Machine|James Brown|1970|65zXhuvqbiiCL_AVKAhEylvw15h8d63ul9dvc
Move On Up|Curtis Mayfield|1970|5vIPZE_MAsBSkB2QK9H3p6XA1nbdss6huf5ib
Signed, Sealed, Delivered (I'm Yours)|Stevie Wonder|1970|5vfRSr_pUXs8rnSzx1bHp_ug1bmqw184b2b7i
The Ghetto|Donny Hathaway|1970|65iG9EGla9IPHMZ0o5VYPOuAiqm08vfu5xyo
Ain't No Sunshine|Bill Withers|1971|3iwZelBLwTBwk_b5BAJseC3Q2h1eyqjdi2ir6
Let's Stay Together|Al Green|1971|5vocyzZdSn83F-bMS3RbQazAhc8fzfslozpx
Theme from Shaft|Isaac Hayes|1971|5vqvLtbR1eiDPK_G8CaTe17Qp7ney0isjb7d
What's Going On|Marvin Gaye|1971|5vCPP0UrJP4luSvBWFDxvcag2ydygo5t1uxhj
Across 110th Street|Bobby Womack|1972|3i6KEISF9dnC2cUYk_1vqo3w1of3hvjcubhb9
Lean on Me|Bill Withers|1972|5vcLbAm3sC_ev-SULCHvo8lA38fuvyz41puo5
Love Train|The O'Jays|1972|5v-lgi8grLaKnC52PqggmiGQ2cmb6zox3mgvb
Papa Was a Rollin' Stone|The Temptations|1972|653LX6pivS_7-g0tREObaleA2d7a38vtoghx9
Superfly|Curtis Mayfield|1972|657OzQ8fvKx43-es_Z-Aw0Aw2xhb04sxgoxqo
Superstition|Stevie Wonder|1972|5vWUuIDEdEBRB3XHPYsGVn6A34v7ngi9ybw3g
Use Me|Bill Withers|1972|65t1sHgyqCauJQ048JndrpVwv2ela3tfqiqi
Killing Me Softly With His Song|Roberta Flack|1973|5vm-sAov6KgI2VHrCuCdwr7g3a6dempxxm8ov
Let's Get It On|Marvin Gaye|1973|65wOSHAraVKAqw9fpY3Wi4bQ2c2cjuj3yp15r
Midnight Train to Georgia|Gladys Knight & The Pips|1973|5v1Y1z0QiNY6fvsozOvorDyA1rkbrrouiz79v
Lovin' You|Minnie Riperton|1974|5veXV0Dc43ILbKBYHdLcrakwxqe6tfvl1rti
The Bottle|Gil Scott-Heron & Brian Jackson|1974|5vOxIZ_JxdtXVH_c1PL8k3pA1tc2l06lkewhc
Isn't She Lovely|Stevie Wonder|1976|5vtZqZfzDnOsK4pWqqbpzBRg2nxz4aj8sz2iz
Sir Duke|Stevie Wonder|1976|65vhE-aJtfLG_sXA28JyLF2g21xsalhbew0rr
Young Hearts Run Free|Candi Staton|1976|657lpohLANGkYbUrOy-olsEw3j3553a2nfidq
Easy|Commodores|1977|65V59EFUKI2rjsD5caZF15_Qusaz269f3k5s
Lovely Day|Bill Withers|1977|658GXNzD0sOjbHrWX6mXOEfw1o1vm9vkpzyqk
I'm Every Woman|Chaka Khan|1978|65OgRdruXwd0F6qBGBCII1eQ1lj43dzidpfp
Three Times a Lady|Commodores|1978|65Ikc1GjFdBTA9uk_QqXszqg1ktfbuucs4rhb
Street Life|The Crusaders featuring Randy Crawford|1979|5vTI4wvxPWCdQRgMtbfFMAYA1z5w6u68si8xo
I'm Coming Out|Diana Ross|1980|65fVgUSNmRUTW-5-_Z-hIHjg35jkpz7diqgtk
Just the Two of Us|Grover Washington, Jr. ft. Bill Withers|1980|5vZaLJ0cl4bQEq1iAFQZ0UhQ203p6ydok2p7n
Upside Down|Diana Ross|1980|65SMtJdcOusOC1UVVn56yaUAi5rao2qmy2wc
Never Too Much|Luther Vandross|1981|5vut1IPaa-hUx4hbOaVJISRg4j2h9dy6ofx9
I'm So Excited|The Pointer Sisters|1982|5vE-_9pvnIzi6I1oWns-x9TA28pbeohb4w503
Sexual Healing|Marvin Gaye|1982|653v5Zjvk5yNzzxovUOUrNFQ14ep2weldudav
Ain't Nobody|Rufus & Chaka Khan|1983|650XZeAh0W-4KByog1KXElQg10k6knylc1dal
All Night Long (All Night)|Lionel Richie|1983|5vgrmdDJAHz68TWPkPZRI3jQ11ig84tr6tflx
Between the Sheets|The Isley Brothers|1983|3ewM06R6VOEgy0eMfIuXngbw3jihxf52wvx1j
Hello|Lionel Richie|1983|5v8MxitTicMlwiMPJHf8yv4g36xa3t4fhc33o
Jump (For My Love)|The Pointer Sisters|1983|5vSFZY5O6DKZcyH1xFbflwbwkunk24yrw8sk
Caribbean Queen|Billy Ocean|1984|65yVCNK64VhXUkwejsP9C3eQ1smthponjpimq
Cherish|Kool & The Gang|1984|65YsvJfjfE5rC59qsM4iqufQ3l9hmpu0d0p7e
I Feel for You|Chaka Khan|1984|5vTM5aUQ8ht0Om094Gb3KvRA25ep4euhdewj9
I Just Called to Say I Love You|Stevie Wonder|1984|65H_U3uhRH0BYgpu2Mq9N9-Q1x08dmblhanza
Lovergirl|Teena Marie|1984|65yvywexarL2JWpr_50K4ivQ30aagaknglfzj
Smooth Operator|Sade|1984|3hZafd63x3QjhZ8amcCEBgkA2ji4qbt3g7ahc
Computer Love|Zapp & Roger|1985|5vTDVnD28CDTDzJ1IMRuehZQ3eyz3ueu0ri1q
How Will I Know|Whitney Houston|1985|5vZIBMEvOCf-dZg7tpfoxwHg1qsyrsktzyulc
Living in America|James Brown|1985|65Zec8149LrvTLTEapz4mXGQgj17sq4zqq27
Saving All My Love for You|Whitney Houston|1985|5vgOT8bJDf7ozIEFCSiunkKg1y61vxcttewvj
The Sweetest Taboo|Sade|1985|65sv21O0VNnzHfAyLgWNF1QQ3c4qilbft04la
Midas Touch|Midnight Star|1986|5vwEMzvUz-GQWRIYEIz-Pc5w1mlymtt2awvja
Sweet Love|Anita Baker|1986|65v2maVmo0p8i1JLIj6EtOFw39ujt9lgyrejx
Criticize|Alexander O'Neal|1987|65CHrQBCr9aAStPbJE9KsfiA2xlzdqhuzd2gb
I Wanna Dance with Somebody (Who Loves Me)|Whitney Houston|1987|5ve2f9B2p6A2ITXIeKxXmfLA2dxa2uzuorz2x
Every Little Step|Bobby Brown|1988|5vcVEQgGPlUnG4qa-9lDNivw1ujdunov0n6jh
My Prerogative|Bobby Brown|1988|65DKm0nltYcB10O1PzIO70ng28wvczt2wofgl
Superwoman|Karyn White|1988|65uLn419eEv_UWAzOuBPxe-w3j8n4rc763juw
Teardrops|Womack & Womack|1988|65eztMK4cxTKidvmP-IKBIAQ1odr031i1nu8n
All Around the World|Lisa Stansfield|1989|65nxC7nUtstmQS6nM9BnvDgQ57xivfhyej97
Back to Life (However Do You Want Me)|Soul II Soul|1989|5vfzl1OJSXaW3oB4p8PCk0Hwz1l2hbrw0so2
Rhythm Nation|Janet Jackson|1989|65deq0QHq56s0RdbSSpuklLgvp92vu0e85zz
Hold On|En Vogue|1990|65rwp1VQzPpn2dVuMKyBRjGQ2aedv5xxmjyz8
Poison|Bell Biv DeVoe|1990|65tzoTq1ic1lOh48pt7JL46A351swiqsjfyf7
End of the Road|Boyz II Men|1992|5vexVevyfZVs0_xZoK8K7teQ1panrucqnlmu
I Will Always Love You|Whitney Houston|1992|65KQe8oVBLew0Qob1hXidRXgbdj4y2c92nf5
If I Ever Fall in Love|Shai|1992|5vX5zl6gyjtzoEMGEG4fsUhw2utqdes7y0qu5
My Lovin' (You're Never Gonna Get It)|En Vogue|1992|5vC5UxOnC-d7b6VxKBzIZ0Hw1by9avus6lsgp
No Ordinary Love|Sade|1992|65StrSrmkKxh_av_W2hZns7Q32k0a3ta1hfa5
Real Love|Mary J. Blige|1992|65gjcvZugjSxoDQdjVsfi71A1jrj9h3r0nyvk
Weak|SWV|1992|5v2u4RSYcOG4inY9Jd4XJm9A2ip8z2zl0weza
Breathe Again|Toni Braxton|1993|5vD1oIfZnLxbxx651C30JeCgq64ynox24f5r
Can We Talk|Tevin Campbell|1993|5vsgVEeyZ2Wk1p9qU8ihyEDA4agwl7uozcws
Dreams|Gabrielle|1993|5vY2-tV7ABiThwfAULz0fbWw31vjabvxsxloq
Hero|Mariah Carey|1993|65l3trA2-dSjSsvkMRKs3cTw3r9qum9jlmfzo
Hey Mr. D.J.|Zhané|1993|65713DRcBqeI-De86w1NkXegmaarg7eyw756
If I Had No Loot|Tony! Toni! Toné!|1993|65HNCzDu1YFyqPPsK8n8z2jQ71afndrewibv
That's the Way Love Goes|Janet Jackson|1993|65MbhgX81H02PfEL6CT6jFXg7s3mvh58qgyl
Creep|TLC|1994|65hU0atoW-ZdQMmmQ5gAZ2vg5yiw8gcfe6uz
I'll Make Love to You|Boyz II Men|1994|65v2j1bTpjgaNCDPZnoTfDtQ1rodvo11hv8n1
If You Love Me|Brownstone|1994|5vPFQ_LM0C76njqcowRye8zg2ah03d6t18z1g
Waterfalls|TLC|1994|5v6YFOzXKC4M9qGXDqeBFzgg2b0zaly2p39zf
You Gotta Be|Des'ree|1994|5v8Il1J16iWEvvgF8APfA44w2nsfm7n80idiq
Always Be My Baby|Mariah Carey|1995|65INVvRJTTAeJB2_OiZkPH-g2vi3z0ceuz6h7
Brown Sugar|D'Angelo|1995|654STfEFnSAERODaH82d-5ZA1n4nao0j1cz5z|e
Fantasy|Mariah Carey|1995|65riWkqNrgwzkZraSxo0gZEQ3uzmlfd5w9ak8
Freak Like Me|Adina Howard|1995|5vgwa7GjMacCKEGjSnvXX-sw2mspp56551u6j
Freek'n You|Jodeci|1995|656RDYFianH8DsJveU_CF8RQthgytdsplzna
Lifted|Lighthouse Family|1995|5vk2NC4Wjr-fvDffGTI5144Qkcua4bfdes2e
This Is How We Do It|Montell Jordan|1995|65PjNtTPcr8zudMtfZMOgiOgszpi6fgon9gy
Ascension (Don't Ever Wonder)|Maxwell|1996|5vsSs9V1E1V_0Lv-JcAnC2Ig13jani31drl0h
Don't Let Go (Love)|En Vogue|1996|65_dIuBuBZv8bVzK7BewduyQpv457x6sclml
No Diggity|Blackstreet ft. Dr. Dre & Queen Pen|1996|5vltcnpeIrpSbOxV0YUYDIoA1tzh46wdy3dpu
On & On|Erykah Badu|1996|65XAOqH8Kp1uKh0-4zBJFFzQ1jq8dm1bmjn3i|e
Pony|Ginuwine|1996|657LqkbfS09C8ac93WlA_nCw2bspih1n82jlc
Return of the Mack|Mark Morrison|1996|65OG1SVG3Vcr2We5KoGhx2Vg2oq1gb7inlena
Twisted|Keith Sweat|1996|65h4p_91hRoTu2kTWBUbDGHw2zzzksvrq6r70
Un-Break My Heart|Toni Braxton|1996|5vqDjm_7NChLVYOri5yjG6Hg2jlvlwakjrv4s
You're Makin' Me High|Toni Braxton|1996|653FjTso-sszUqX9WLYvd_xg2bve87qjw582w
High|Lighthouse Family|1997|65aFL7IQSfgiGi4buvrDIIYA2tjomyztvelhi
Never Ever|All Saints|1997|65s6siouin0HQyPUxmiC40qwjvvd49i98p97
Together Again|Janet Jackson|1997|5vuCuV1kQP-AlEnBmnc3XUvQ3c3s2jvyb3u0p
Too Close|Next|1997|5vBUFuCjtpEs0BCCKaUlejTA39ufwbz97jycx|e
You Make Me Wanna...|USHER|1997|65rjgK3yiVLtei3hq4fibqTw17vwjdp71wgq
Friend of Mine|Kelly Price|1998|5vC0eJtFPGySOjx1_PfcHqVQ1lrej8kxd0aoy
How Deep Is Your Love|Dru Hill|1998|5vYyobIqtKur2cItqWsAotvw1qd26kcmdf1cl|e
Life|Des'ree|1998|65_ddGIvawn8YT75pCTgOqHw1mhxr5ff8dwzk
My Love Is Your Love|Whitney Houston|1998|65-hzhlRNrvRf4ZXFQvbuZBA3qt90w9mr6m51
So Into You|Tamia|1998|5vXnXkDrcp5GsiXakGUkHQZA184er4d7y06ak
The Boy Is Mine|Brandy & Monica|1998|65_8Bmjccp0FEtseRdeLu3WQ3g0s3i41r0ppk
The First Night|Monica|1998|65aF3iCG9N0UDSaQdNI-eqmA14cywsz3jg4eo
Bills, Bills, Bills|Destiny's Child|1999|5vAHgz3tM1LUDHy38B88xA5g2jtpcmw1yar0e
I Try|Macy Gray|1999|5vmboa5_Qt6wOiOzurYQiaqg1aw9wp69i5gqx
No Scrubs|TLC|1999|65WdfLrYaVa-9XhAXWeK0irQ25szxjs9ql7p7
Say My Name|Destiny's Child|1999|5v6RMGgcXAyU2mUbHucUtrwg235dvnj8519mb
Thong Song|Sisqó|1999|65wkSsDid-f9PaXllSjSRLHA3bblzojrj877e|e
7 Days|Craig David|2000|5vBiYWPeKPCDYebSF-OwDMDwsxfviiplu4oe
By Your Side|Sade|2000|651kj-mvtMS8GXUwX3g5ho7w1l682nzfavjle
Case of the Ex|Mýa|2000|65Ab-ut6tI-nD8UTVstYrMyQ1mivctugu8nbz
Fill Me In|Craig David|2000|65XQ2l8ENtY2eNiX6-gcwDig14y2iq2syj6rx
Gotta Tell You|Samantha Mumba|2000|650lo_diUPCOPJxYRy8sRJDQ3vgiwfrj4su9d
He Wasn't Man Enough|Toni Braxton|2000|65UuMPRN1wc1jPx-8cKZEhxg2efm8284w1avy
Love|Musiq Soulchild|2000|65omYNXxLpJ2_azvz1LxM-ggpaa3i4y8dew2
Pure Shores|All Saints|2000|65yE1FxTgVArH9VlS-MsV83A3u83cen3vjbid
Stutter|Joe|2000|5vUI5au4Mlh1l4VJZuCmwHmA37lb2iu4i0lcu
Try Again|Aaliyah|2000|5v5F_v4O3zz_gvWxaUT63iLQhk7ns5jkk3k8
Untitled (How Does It Feel)|D'Angelo|2000|5ve89zcUYCf8Uauyca0SeTzQ32ogy3sn8bheq
Walking Away|Craig David|2000|5vMkWgE__YZwHBdz6JqZCejA39gtv4phwnwj1
All for You|Janet Jackson|2001|653v8_87fB-ED4SI5Ar2lXJw1bb3azw3h2cm4
AM to PM|Christina Milian|2001|65PkerCW7hP4PZJG_euNPMag31yi4zfpsuy60
Bootylicious|Destiny's Child|2001|6501i2_aIUXL7leGe7ya53lQ20czpmldbij89
Differences|Ginuwine|2001|65JzWdU9bwZzvx55vdp2h7EQ5wjig5ldua8b
Fallin'|Alicia Keys|2001|65OSKRtTnxgYk6m5JDYecHdg124a5q1anp667
Family Affair|Mary J. Blige|2001|5vsNS0uT3wQQZE887tOAwr8g3j8qgwk0uk71k
Hit 'Em Up Style (Oops!)|Blu Cantrell|2001|65saD0astVrREn74GLGU53Rg2t9hyu8wcnby3
More Than a Woman|Aaliyah|2001|65Y1_GTOTq-qkWQuROiKTQGQ3791aojlwsphh
No More Drama|Mary J. Blige|2001|5vyO78p2s99vm_qrm7im3JAQ2ccagxzqffdzz
Peaches & Cream|112|2001|5vGhfnjaqxdaj0z7j4-zfTEw1gmhhqsy3ztrz
Rock the Boat|Aaliyah|2001|65Pn46DGcGlmQs7S9zGPaB_w1p3zcnksy3l9d
Survivor|Destiny's Child|2001|5vg5z1pBCJJwmRsfFs-KVatw184bbsli7zl90
U Got It Bad|USHER|2001|65SbkV3bu06qS9KXzJqdAGZg3nbr5szklmns3
U Remind Me|USHER|2001|5v1e0_PY8KNJvWR9h17Cx3dA2awxxdgnbdq75
Video|India.Arie|2001|65waQML9oQsoy4g-r2_CaE4Q5v6mifd1im2n
Where the Party At|Jagged Edge ft. Nelly|2001|65yuu8iOOT0K-wG_dgkU_J5g2h8tytq1esrb
Wish I Didn't Miss You|Angie Stone|2001|65-154p-Yz8kDO6ILyJLjFYwti3bv279szy0
Foolish|Ashanti|2002|65oLBSYh1PrV7BqttPArIdzAjuh14oyufcnd|e
Oops (Oh My)|Tweet ft. Missy Elliott|2002|65-qLw3Q_V-WhUN48NBEvlYA396p3ts7qq8oi|e
Stole|Kelly Rowland|2002|5vCGiw2W5K9Q5vNcOfqshSDQ3btjkmrqx4mv3
Baby Boy|Beyoncé ft. Sean Paul|2003|5vEnXWCfeJ_3NI5-KeLMWzew2oknlsw1w7jm6
Breathe|Blu Cantrell ft. Sean Paul|2003|5v2EMdzt7EYM6_lXeAoF5XtArljobdqnjwl1
Crazy in Love|Beyoncé ft. JAŸ-Z|2003|65en-zl8cH96aTvh2zzRx_yw29frts2jzwpsv
If I Ain't Got You|Alicia Keys|2003|65bpoaF8YgsEeRu9TvTSiqwg15gqewmeoze71
Milkshake|Kelis|2003|5vjI-krrPPnIuIuGJGTSjwZQ2kdvhl4xe3h92
Never Leave You (Uh Oooh, Uh Oooh)|Lumidee|2003|65u4ieLeATavk3yzb5WYxMgA2s9gbzfb1scca
Real Things|Javine|2003|5vRYX80Tf-6yE0lUNUkpLDHA34mjnqa9a2unn
Super Duper Love|Joss Stone|2003|5v8U3zLKyEKkd6cLK4WlEn9g6ruyz312h83u
Superstar|Jamelia|2003|65psaCGjVEfNQ__SifdCbpgA3rtism3lsp09d
Trick Me|Kelis|2003|65TJbTZChJRDe6VMKkCKpK9A2msvi97lsgqto|e
1, 2 Step|Ciara ft. Missy Elliott|2004|65vluiEKLNxVoh-eYJlvupNAlnstakrgieba
Burn|USHER|2004|65z9HA0fKMwmzh4m2KUiE2NQ2wi0p1kvifiq6
Dip It Low|Christina Milian|2004|65NnHTovW62fEr-lTtLsrk-Q1a3o297zc1x0y
Goodies|Ciara ft. Petey Pablo|2004|5vYVXXCClQBAIl5DrUgrvSfQ1166899bpwxi5
Let Me Love You|Mario|2004|65GhaezWA1xKuRwGpOchSv8A1gc1nijwprrgt
Lose My Breath|Destiny's Child|2004|5vzzZ3I-C_0Y-D4mLUybj3ZQz6trvkacio4g
Move Ya Body|Nina Sky ft. Jabba|2004|5vvs8wr8GSlWfN6nvkfoszMQd7a65quvzfyc
My Boo|Usher & Alicia Keys|2004|65Xgco2hAdvrmNCZcv1jwO9g22r3ba1al0zjs
Ordinary People|John Legend|2004|5vYZnqqLBBhjTEffnAxKVxBA2s2scktayohsk
Yeah!|USHER ft. Lil Jon & Ludacris|2004|65c0byyM-NIFl9umqRSlY3iQ1j3b1lph66hqb
1 Thing|Amerie|2005|65mCdhd0YYUODTRQhqczkkYglpvek8mcnqnh
Be Without You|Mary J. Blige|2005|5vcYonPEetI83lKG9bN9zKrwkl43xrnjggmf
Pon de Replay|Rihanna|2005|65DnG4QK9rX7A7PDJPomxi_wknq2j35813y7
Run It!|Chris Brown ft. Juelz Santana|2005|5vxYhlzVgONnDB-oHX6uCqaQ134rzqjp052z3
So Sick|Ne-Yo|2005|5vScT20t1g0ZHfyenjXFP7vg20v5gf5n9j6nk
We Belong Together|Mariah Carey|2005|657KIDcuYuonkv6RGPGfAxVwqqmw2dhpdstj
Back to Black|Amy Winehouse|2006|5vc58ksJGuxba6YNCqmblFtg3sckxkbltu6tv|e
Crazy|Gnarls Barkley|2006|5vvgLkXegaCehGFZ4PfP5cpw2k85ora52orqo
Irreplaceable|Beyoncé|2006|5vglbfg6MlnldFF7zH-yzncQ2kygouh5tdiad
Lost Without U|Robin Thicke|2006|65wanpVcqK-z8uwEOycswQIg3d9nv7hgw1g97
Me & U|Cassie|2006|65n4WCRH4j0P8qnUj92KvxDQrczj77uf2xeh
Put Your Records On|Corinne Bailey Rae|2006|5vFBF8Egyc1XLJyajnnbBcLg2dsh79sfcy66p
Rehab|Amy Winehouse|2006|65wH838ajhsJP2Q547rgJYmw26tfzcqey2q82
SOS|Rihanna|2006|5vFDMaN4aea_IZSG0kdgTdrQ24fdqfdxckkyn
You Know I'm No Good|Amy Winehouse|2006|65uJxaqVQzaMg40XX9hYYv-w3mn41vmzidos3
Don't Stop the Music|Rihanna|2007|5v9lsNnq2IxheUqN5M9led_wz18tursbz3sp
No One|Alicia Keys|2007|65iFLL76MtQKgpzYnhfIy9fQ2omnr3nfc0bcb
Umbrella|Rihanna ft. JAŸ-Z|2007|5ve0UiQYgsQJs6myMwaxQoag1t8zae78rhnky
With You|Chris Brown|2007|65BpihW9AQmU6eSE70XOXv9w17gn1rafdbsae
Bust Your Windows|Jazmine Sullivan|2008|5vL3uESEu2VktqEuG4tDCt7g32m7lmy0xgbdr
Closer|Ne-Yo|2008|65R_v6M3ICChnNOcBjt5yLcA4wu1nv7vtxoa
Disturbia|Rihanna|2008|65pRBIb2riY76GyyXhvoElsg3gzjqzgzrg34m
Forever|Chris Brown|2008|5vv-cgE7yjJFxg2LR0se2JFg1btfvk0bgk5t
Halo|Beyoncé|2008|65vM8WTvpoEcJeA_h8qObmNw2vyh6yba8fqe6
If I Were a Boy|Beyoncé|2008|5v8CyLawHAex1UGbfB0m4XKw1o0w9jbuwt6v2
Mercy|Duffy|2008|65Ncgws6UMU2bABViwGG41ngavt1n65du1pb
Miss Independent|Ne-Yo|2008|5vleg_Tq2URWREJE0zwsERlg1pchme1gi4o0w
Single Ladies (Put a Ring on It)|Beyoncé|2008|65OyejMkjupbEc5UsGeFD25g1mnhm9tkfjyxc
Spotlight|Jennifer Hudson|2008|38VLi5wPOSLDjIYd-PXdE3vghc7svqx1ff0o
Birthday Sex|Jeremih|2009|5vqBobY8Q3cshC1bzuw0R8mg3u44ae53tkto2
Empire State of Mind (Part II) Broken Down|Alicia Keys|2009|65u0IlCtFtGIHxKSakU3E2Vw3nzpjqa38ww0i
I Like|Keri Hilson|2009|65Ekn5VEygEsuJPvJiyJP4Kw1iq01c95ajqrv
Knock You Down|Keri Hilson, Kanye West & Ne-Yo|2009|5vQMzZe3jgV-k6b9B7vE-jNwj4fx873inola|e
Rude Boy|Rihanna|2009|5vpEBgpM1twspmhWqUqGeUUQ1tzjqvcylo1mf|e
Bottoms Up|Trey Songz ft. Nicki Minaj|2010|5vfbYLI6NOTyLJ5snbBNztVgqw2sokmki9b|e
DJ Got Us Fallin' In Love|USHER ft. Pitbull|2010|5vv7mCMrj57uZJbqGkpGWo1gqp30ulfuzq7l
Grenade|Bruno Mars|2010|65Hm6PSXj9lpgWlVAMb8oHMg1dpxjceqsdmbj
I Need a Dollar|Aloe Blacc|2010|65hQTZIItUuCAD6vUp22yd_w3l4t9ky2p9ydl
Just the Way You Are|Bruno Mars|2010|65cdnrQ4cDGFjHp3yXnVdSCg18150rvcbiaeb
Man Down|Rihanna|2010|5vlQgmojfRumYQsE5u9RaVQQ2gzwb3po38p1e|e
OMG|USHER ft. will.i.am|2010|5vsXtpLNV5BKpQit8EcxnsCQ3ken0ehj2c07d
Only Girl (In the World)|Rihanna|2010|5v4MRk2UdSWsHgO9Ghkfisbg1gr3omrsl8tl5
Sure Thing|Miguel|2010|5vxDzvWKt3Q7OIQDN_Kfl1WQ1ov9rtwietp20
The Lazy Song|Bruno Mars|2010|65nMlLW5zgAS9rzFubdwshFAgj9l6p206mo
Love On Top|Beyoncé|2011|5v_g1DETAndF11m67DNUpU5w2b6e24b404itp
Motivation|Kelly Rowland ft. Lil Wayne|2011|65bQG4echL4VtojlYjbz5kCQ3eono2yqa85ge
Run the World (Girls)|Beyoncé|2011|5vKqUvqLgymKm-8DJBOJRbNQ1vbv4zhx73t3q
We Found Love|Rihanna ft. Calvin Harris|2011|65F6BNOMoULzRcoNOEN9nvqA1xm2zbed704h2
Adorn|Miguel|2012|65uDu-RXV_9hhRObVpxhyYZg2la091rfpur7n
Diamonds|Rihanna|2012|5vIGrzBsUOYkZdN3_fcu6neg3dg1dnub33p2h
Girl on Fire|Alicia Keys|2012|65YAvdXwMd1AT3dsmB_N8_QQ2azx212g24c0x
Locked Out of Heaven|Bruno Mars|2012|5vKsRjklYH-ck4JTiZ2tkmug278cctdt48lzf
Losing You|Solange|2012|65Gw02Optj-Xtmb43z8jFRMAsd76yab55yp8
Lost|Frank Ocean|2012|65cwGm5XNRshnGWTlJ8ud2IQxn7dhf6qhmd5|e
Stay|Rihanna ft. Mikky Ekko|2012|5vzded0JsgE9RejU_ADf81cg2erwznjs3e5fb
Thinkin Bout You|Frank Ocean|2012|65fqMR9XkKhOw8rpQPiVmeYg2yvjo3fauaddb
Treasure|Bruno Mars|2012|5vs33bBENm-dEfHp8yxCFczA3nfg4wwbt7swq|e
When I Was Your Man|Bruno Mars|2012|5vQ-8_xmBpoBFcb_fdy11R5Q2dr9nk2l2gr13
All of Me|John Legend|2013|659sCkm3Bh0tEWTbpY2UymDQp5v8ns4doh2f
Blurred Lines|Robin Thicke ft. T.I. & Pharrell Williams|2013|5vnlopXOeA2LXEbZq5zP9K-g3nhy9u2jdymd4
Drunk in Love|Beyoncé ft. JAŸ-Z|2013|65WMDIBVypmzDmOQCRoHEiKQ2yinaw6lo87gs|e
Happy|Pharrell Williams|2013|5vv818S7Ecs3X2o2PIYLBxMg2dgzd2gz3py6q
Loyal|Chris Brown ft. Lil Wayne & Tyga|2013|5vn3uoq63pQ8B5F-AxLE9udg2z7q2l8dw5gnt|e
2 On|Tinashe ft. Schoolboy Q|2014|65w9QpHIWvL8Hg1af-Hr-2Lgd3i63fxh9bh9|e
Conqueror|Estelle|2014|5vk4anaqQBqwPMgsFqZyqn1g2oqj8hbujrif
Don't Tell 'Em|Jeremih ft. YG|2014|65SnNwiO8_trh0m3szOvyzKA2skfymgo8bwxm|e
Earned It|The Weeknd|2014|65BBN6upn6YzGB1daQl6uXvgte8g3962abuw
Post to Be|Omarion ft. Chris Brown & Jhene Aiko|2014|65PyXv8A0aZQE_6zfXHXbvRg4n2i0o3mf5se|e
Recognize|PARTYNEXTDOOR ft. Drake|2014|65hhxls2yF0Fe3tWVwkUkjdg3a1gnjkf8g3j9
Stay With Me|Sam Smith|2014|652JDvPZW4IiRf8k7VajWUSQ1qy9ch9w3ggtv
Can't Feel My Face|The Weeknd|2015|65Hs1QsjQ7xXDZdn4InlbgpQ1k5s9lkvlgm0d
Coming Home|Leon Bridges|2015|65XVHklejSPQWrRe_hDTzNZAopuykrykv02h
Don't|Bryson Tiller|2015|65vm1Nk7yJXroYw99lA2gdrA1myjqnaujwhe2|e
Exchange|Bryson Tiller|2015|5vS-6oU54JXBLMsxAL-LQipQy0hnvas5kng3|e
Here|Alessia Cara|2015|5vG3tUj9BRG88ZT_S1FTB9cA2bqipxcjxup9v
River|Leon Bridges|2015|3hZAH95YYghVsml70CpBPp6g3jildircq4yy5
Say It|Tory Lanez|2015|65GX8zJEQb0F50JVCMkUPyZwuez1xpjeyq1o|e
The Hills|The Weeknd|2015|5vXsBX3vAFYjVJ4GhZlcngFg2mhhbvs6h1aor|e
24K Magic|Bruno Mars|2016|65RcTLKGcP8f6WeH-hYBu7Wgf8roeecyqf2m
Blue Lights|Jorja Smith|2016|65LwDSUKHszJ8IyeWVuv_CnAuo0ls1phwdwg
Cold Little Heart|Michael Kiwanuka|2016|65LjpIFB_SyS7PBdVXF8fjOQ28qmosttojgxr
Come Down|Anderson .Paak|2016|5vGNXe_VNTXH9UBC4T5J6q5g1qkdhu8qws7zm|e
Cranes in the Sky|Solange|2016|65q9thTGUF48kue63j1gQILQ3dlxnjuucpglz
Die For You|The Weeknd|2016|65UFAahr106Q2KVmjJtebn1gyux8c4sfd2nl
Formation|Beyoncé|2016|35GeuzR-nw166Coxir-pWiMQ1tv6air6a6ov5|e
Get You|Daniel Caesar ft. Kali Uchis|2016|5v-1ymlDHZ_TbjpZELVNPsfA2i93d2oa6ytza
I Feel It Coming|The Weeknd ft. Daft Punk|2016|5vca_gf6rnxPDbAsBb4HWR0g19aa0dif3pcwv
Location|Khalid|2016|5v1MqEG98h759VROvt24xamg36t749j981v23
Needed Me|Rihanna|2016|65KraS2G6LKG6clMUpRsy99Q23oie820oc0mg|e
Pink + White|Frank Ocean|2016|65uhHczRbSnNgT8IW3OswKCQ9wq67x8m7kx8
PRBLMS|6LACK|2016|5vuRmAZj1v7nUHj4tbr02NPQ2lqelco7rf2ow|e
Redbone|Childish Gambino|2016|65BfHiW6pGWmAECqjVJIPUhw123elxky9czkl|e
Starboy|The Weeknd ft. Daft Punk|2016|65jR6h2vr_Rj4pHiJkinaxtg21b94iqif4jfm|e
That's What I Like|Bruno Mars|2016|5vD6aB769Cez9_YppDwtjCIg12y3c1z894g9w
Work|Rihanna ft. Drake|2016|65TLLFjAqb38Hc_2cIXf3_bg3s5wpa3v82bgz|e
Best Part|H.E.R. ft. Daniel Caesar|2017|65V1ow4oOyCBAQTWgTQ1IUdg2aj39wsjm5fkw
Dark Red|Steve Lacy|2017|6500atVwGOmHoI4MPNMKmOSQ1wyvgydaohkqx
Sativa|Jhené Aiko ft. Swae Lee|2017|65w3IgRfPwaTeJEj4uhxai1Qw9wxkguk9yff|e
The Weekend|SZA|2017|65U0gCjBE1_QGilvMBIkbq1w1xsx6xhh8qofp|e
Young Dumb & Broke|Khalid|2017|5vp8X-nyfivhZOQMJtS5qhBQ3jd89ws4bpl0p
Another Lifetime|NAO|2018|5vprZ4D9yyoNcvhnkG2z5Tjw3lsdk1ubmx464
Better|Khalid|2018|5vGnBdH-ud14IkCzcJmIrhGw2drxgvstau2g6|e
Girls Need Love|Summer Walker|2018|5vPoMhKyrvjJEF8TsF6YgcZw1e6q9czfjuy1y|e
Level Up|Ciara|2018|65y8qCJbgnujKp_ZRVZR-P0A3a3iwrqz7yiog
Make Me Feel|Janelle Monáe|2018|5vGvB10GJ6MRH4k84pqETqzQ2kdd5x8ju0cj3|e
Shea Butter Baby|Ari Lennox & J. Cole|2018|65b_3twbIzEFfLjmHZwEzx5w2dfahg91bkspd|e
Trip|Ella Mai|2018|5v-46lgXvlqPiY0dj1c_MVBQ3po63qwcvmem0
Be Honest|Jorja Smith ft. Burna Boy|2019|65qlcfOCLiJIZWh7ljfkaqcw2pvur4ap3xj3b
Blinding Lights|The Weeknd|2019|5vGdZg_-Opg3cVo85LKOicrA3vyql1p7x0sa3
I Want You Around|Snoh Aalegra|2019|5vB_8gzTvAQWIQocVV8E3Rhwb1l7is4cdpnh|e
Motivation|Normani|2019|65nxdblxnAhn0xi96aKOdqYQ3345zqh1br3lv
Playing Games|Summer Walker|2019|5v8rmm7Jvf1vT0DZ8_VnbHWQc93jy2aaalk0|e
Streets|Doja Cat|2019|5vTRKVirCDl9JvQ4-sA8qKEgl1l9e27sg4hi|e
Talk|Khalid|2019|5vgR5KP1zylXrVRtkTFSCj3w3qj4syho1y7ap
Under the Influence|Chris Brown|2019|65h_6k82ysWC-cTvOWhQyFSA3dh9nvrmzorco|e
Good Days|SZA|2020|5vRZmsl4v2h9-pn8SLAeRqCg3pg0xdhn1q8o6|e
Heartbreak Anniversary|GIVĒON|2020|5vhRvjLIuksDKhuEdFjzAq_w1v4bn5brhujnn
Save Your Tears|The Weeknd|2020|65FEyTSwzwaGJyCaiBtyJClA2fzcov424fxja|e
telepatía|Kali Uchis|2020|5vC1bLwhugIL5KwslJQSKlKQ1uo89tzixi7ck
Wildfires|SAULT|2020|65H2G9xqcb8MLi1mgbLBPSng6v0s02jpr6ik
Girl Like Me|Jazmine Sullivan ft. H.E.R.|2021|65GwLj0Oehkh0L2AI49WC4Pw1brg7r215rvvm|e
Have Mercy|Chlöe|2021|5vTxOesbGE3st2eHAp6Kv3ag2g3ci3dan4qa3|e
Hrs & Hrs|Muni Long|2021|65EYJZfrzeO4e0S_diRghwVA2qmrvg58v2ez5|e
Know That You Are Loved|Cleo Sol|2021|5vKp1_T88Z-Y-jst_Mie1W1Qtgg4065nhocy
Leave the Door Open|Silk Sonic, Bruno Mars & Anderson .Paak|2021|65ukP1LyuwTN6l0In8AewU1wf50b2spyz5gp
Over|Lucky Daye|2021|65P7CUCBdcXw22dFd3U4Zzhg4olz70qcps5b
Pressure|Ari Lennox|2021|5veEOT6cbN-WMAKsr9IB6vCA1tqvxgw8ptns3|e
Smokin Out The Window|Bruno Mars, Anderson .Paak & Silk Sonic|2021|65QxM-2oKe2Q3be37KoE3BXA3k0aujss6i460
ALL MINE|Brent Faiyaz|2022|65s3_7-Biios_Qjn7f-Wd6rQx1kq5pw9avet|e
Bad Habit|Steve Lacy|2022|5vUcDlxEbu23lM3tC-FnixPQ173oaxwln7jdf|e
BREAK MY SOUL|Beyoncé|2022|65-mC0i1kGCmRoU5K1xkjJUw9fnvdo8kda3u
Cardboard Box|FLO|2022|5vzgjKn1GvtYCyVY9y4BDlHg3oah6bcnj4zvv|e
CUFF IT|Beyoncé|2022|5v7_jsGb2gZ-vpjaH5aV4Mywr04say285a6u|e
Escapism.|RAYE & 070 Shake|2022|5vE1qJPgNLHRFxyKHm-EjRaQ2o0mtngkei1qw
ICU|Coco Jones|2022|65hYMnwJJ5Bqe5P5GYi_rNsg11aftxlii5h0c
Kill Bill|SZA|2022|5vRSvq1sf1gtT19-yHYBS0zAm2srs43hph9p
Snooze|SZA|2022|65XKeOTiRfUCGFjEWoBX6ylgwhysyhjyuzv6|e
Unholy|Sam Smith & Kim Petras|2022|5vRLMDNjoidLeunMBMG2pKVAwmrjjnax63eb
Always|Daniel Caesar|2023|5vIiMUjzPjIhaDsPzeGp99ZA2qg8zl3kuxaxi|e
Dive|Olivia Dean|2023|65DlmTEudS94BjrJUWgL9t8Q202904hwup2h9
Good Good|USHER, Summer Walker & 21 Savage|2023|5vgEzJ2EGZT2o9U3RQ3Ovh6A22w4a9h3yqubi|e
Little Things|Jorja Smith|2023|5vUlHZOqWD4c7jc8VkHSkxKQlbn2hje0w2bh
Lose Control|Teddy Swims|2023|3ighg1E0JLRJssDcCaKZHxHQ1ooyic399fdta
Made for Me|Muni Long|2023|5vVWmXejHowWVRJhAC3ZvCAg3d9y00ogqyune
On My Mama|Victoria Monét|2023|65ECoWmR7k4YTUwjOSzhPEZg1bchwk8gxg2hk|e
The Door|Teddy Swims|2023|5vbjaJhSslF9Ais8x0JTJDaAnyc9pc3a9osw
After Hours|Kehlani|2024|65GrRbpuNjiu1t1-v5jtcAnwgvw0t7fb3bf4
ART|Tyla|2024|65RZYYw5I0XSjsrYTG9-dHmQ35gityrbfloq9
BMF|SZA|2024|5v6Z3sBtGVawps_F4EqQemcg36ktpuk4y5jpc|e
Love Me Not|Ravyn Lenae|2024|5v5FbNfNKJVTqcOZjKCMoLSw34itwg511e63g
MILLION DOLLAR BABY|Tommy Richman|2024|5vYPP1XGMrPAIPMjXcls9B5g1ajm7qji6nw7t
MUTT|Leon Thomas|2024|5vD8_BVVgVNvOsOPT3joSk5Q1fscgj1oyqtxw|e
Nasty|Tinashe|2024|5vNwpmya6lOjl1JictV3t6fQwoj17pfd7gkf
Residuals|Chris Brown|2024|5vNy-Buqz2i7dXotUwjVFiDw1q6v4ftd3kw6l
Saturn|SZA|2024|5vfCiz7ZqpZFSSxuRtIISb7Q3xu9f2kwn1md
Timeless|The Weeknd & Playboi Carti|2024|6528aTv0_AvZrOGuEidbVcvw11ked7djvvddl|e
Burning Blue|Mariah the Scientist|2025|5vEUXln5zXzC3IQN-jr_kRBQ36gf64oir8t43
Cry For Me|The Weeknd|2025|65oCUSw27NnQpZg5Zv1Z-UYA1uvz4kmlj25dy|e
Folded|Kehlani|2025|5vDgQSIgmiHoqg1VE3Ib-OcQ2y1vadv11ig4s
Is It a Crime|Mariah the Scientist & Kali Uchis|2025|5vRu66foxwOtZ7L9E-Xd1qEw2wx57s38jurdn|e
Man I Need|Olivia Dean|2025|65QrtbISVQYgW_PDNLDn1hmQ3ooazkx9xrc5j
So Easy (To Fall In Love)|Olivia Dean|2025|65swrAbxt49XmOcuL8nrOiyA1jm0x9fy0o0xj
WHERE IS MY HUSBAND!|RAYE|2025|65amdwtUkneFRZFVa4wntVIA1f3iyv0ki5fiq
YUKON|Justin Bieber|2025|65yNut-XXzuw3DyNKL8JtyxA2955bumwh8dss
Back and Forth|Kehlani ft. Missy Elliott|2026|65i4FVxaOmtH9Uba4y8fecEg1xnrhhnkza02e|e
Drop The Lo|Bryson Tiller|2026|5vSb5bqU_37oFlubNsyEcdcwpflqyryl733r|e
I Just Might|Bruno Mars|2026|5vhu9YS8tGQ98S4_zktDZojA24liadd1600ek
Joy.|RAYE, Amma & Absolutely|2026|65gd4L5v70ffXj7t080LdcyQd3nsi9gurf9h
Let Me|Victoria Monét|2026|5vQ8lu2XfKrKqlZJeXum5Newefivajt6k40k
Man On A Mission|Chris Brown ft. Wizkid|2026|65nHWIGTJzKvCXTe1wnDdLhA3h8mt8pzverci|e
MORNING DEW (DONK)|Beyoncé|2026|5vus0eQebRttBrVXROx5Z2dAlsajtasz986x
Mr. Know It All|Teddy Swims|2026|5vi2biwnO7EEE-N2SMVOsAcw29gjrv5ndgwv4
oh yeah?|Steve Lacy|2026|65PfTis8jsVIT90V_oqUMBTQ129mop3au7jnz|e
On My Soul|Bruno Mars|2026|656ysu7ifPAAtCZcvNOEpi5g37d9tnm01oe0w
Risk It All|Bruno Mars|2026|65YfzX6OogL5A2cglRbNBQ5g2ogjtskudg6qr
Trophy|Leon Thomas|2026|5vxCTC6DatckT8styZ7O7w5Q26e9gabd9udtv
#Pop
That's Amore|Dean Martin|1953|657ma-Ke1VCLdyXIBcEQYxiw30c2g8iqowa14
All I Have to Do Is Dream|The Everly Brothers|1958|65ry6bQqew17_e1XLsWYzIgw23bj92es0ipk4
Nel blu, dipinto di blu|Domenico Modugno|1958|65icfGgHr7TvJgT37CIMPsrw359wvca3lac13
Non, je ne regrette rien|Édith Piaf|1960|5vaufaPxOcBeCKipiLmhMCzQ1057zuhg6dui0
I Want to Hold Your Hand|The Beatles|1963|65iaBzDYRZIccuIBrunapEFgb484c8s44ym0
She Loves You|The Beatles|1963|5vsAASI2gRo-aCG_3nEOI1Zw1ot9443po5c6z
Surfin' U.S.A.|The Beach Boys|1963|5vIAFXXv_rOydLG-nN9bXgqw1tjddlza39uqb
Twist and Shout|The Beatles|1963|5vodp0dcNVjs_0aiug6FcVYQ1h1sqg9jdmvxs
A Hard Day's Night|The Beatles|1964|5vwtSkC2oftILUYc6xX_g3Hg32lpklheqovag
Fly Me to the Moon|Frank Sinatra ft. Count Basie and His Orchestra|1964|5viDAIbqAg2QJsn5Df7sbh1A30wu0f8yvzftl
Oh, Pretty Woman|Roy Orbison|1964|5vvEXF5GHZgHTfNGEX-4FGwg3s18kmy8bylzb
The Sound of Silence|Simon & Garfunkel|1964|5vac8uYJuDcnPkCgEe99Q7GQ1dw7927yuecjp
California Dreamin'|The Mamas & The Papas|1965|5vBsfHL0HJ7SDwnAG5Aj6ikw1ow1z5sy50tz4
Help!|The Beatles|1965|65JzMFyhX_viwJH1TabDPH9A1w347545x6wbp
These Boots Are Made for Walkin'|Nancy Sinatra|1965|5vkXaR0n-RjGvZFsTBiTOH1Q34lu71xegpqoz
Yesterday|The Beatles|1965|65a30ZHo7XzHHtwD4YaNAtZw30n5u0enscl3f
Eleanor Rigby|The Beatles|1966|5vJeO4SkmDb2KCgdLExxBUXg3j5pzvle5x6wi
Good Vibrations|The Beach Boys|1966|65T6Gy_n-ZikxyqQgEx38rWA1i7rbqr165lq2
I'm a Believer|The Monkees|1966|5veZNcwgk2Nck1GFutOGX4XA3eszgmo0tys7y
Strangers in the Night|Frank Sinatra|1966|65p7nkkeYbWS_i7F3g4KYPAA2aolz36h9xun6
Wouldn't It Be Nice|The Beach Boys|1966|650Pthi9OQ4o1z9kc_3HieRg3qrwsc9yy6tzn
Yellow Submarine|The Beatles|1966|5vsGFk5YxJo7G6rRtbwBpqEg32xlx7agcg17p
A Whiter Shade of Pale|Procol Harum|1967|654I66uLCEA8b2ujdp-CqHzQ2dk7lo20j2g1c
All You Need Is Love|The Beatles|1967|5vLfCUIocznWdtfiOd6Obo_w3g2akh109nvou
Brown Eyed Girl|Van Morrison|1967|5vUeDRe2Uu-xQ5_02ekBs3Ag1njquvpbv73o7
San Francisco (Be Sure to Wear Flowers in Your Hair)|Scott McKenzie|1967|5vTP2NZ7yI_-EVJh2Xf0VE1gz5i2847zp2d8
What a Wonderful World|Louis Armstrong|1967|5v8Cg-NrK1rg1SdptVU1y99A2ophgkk1xyeq3
Hey Jude|The Beatles|1968|5vPQj11x4KmdkQhdUOzJcruQcu4iss0rhyga
Mrs. Robinson|Simon & Garfunkel|1968|653DShhITA_EdxKrsayD3scg10a6iggzmf2oz
Come Together|The Beatles|1969|5vJ0LQ4YsNQ2InNOFc1HjFzg3t2dzjuy07o47
Here Comes the Sun|The Beatles|1969|65UTqW2i-AwYGogHU3Vgdrew2y68tyrrw8nn9
Les Champs-Élysées|Joe Dassin|1969|65bfF4EZb1AcL97fhUcav_1A1w0r3d9tovfv8
My Way|Frank Sinatra|1969|5vy9n2LWcDVPjZX_3B1-_gtQ21sz8v9g5prxb
Sweet Caroline|Neil Diamond|1969|651pFyYQJiuknGUVSJKbdz2Q2d9b1dbjum4iv
Bridge Over Troubled Water|Simon & Garfunkel|1970|6555tgxElxrtmSqttX1FPNQg2jluv9qtkirr4
Let It Be|The Beatles|1970|5vYHb9j0Iq1eN7AllTvJPPvQtz4lwlwg36vj
Your Song|Elton John|1970|5vhfReCIckQURUwNh_CsQvUQ3seiw40avgqc3
Imagine|John Lennon|1971|5vWlQ1jJyfZtv-TuZ3uoifVg2080jaua91gs
Maggie May|Rod Stewart|1971|65URTlGOvutSRIOqjUqhfezw1kjjsweiutrgg
Crocodile Rock|Elton John|1972|5v-Xq7v6CqRb5fub8vAwUxxQvhaeok33fxs1
Rocket Man|Elton John|1972|5vjAltpxC2QitRtvH5emY4DQ1470qmifd87ut
Piano Man|Billy Joel|1973|5vtZtA4tpDTSqehVHwnr7cOw3nbenzx9njxyb
Waterloo|ABBA|1974|5vxnwAihJegWvWBRMCmEihTQ23cfl1qjrv8kj
Ding-a-Dong|Teach-In|1975|3700spQXrFSDoFVMcmrXPx0A34fc4zp427rbn
Mamma Mia|ABBA|1975|5vWcB6aUJDr14yCsywSVuHCw1s330h18f6dgh
SOS|ABBA|1975|5vAakkGkns5qPFhM_cqLjTXg2ugm72exad8kq
Dancing Queen|ABBA|1976|65A6EVwCB2cPTa1b7MIC5k-Atg1ih9743svr
Fernando|ABBA|1976|5vtSJ5m-GdKXXCYc2N6ulGdQ2b4j1dq99npxk
Knowing Me, Knowing You|ABBA|1976|65yB1QB-TKpDUw_MSFJqBv6g1wwbkv077usa4
Take a Chance On Me|ABBA|1977|5v78M6jcEuwCNwT3ZPEQTv7w396wv2dhylz15
Ti amo|Umberto Tozzi|1977|65732VauiLp4H2frqQTrbMyw1i5c1qwa69xu2
Da Ya Think I'm Sexy?|Rod Stewart|1978|65YPH4V5yzX4j76VTVr24J3w30243lcvo70s3
Heart of Glass|Blondie|1978|65Hjw2V8FPnYXIsH4NfwuQEg3o854trf2nju6
Hold the Line|Toto|1978|5vcQas3_tM1dENFI9VzHdGkw28f44ulkqa6ai
Roxanne|The Police|1978|5vgWw5Ev7oI_Dv583aicJ88g3tlbnv5i2df2k
Wuthering Heights|Kate Bush|1978|37azvkDIIDelYcUeOGPcsVfA148hs3a4hh6qh
Don't Stop 'Til You Get Enough|Michael Jackson|1979|65Aov0NnJ5DdBLEK2_InWrgA1mu1shyjvm7po
Gimme! Gimme! Gimme! (A Man After Midnight)|ABBA|1979|654_aXFOi2B0IT1EjESTUUUg2pc81pjltsh31
Gloria|Umberto Tozzi|1979|37yP8osRZc809Tw5NeEUes2w2avvd4eqmbhv0
Theme from New York, New York|Frank Sinatra|1979|5vw-vCTIe-37lewc0bCrChbw12m3pjbwlz7jb
Call Me|Blondie|1980|65sRO1aYY5sHGRmTyPj7DTqQjb8xyl48uo5b
Super Trouper|ABBA|1980|5v9XYU3SFOuOKLdfypYf_doA30z9z6cexd06i
The Winner Takes It All|ABBA|1980|65x-JROxHBtSZrvvUGIvP1pA2h35za8hbrr4r
Don't You Want Me|The Human League|1981|5v-72PlrMNQPbJGnZoMwOQuw18b0n2vn853pa
In the Air Tonight|Phil Collins|1981|65h9zlkP8MMZTfwRvJs6of5Q8n8yn6hvdd1w
Just Can't Get Enough|Depeche Mode|1981|65AeQ-tALueUX57tWFZRq--Q38kyba5h68vs5
Kids in America|Kim Wilde|1981|5vWMX-PzE3_lDcQQmNRKhTnw1c9egdiicp5pf
Tainted Love|Soft Cell|1981|65JCG6NR13misubtg694Tuww2jp1xra8k0sma
1999|Prince|1982|5vn2GQGq0eXQMhDaaOPtivmA808krubxn9lr
Africa|Toto|1982|5vuz0Ho7OvLJlcn-tyeWJowg2i6z7u58v16ij
Beat It|Michael Jackson|1982|5viM1GvdunHcKmO-jBEaxPwwupom61kb9oq5
Billie Jean|Michael Jackson|1982|5v3LyKPkzhwA3MAu2iISBTxw1rf5etntdeg86
Felicità|Al Bano & Romina Power|1982|3hStrPUNl-sBfkzMQ7wLCdGwhc2q6j9yffhk
Gloria|Laura Branigan|1982|5vbadpmyt2rf1MuLpPu5fg8Q1vtdk9pakkaha
Hungry Like the Wolf|Duran Duran|1982|65uTU2Exy8nlVQqmirid24HA3mkcylykmww9m
Rosanna|Toto|1982|65jbvW9WiIe-1wdA3QqPh0zQ1l518zw8owbei
Thriller|Michael Jackson|1982|65WIzLmqt5SjhDtdTCTqQoWQftw17tfengag
99 Luftballons|Nena|1983|65DCTJR2QQd6MFfAmH1hOtNgi3jgll9gjfr
Club Tropicana|Wham!|1983|65eTfAp-cvmUPpF0ZeAorzBQ2yy1lste2hqfj
Every Breath You Take|The Police|1983|5vM1XOtmeb3t68niAkDBc1QQjme94g9adt8b
Girls Just Want to Have Fun|Cyndi Lauper|1983|5vlR3tPU4xFFJCtsw2BwoiBA2a0ibyqcky5i8
Gold|Spandau Ballet|1983|5v63YzFdO2Zb1uER0lC7lQOQ3ljusxgoppggs
Holiday|Madonna|1983|5vPLTrrTVNjum2IBzQCpR4Vw2ey91mbto43hk
I Like Chopin|Gazebo|1983|5vhWclBjqf3gVrR329zEccMA1xp84fxdnmlm0
I'm Still Standing|Elton John|1983|5vTRTxeWJ5XzX5wqGJwi1f5Quu0uiapicd17
Karma Chameleon|Culture Club|1983|65qUIgftFIl2q559ax6u85Ugc6sxse1mjqcm
L'italiano|Toto Cutugno|1983|5vTKnNeQdSorNf8XQpVlKQYwtxxdngvztmjr
Sweet Dreams (Are Made of This)|Eurythmics|1983|65CEaW_rw2hmmd_EzwRuOsVQ3g015ul2juom1
Time After Time|Cyndi Lauper|1983|65Ar1efI7-khhskRxpxMXAYg6ch4voj3676
Total Eclipse of the Heart|Bonnie Tyler|1983|5vRz01s7N5EtmPv4gpnjytfg13fy69v1rffdd
True|Spandau Ballet|1983|654NgpFtNH-9LmOMDmhO_7_w2m789sbsqmhbh
Uptown Girl|Billy Joel|1983|5vR-1qiWOqEsB7E4wsCG8_Rw2t5lv1g1l1rpg
Big in Japan|Alphaville|1984|65noQyK4BEA17rHL4W3dwYIw3plpq2056mpxd
Careless Whisper|George Michael|1984|65fLvYDCmhYULQ894z6FaaDg2qlq4t5to14w0
Forever Young|Alphaville|1984|65HW2l0XRNqyPg-Js0nVQ21g2lzxqd0xiogj
Holding Out for a Hero|Bonnie Tyler|1984|65cNvfMmQQuYLb_FO61iTjiA106m2jvcpnqix
Like a Virgin|Madonna|1984|65jdZRae4-n6xRZo27GO3dng2xavw52zjpbqt
Material Girl|Madonna|1984|65Uu7smGxIInnC1O4w4ctXcw9kpukwvtvv8y
Purple Rain|Prince & The Revolution|1984|5vEQkwe829ILGuvMOcYypzpA2ehsjpc4nkda6
Self Control|Laura Branigan|1984|5vWnP2Ta1BbPwOhXQeT2O8aA1wn3sytjn0tmz
Shout|Tears for Fears|1984|5v2NyikPRFD3j52RIQTPTsPg1ahlf5mw484ox
Smalltown Boy|Bronski Beat|1984|5vjwfauQ1P50HlY3KnhZQWeg3thirsu0zjlqj
Wake Me Up Before You Go-Go|Wham!|1984|65WdDfH7mwwfDSfq1Z7p_h-g3aqxtd9jiu0zr
What's Love Got to Do with It|Tina Turner|1984|657SD88VBZPIxf3qrBfXMgQA1upetygmh4m43
When Doves Cry|Prince|1984|65Y5gAP0-JaXrYCr22uLbx4w276ts4h14sysn
Addicted to Love|Robert Palmer|1985|65OWUBH_CurSHFMaTF1iUcKA1cex6dj1dkyse
Don't You (Forget About Me)|Simple Minds|1985|65fl33a3y3ra8ABxIqDA5Z2g3d8ywln2af0fh
Everybody Wants to Rule the World|Tears for Fears|1985|657SMffHjLO03zEvxrfsCQYw32riw3gs7tg3r
Running Up That Hill (A Deal with God)|Kate Bush|1985|65nbSHvJqmOQ2RHX4jS8In8A4ceee6ff28fa
Take On Me|a-ha|1985|5vYAMzH3TH-_ckmZOTFPQv3A38tdk5g6egk9j
West End Girls|Pet Shop Boys|1985|5vtZAJeLv7fmyT2A_kcTIR2g3jqrzbqihswa0
Kiss|Prince & The Revolution|1986|652kiYXKQ63yDnlTqcjdGTuw2rr0wf9qqre2r
La Isla Bonita|Madonna|1986|5vvTdLllOJ08YHjSJKFiba_A3v7m6gci9oegp
Voyage, voyage|Desireless|1986|65TeOjwl-b9ElZYv34tKAXow3xiiarwdw0sz
Walk Like an Egyptian|The Bangles|1986|5vuSq1QpFbRh_WZqB2LEki6g3ckjjekeqj44h
Bad|Michael Jackson|1987|5vZdN24Famu7OjTUC-DY-44g178cbsymwxzjs
Ella, elle l'a|France Gall|1987|65woTNfY1a1W8g0O7rSbpA6Qjchle8c3rycb
Faith|George Michael|1987|65paC5tSXA7qSv9eZT6yFEpQ2qk2vkm2wj23j
Heaven Is a Place on Earth|Belinda Carlisle|1987|5vx2BQJlArk4zkV_eR8KBTKw27qe9qw14n91x
I Should Be So Lucky|Kylie Minogue|1987|5vRrkmSgnYWWHgGmNcpG8njQ2eb4x8e3j98id
It's a Sin|Pet Shop Boys|1987|65XRonqNR4HrygpWJMkcjvnw3ha5n2dsv9aqe
Joe le taxi|Vanessa Paradis|1987|65Yda8gIUV95f_qjRfMmthrgoy77cecx1x8z
Luka|Suzanne Vega|1987|654IjdLT8qRSQ_gsp8Pq_WcQ2s14i0x4xwvqb
Man in the Mirror|Michael Jackson|1987|65n1XNkzrk1Wnp_gEM1U_tBg23wakc7rhqpzk
Never Gonna Give You Up|Rick Astley|1987|3837ELDionmf38XrNc00aeow2rk52qp7d5mjk
Smooth Criminal|Michael Jackson|1987|5vOH2EewoX19CB-j0eIDag4w8q3n42is3hlr
Together Forever|Rick Astley|1987|38WAkgANmGUb3gGbObi6AZPA3padgrcwgbmec
Don't Worry, Be Happy|Bobby McFerrin|1988|65iVeS41Y_2EBcCWWocsj3Ag12iuus8ownjre
Eternal Flame|The Bangles|1988|65WBTrfy_1abkccxjgGz3bzQomecy9ifmjcs
Fast Car|Tracy Chapman|1988|65b1JBoj6YPB882hHzTaaAqgu0qfdo3nssmj
Girl You Know It's True|Milli Vanilli|1988|65iZCF08P1O9nEsxgff0IAhg12n6fp3x50qvg
I'm Gonna Be (500 Miles)|The Proclaimers|1988|65-nGm1QDVVyOx4Q4xAXUVRwy2bqzj62ginu
Listen to Your Heart|Roxette|1988|5vTBE8Jhxx1T8H4GAEDmTIMw3bcgenog8nava
Orinoco Flow|Enya|1988|65Mn9uO_l_gtqTEgI4op6DJg3ckwwlov8wny1
The Look|Roxette|1988|5vkHAyMRyMd1Ta0Wwo6npV7A3lrbtbgcqjhxf
Another Day in Paradise|Phil Collins|1989|5v-zGEhk-i7gApnzKE34EO_g37t30god4akqx
If I Could Turn Back Time|Cher|1989|65HZ2lYc-CGv9bdMbth2k0ygxtvz4frwrihd
Like a Prayer|Madonna|1989|5vCyOCiVLiIQdVMRgYNiZ-0g1f3u2pif88e9w
Personal Jesus|Depeche Mode|1989|5vpdoeVA18BiKYzTmTj2m_ew25se5e1xmblkw
The Best|Tina Turner|1989|65jKqwgedkEIn6LNmKD8nVsgq8x2jcnz12fx
We Didn't Start the Fire|Billy Joel|1989|5vTWTlMTBq-3RG2P0TaYuHNw18ut9e4ax5jzm
Enjoy the Silence|Depeche Mode|1990|5vs1U70j4Ugeyg2Pqu2ct7YQ1shk1l6fbwhpp
Nothing Compares 2 U|Sinéad O'Connor|1990|65H-rQbm7fRBVhqfGizXvUqg1szzu7p5pgjc2
Vogue|Madonna|1990|5vy_QoVR94aY8F2aHbGlAB9A2d0tml6vvkfig
Black or White|Michael Jackson|1991|5vvrcwNUnEEmGPUtBGJmLi1Q3baepogi9gzlo
Joyride|Roxette|1991|654InvjZid6PTJ6z9Wp7CJlA2sri6d3w33w1u
All That She Wants|Ace of Base|1992|5vaQhhmMl73S1DmV27iQn3VQ1q8ezohnnp25l
What's Up?|4 Non Blondes|1992|5v1rG6yNtHbmhC-2xxNEt4WQkpw6w1idl9qd
La solitudine|Laura Pausini|1993|5v3q4PjrBHw_slpIA4GZCo1g2hoyxmvltc5sv
Mr. Jones|Counting Crows|1993|5viPleczNY_z_F6k6JVJJBPg2ssz3ceuiaiie
The Sign|Ace of Base|1993|5v21nFtJcfs3htlXL5hZQGGw2a3tvk2rodxad
7 Seconds|Neneh Cherry|1994|65qjHA-geiDrlWG0pLi4zZ8Q1vm0v9ktny2z0
Back for Good|Take That|1995|5voi10oHK76TLT8EViLO9c7Q3i2m1wuzfkyxv
Con te partirò|Andrea Bocelli|1995|65bD9pgLApX2jx7nzddzBqIgdho6tk0p6up7
Don't Speak|No Doubt|1995|65h1JSnAElwFNsLHPRZGrf9g15zd6iizdzivf
Earth Song|Michael Jackson|1995|652LGbJdTrO4nBWvIEIQ-40w4fncbfzaj66f
Ironic|Alanis Morissette|1995|65BZm7jC3CFPYhPx7mnHLk7Q3rp62ectecfwm
Pour que tu m'aimes encore|Céline Dion|1995|3h8KSxxAV6q4b5aAGDtXIUEwmes60vft00b9
They Don't Care About Us|Michael Jackson|1995|65e9g8Z9r1FYhat6GjIr-nig1ldz7lgdvl4x3
You Oughta Know|Alanis Morissette|1995|5vqKvp2nSdd_hBGpBL___gMQ2vx4vzl9590au|e
2 Become 1|Spice Girls|1996|5vq9Yll7rnmEDkhWCYtREnvg1glk8xb0k4t0s
Lovefool|The Cardigans|1996|652-eHh1fVTJFTwYkBib4maA8s2oeyclaqxb
Più bella cosa|Eros Ramazzotti|1996|5vBmorBO1WhBcBLOiE5NufvQ919450clk78h
Wannabe|Spice Girls|1996|5v28vGiIJ3s2WN6x2jww2geQ1nl42d26pjn8g
Angels|Robbie Williams|1997|65ZTsIALGs8xGZ3y7vhzSnSg1y7pba2y2x5vu
As Long As You Love Me|Backstreet Boys|1997|5vRARbKIsAus8zYhjmoZxyUw1pgbfl36mgjz9
Barbie Girl|Aqua|1997|5v-cGHShsh9LpA0jzM-6uBAwr2drfohyq3du
Doctor Jones|Aqua|1997|65WFgKGvFls92inVj6oFVTxwfei9svvks0qd
Everybody (Backstreet's Back)|Backstreet Boys|1997|5vwABI9PBcxmaDsHUT-ZWnmw1ufqdal4k9y17
Let Me Entertain You|Robbie Williams|1997|65E2Cnvun2R6uLlazhA89rnA2r9oj3gdl9i6b
Man! I Feel Like a Woman!|Shania Twain|1997|65mVrJEahUURaXxMSXOAwN4w3r7ce65yfprl7
MMMBop|Hanson|1997|5vjG3boOW6l35SWBUSofuxzQ1jv8yvfwxf4d2
My Heart Will Go On|Céline Dion|1997|65ca7u5NAN46Eg3JxNbSGjgw3hxmm51hl0nxb
Spice Up Your Life|Spice Girls|1997|5vrpVRFM_UI7s-iBopa-WMaw3vtj2w4u8jf6j
That Don't Impress Me Much|Shania Twain|1997|65jAd5kHOgA9UUluoLQB_Pmg36fwqjd5s86tz
Torn|Natalie Imbruglia|1997|650dmKqNDreg9wARGHVGqBxw11cekv2tkr2kt
Truly Madly Deeply|Savage Garden|1997|65nyHjiFfnSgrxhN9bYSfdEwwrg43q0d7tji
Tubthumping|Chumbawamba|1997|37ttKsAieEgfbXYwjgsr4d_g2o9mee1c1hst2
...Baby One More Time|Britney Spears|1998|5vSS0Seq6DoM2XthDTTUpW9Q59wpwhumtul7
Believe|Cher|1998|65nFLYPSQuq8Ro_Cc-648DWA29eeob2ha7cl9
Frozen|Madonna|1998|65hX1egFklGs-E9QYbHZa65g4l3wstys3vif
My Favourite Game|The Cardigans|1998|65DTEMBqUpEKFl2gA7gBpJlQ2lsdddswh5xsp
Genie in a Bottle|Christina Aguilera|1999|5v6WN8hDy-rZWlvraWLtVOCA2dupu0k9eabs1
I Want It That Way|Backstreet Boys|1999|5vEs34HPF0zUWaVpsjiN-eYwk2p4p1e5vilu
Let's Get Loud|Jennifer Lopez|1999|650ROfRPOrd4rCgIz1g8LsZQhgn03f0xd0n4
Bye Bye Bye|*NSYNC|2000|5v3x6mMauIg_noQu40g1_osw1kvlxtirbsi2u
I'm Like a Bird|Nelly Furtado|2000|65DJbOf8pzSka6Jm8pEzTYIA3ncz94peuo6s6
I'm Outta Love|Anastacia|2000|65mq2ZnIeguUn5kiaDjbjABwkycezp5rzw94
Life Is a Rollercoaster|Ronan Keating|2000|65kS6Mh_46A5X6n6FgZsyazg32pth07zgr55q
Moi... Lolita|Alizée|2000|65NHO32pmG1fCyr7k2-tLSkw8i4ph878qmi8
Music|Madonna|2000|65nYfaO6d2e_plM_7ILdIJZgge7nowzuxaoz
Oops!... I Did It Again|Britney Spears|2000|652Pp3C6NCwOma8ogHyOI2uA3gtgftcbofplu
Rock DJ|Robbie Williams|2000|65tsx31KZ-OruCcowARXmOwg14ghrtbh5sylu
What It Is|Mark Knopfler|2000|5vEexIkpv_fftfUXTE0YHNgQ3qwxsfa9vtry2
Yellow|Coldplay|2000|65ZvMadqbty0zzUyMxCnrpqA28hgslph1q96h
Can't Get You Out of My Head|Kylie Minogue|2001|5v6-bcoDNGVjzACUgZ_IKi9Q2lbckgq4p8ire
Get the Party Started|P!nk|2001|5vAkReiGQXPZJdIqEZXjmVnQ11anaaxqv30ip
Just Like a Pill|P!nk|2001|65qpdTlG2fqzu930pAZkp6Hw1lsaqf8rose6j|e
Murder On the Dancefloor|Sophie Ellis-Bextor|2001|5vLVfs3NC08WbGhQO0eoKZ3A38hp2r51gp06x
Beautiful|Christina Aguilera|2002|5vH6LPyl62w2EC_WZSgNVyEg312hjq08cdon3
Clocks|Coldplay|2002|650psXP1RqYGs3j488Mz6B8Qu0y1jkl2dvuf
Complicated|Avril Lavigne|2002|651YJVzUvRwzkVhFkenRMF7g32ilcts5rl9ma
Cry Me a River|Justin Timberlake|2002|65-S8TLYM2t6_L1qpip40PvA2qvlfupxcnpwr
Dirrty|Christina Aguilera ft. Redman|2002|5vFzqDIC7wCxv0-SQpavFHWQ2na03efigza2h
Don't Know Why|Norah Jones|2002|654gGywJA935-1C_79Ica70g1ydtfukcypv9c
Feel|Robbie Williams|2002|5v2PJr6PEsx2X0ZELb7HHWlQ1n3nyogzzku15
Hey Sexy Lady|Shaggy ft. Brian & Tony Gold|2002|65ngfqUDCn1TGC_PyEdvOURw36x37g27gm1ae
Rock Your Body|Justin Timberlake|2002|5v-I2XnfbtRi4niI3Sr1ZliA13kojtwaub1rr
Sk8er Boi|Avril Lavigne|2002|655V3PoHUSYofonXQf5xCAxw1n5b1t02zkny9
The Scientist|Coldplay|2002|65rqYnFeaulWK6gR-Wmi7i-g1wsfuysth6tzz
The Tide Is High (Get the Feeling)|Atomic Kitten|2002|5vB3g_XJTCFRmmVPAi1VOyvwmnvd7ce1und2
This Love|Maroon 5|2002|65DOMqHA375S25EQubtob-_Q1370y5ytgq236
Dragostea Din Tei|O-Zone|2003|5vJ4EOeZVMJHwQz3t_o9nfHw30qw8knpqdqc6
Toxic|Britney Spears|2003|65rsR_VoQtSbRVi3p1I_1nKA1eun1ywwzv6wn
White Flag|Dido|2003|652cXxp2Ci1UqqFnbEEu7p6Abpwqcq443ygh
Left Outside Alone|Anastacia|2004|5vRr-ea7p5EZrcvOJ3TqedCQ2kmgzj3399969
Unwritten|Natasha Bedingfield|2004|65wZ_RoIHC40ILBXCaB7HDIA1gy25rtgjf1iw
You're Beautiful|James Blunt|2004|65d_n88sFYVOnpaje9GPt85w3r8abek5pp6p4|e
Bad Day|Daniel Powter|2005|655K6RKgaFp8axDLcpCn-xbw3hba5ytcciani
Don't Cha|The Pussycat Dolls ft. Busta Rhymes|2005|65qh2YlbOQ2YWCbSubW6yKaQ22x1bmdrxp4fx|e
Fix You|Coldplay|2005|655ULjQKRcaV7guGFV4iLrwA35mk9pm0xx7fl
Hung Up|Madonna|2005|65ZUXDGfV4bgqrHffqMInylw3cd37qnmu77bg
My Humps|The Black Eyed Peas|2005|5v6OEhhQdcr8nHKl3YkieIzQ2g29wly2ya77v
Nine Million Bicycles|Katie Melua|2005|5v-TAO8OJn6PrZOiuyWigHJg2hvmftbqxj5nh
Pump It|The Black Eyed Peas|2005|5vRilzCY-TuQqQ5At8ovfyBAdm3b5cg3a0gg|e
Push the Button|Sugababes|2005|65a_GiKv06dqCgVeOay6qJDg29cf2qafnjy4
Maneater|Nelly Furtado|2006|65KKESUyFvvQNKmrZNkuxftwy09qnmmv5nk6
Promiscuous|Nelly Furtado ft. Timbaland|2006|657KkMqur77NLoH0dO9luCew3rqnijn2fm34r
Say It Right|Nelly Furtado|2006|65CjC3r2Yk6ICeJawXVPPRgw2gt8oytt2jl1n
SexyBack|Justin Timberlake ft. Timbaland|2006|5v5QedVbGw2vF9Zjc6rZ3xsw39ur51roa2xs2|e
Apologize|Timbaland ft. OneRepublic|2007|5vpSrwU-d5KEFv93rmVMfEyAdqaihsshemmn
Bleeding Love|Leona Lewis|2007|5vfwQ6VF_dx3aEnlKQ_0SiDA3qy3mj71in507
Gimme More|Britney Spears|2007|65MQlsJiWjcp1EVNn21n8vSg10yw0r1w6oydq|e
Girlfriend|Avril Lavigne|2007|65MLOeJzpTHzFVYp-JyEIToQ89nv0gsezet4|e
Grace Kelly|Mika|2007|65qn2UUdYfvvfDdSBGbiHAFgh7ysyvdhgrxa
Relax, Take It Easy|Mika|2007|65FAXryHEz4haDzQgl3JC7WQaoplrzk98tg4
The Way I Are|Timbaland ft. Keri Hilson & D.O.E.|2007|65ZfPSGE3PpoongZRerx-n7Aij5nxlz65s5w
This Is the Life|Amy Macdonald|2007|5v5FYKBOx-oF8H5wmiuJgJUA3eauy1hib7q43
Valerie|Mark Ronson featuring Amy Winehouse|2007|650yDazYC2TKzevCf-ONDkWQ3d2jjnnm1b3di
Ayo Technology|Milow|2008|65OVDV2rmrjwgswZaMOU7tig1lfhk14n1zqdl
Hot N Cold|Katy Perry|2008|5v7ck9AMY6a-ycdrSRHSsrZw2gtxel0ebya50
I Kissed a Girl|Katy Perry|2008|65L5uAYaE6F1f7QwpRW2l-cgl17fkuhh90st
I'm Yours|Jason Mraz|2008|65Y30hyy5LqEW9hfsyfgRGSg315r80oxffmoz
Just Dance|Lady Gaga ft. Colby O'Donis|2008|5vOXZTxMJpvJtYRBd-0EA37g16uhl9st3jp52
Love Story|Taylor Swift|2008|5vyV6awPK4O3n7cPnPM5dR_g1assl12gfl2wm
Paparazzi|Lady Gaga|2008|65ibjq7acHPiL3haNZmFmFDw3l4v55ay5z9mu|e
Poker Face|Lady Gaga|2008|65Vr7czqkOi7bTS9qANP2Eawyjk1iz5kwy5f|e
So What|P!nk|2008|65YlLg1aFR3a81dzXNOyFCrgwkx6s57ptqba|e
Viva La Vida|Coldplay|2008|65ozCO7di34LPwnV4bD01mCg1spr40h5a6fni
Womanizer|Britney Spears|2008|5vluW0KSIjk8zQsTTHd-IXcgstyfqtar5sex
You Belong With Me|Taylor Swift|2008|5vpfHF-tghuy_HuwgapDcf4Axvbge6b6wli1
A Night Like This|Caro Emerald|2009|65LGMaV4rbKwIiU0MTm3kQRg3sf1shprbzbtd
Alejandro|Lady Gaga|2009|65UllUtDnSQOpwEiMqpy9CKg3m1zk1aywljut
Back It Up|Caro Emerald|2009|5v5aiql64lAA-j_tn6s16tVw2q6aetpko4m0h
Bad Romance|Lady Gaga|2009|5vOQOVbGtAtwmmW9mfkoR4rAqz2w5q5qymdw
Boom Boom Pow|The Black Eyed Peas|2009|655aQWELql5bpyrQoSS1sK9Ad971tru0ou5q|e
Fairytale|Alexander Rybak|2009|65yxU-cQG7rIwo_Q1WFogJdg1b5r5j7ehw8x3
Fireflies|Owl City|2009|5vQkIseSTc-WPGvFbs6Wvcrw14c06htgi8neq
Hey, Soul Sister|Train|2009|384EEbqeIsBjM60a3pzt0DPQ1ob6vytpdc47m
I Gotta Feeling|The Black Eyed Peas|2009|65iF5q2_MH2Emj4EcoAIi1pA2nn0zwvtt5yo0
Meet Me Halfway|The Black Eyed Peas|2009|65ZhZ3kLqgUCP7Xemts2Wq8Q30t05dpuly4dd
Party In the U.S.A.|Miley Cyrus|2009|65tZI8c6Ru6PXsoN0J8jJG3g1hyfncjw4p80s
TiK ToK|Kesha|2009|65ysRdGDkgFqszuVuFzF45Sw3tpjxca0o2ysm
Baby|Justin Bieber ft. Ludacris|2010|65v_17MjowGP8RB1mvRPNdyA1tkpfprxwjvm0
California Gurls|Katy Perry ft. Snoop Dogg|2010|5vDn05yjQ50V7UQ_VW3JyKhwj0vist120blf
Firework|Katy Perry|2010|5vAR2B21BMnjec-TECgbkwGg1omfmfzemzfdm
Je veux|Zaz|2010|65hxCDuT-aXNA4rqP8GmvflQ204q9mhewexsu
Rolling in the Deep|Adele|2010|65hKvlScnWPeLN0JDpJWpjfg1ogmlauhwuq92
Satellite|Lena|2010|5vfiE6_eZNi7R2y1z358Jq5gb71hr1wh7c80
Teenage Dream|Katy Perry|2010|65gd6EqVRZ_gIzAKG30YeMfwh601hlpzv2nd
Born This Way|Lady Gaga|2011|5vUslFRbRDeS2a07k1Jfg2qQ1znw16ollzpmj
Call Me Maybe|Carly Rae Jepsen|2011|65AK3VFXIOlFhBOOVv7ojM5g1musu9pacjxaj
Domino|Jessie J|2011|5vw6wC_EtfpTu3wpjWYaTI8wfiqon728tvim
I Follow Rivers|Lykke Li|2011|65oaSLKK1bPY-U2jKkXtjG1Qa7ivyoj4jhko
Judas|Lady Gaga|2011|65ec3hxAU8BCm302hadRy4kAdxovb9uxnjsh
Moves Like Jagger|Maroon 5 ft. Christina Aguilera|2011|5vGMQvhyfutq7HqPOIQ0lTKQ3tfuofsailhsq
On the Floor|Jennifer Lopez ft. Pitbull|2011|5vt8KfKk2JHbqEhBT_ce-KgQ2531dslf6xkjj
Paradise|Coldplay|2011|5vqj5ik9qau6IV2grPkCgqXw22o2lr23nrgy0
Price Tag|Jessie J ft. B.o.B|2011|65NHdWplM9wrtSubgduBTD3Q2g1dr6bb6oq5q
Set Fire to the Rain|Adele|2011|5vtUxISjn_po9Gc1CAtaFE2Qnmh1eab5r180
Somebody That I Used to Know|Gotye ft. Kimbra|2011|65_NqXUFl1nlbNA0HeJpyhmg3h21w6qxaci38
Someone Like You|Adele|2011|5vzHyCtg8Mo2KVL2OJ28YDug375hb31su7cte
The A Team|Ed Sheeran|2011|658qRhrOdqZH7f3qGluUAOsw1r064ef17pfl4
Video Games|Lana Del Rey|2011|37JrQpMQ1lDjd6S1MliWYCag19y979qcsogx8
We Are Young|fun. ft. Janelle Monáe|2011|651uk-mlTG8EHs9ax0nDOw8g1h23krrz2fqbf
What Makes You Beautiful|One Direction|2011|5vCKypxbU5kZ9e-4gQu-BKYA21nhc4h6m8ypp
Another Love|Tom Odell|2012|657809sQRj8nJSMfXgjDXZXg3cb4p9nudmng4|e
Demons|Imagine Dragons|2012|5vb-fRVOCFNwdjRk2UY74S3ga2885kqz3z4
Euphoria|Loreen|2012|5v__MgNIf38voWeXqQeqshaA25zet1iq8dofh
I Knew You Were Trouble.|Taylor Swift|2012|5vo3fnCUOf8vrk_dSwPl2PjQ1lpqenfbg27y1
I Love It|Icona Pop ft. Charli XCX|2012|65sKu5eTvAMZflL5s5etx_Xg2ho2s4jg51tcc|e
Just Give Me a Reason|P!nk ft. Nate Ruess|2012|5vFMvTS-ic2RQ9RZihg4Tf5gs4s7arux8rxw
Let Her Go|Passenger|2012|656cc8w9ixrrhVLets_mJhgA3s8b2t9tssarl
Radioactive|Imagine Dragons|2012|5vpTZFhPz4kR3bGJijIrg85Aspph2u2f77ww
Skyfall|Adele|2012|5vbEgO3In1qc-zCWPFI37-kgnvjcbdnqtxn3
Summertime Sadness|Lana Del Rey|2012|65uO_FxXh3Lxd1vbLbmEvFnQ1yc0658jvh5m7
Try|P!nk|2012|5vJ4MtX2ckAQMYLt-NALnNaw2zv7ot568tsk2
Burn|Ellie Goulding|2013|5vhVQ1P1g5RkskO2dt2a6b6g3eipl6e9xnfzo
Counting Stars|OneRepublic|2013|65iuYmzO3oR9LYa85_1WLk0Q37vdd93yedhal
Dark Horse|Katy Perry ft. Juicy J|2013|65QOMbbM2HZfIeOx47PjCc7g2wz6c2slvg6d3
Dernière danse|Indila|2013|5vqeiiAICgQdJaVevN-1WYDQ34kpynxpzo10z
Love Me Again|John Newman|2013|65Ui2fxJo1PTK1I9brGRTS5g1t2854so7x6f6
Mirrors|Justin Timberlake|2013|65B0fM7CD-Bhc2OUOBxJEORA3e073ozrywxvh
Pompeii|Bastille|2013|5vSys1Q_uK9sy1w0xm8Dnc0A1ivgrb6ctqw7x
Roar|Katy Perry|2013|659zQcMxcAUy5-qJbeEf3tdQ1cif3bdbizrci
Royals|Lorde|2013|5v57aY5M4_YT_4SoZiWu7h5A2tzn4jqfgi90f
Story of My Life|One Direction|2013|65OFWaEut8meh3Mt9ybx8TDw1hmuysmsid1q7
Take Me to Church|Hozier|2013|5vGpCatpg5_7ve-pLWVAzANQ2tia71et7r2z6
Wrecking Ball|Miley Cyrus|2013|65-OiiPLhdF92WJbOewmsXHwe6jdb421b98v
Young and Beautiful|Lana Del Rey|2013|651wuK34onqvp2pPWSAL6asA19nikyfe910wn
A Sky Full of Stars|Coldplay|2014|658STQWF1Dc8p55Db160Kxcg2lw5gqc9blsvu
All About That Bass|Meghan Trainor|2014|5v2ibg_b2zbrqpD045oBpsiAhxiucfly4rh0|e
Blank Space|Taylor Swift|2014|65fwP_LmbhBnUE4-OL9hzuuAkc8x47rapuy1
Boom Clap|Charli xcx|2014|65xMmm2eLUdLtE-CtZug2GJQ1noajqi3x2n8v
Break Free|Ariana Grande ft. Zedd|2014|65_dAdS1WGJOmXuz-5JySykgvxli4zuu0a9u
Chandelier|Sia|2014|657Qp0mSNfq9_ohFrWr5BlhQ1pfdf1l5iqhvt
Photograph|Ed Sheeran|2014|5vAw33PSmdLdZJJmRwHLi_ug14p7fwm136sa
Problem|Ariana Grande ft. Iggy Azalea|2014|5vlHHMxZFofkle4elSfExobQ3rtr0agfz0xf
Shake It Off|Taylor Swift|2014|65gppVGkYc8diBjd3tsJB5HQo37c5taf7a9j
Sugar|Maroon 5|2014|65OIscHnQ7CcNUxUTskzR2IQ3ohdfon5sarvp|e
Thinking Out Loud|Ed Sheeran|2014|659mKYokdI6lezqrSAvlunsw13swdq6qnd32m
Uptown Funk|Mark Ronson ft. Bruno Mars|2014|65kZkf5ap3h-TtvG1oyV5fGA296jwzypezx5u
Drag Me Down|One Direction|2015|653QJDwtRfHVannMNCZ0G-GQ2uys2ubqiydrd
Hello|Adele|2015|5vDqKhf0m3jSxmRbJ_Mg3iDg33zh1bjhai6ii
Love Me Like You Do|Ellie Goulding|2015|654iE2hbaYtn025DPpSol3zA2ynkfme0c202l
Love Yourself|Justin Bieber|2015|5vAb4LJu8rz9lRC0vgalBd-g2tsrvgt5eeica
Lush Life|Zara Larsson|2015|5vpSfXH_bg9imDQxCIpnPpuA2lshz6okbnib3
Sorry|Justin Bieber|2015|65V2ZyEdvA6wPBjCSLMu77xgcki191tfujg8
Stitches|Shawn Mendes|2015|5v6Hx939hEZIUIW5XxX57kIw2pw41bbl6drql
What Do You Mean?|Justin Bieber|2015|65Bs8hUgcKD_aeG0c1YYhBHgyu2tpjvfyjrf
CAN'T STOP THE FEELING!|Justin Timberlake|2016|5vhkEtIC9NOfwiGz9kPXyZxg23af0urfzr7lr
Cheap Thrills|Sia ft. Sean Paul|2016|5vhvP4mh1kYXiCbg-Y6BPiFg3a4eehttltbzw
Side To Side|Ariana Grande ft. Nicki Minaj|2016|5vfSdVlB7RO766JNQ33IRv0Q192djn15p8afo|e
Treat You Better|Shawn Mendes|2016|65OLIp-U8u8iB1DkQJaqfUAw2ghx8zd2he0dl
Unstoppable|Sia|2016|5vu91qkrMiHDWNx4632E9yuA312chd6vezr76
We Don't Talk Anymore|Charlie Puth ft. Selena Gomez|2016|65f-C9tFOzmOEF5KI3L5Q1nw355klpte6q2k8
Attention|Charlie Puth|2017|65C3bhZDW4f7unc5gy8xVVMg2jbso1wrqp03y
Beggin'|Måneskin|2017|65dl_bGGQhvzeBPf0A8U-_1A13gfv8rcd9kqx
Believer|Imagine Dragons|2017|65wD82erZr_QqlTDD4JQxEEA2p0b46nv7ybk8
Castle On the Hill|Ed Sheeran|2017|65PDOtozvNd23eE9zTQRgPNA37qadgn1zwyow
IDGAF|Dua Lipa|2017|5vRhewf0mID4CC3TW9g16IGA15iqvhg1x63lc|e
Look What You Made Me Do|Taylor Swift|2017|5vOyZkWixJ8Mf6bb5q2DsK6Qvv67ijr34kgp
New Rules|Dua Lipa|2017|5valphK8eC63ZEYQdszXer3wk29osy3ovmv2
Perfect|Ed Sheeran|2017|65nr9BSUTlCdCF9M1UeEwm8wl3njq1p59dc4
Shape of You|Ed Sheeran|2017|5vzL7RXf7J5H-xEJR7Bo4eggn0q52dj3rwxa
Sign of the Times|Harry Styles|2017|5vvVg3wjs7XzLCkvwK849upg279sqykmbf9j1
Something Just Like This|The Chainsmokers & Coldplay|2017|5vZH-WAaqUNZlscwFDUQuLkg2uuxrw90sfj3i
Thunder|Imagine Dragons|2017|65eH2LiXtX07wfnWN4-tG09Q12zhcocua6pvq
Babydoll|Dominic Fike|2018|5vHruIZrofGouOgpC8m6DB7Q2a9mxc8ie6ccw
Girls Like You|Maroon 5 ft. Cardi B|2018|5vY3stnZBUIK86ZmCL--MwTA2n9ii9l4xz7c4|e
lovely|Billie Eilish & Khalid|2018|65HtiNkfsGs_JTka_XMswv-Q3w4w8jzgb46s0
no tears left to cry|Ariana Grande|2018|659QjHGBlYRt4Qkl_52rhr3wimgui3beobw5
Shallow|Lady Gaga & Bradley Cooper|2018|5vDMztWW5v8KAMmtIL_UdQUg79x7ic5v2oz
Someone You Loved|Lewis Capaldi|2018|65lX88ZdF54m5lF-vysQ6uuA1t3gyvhuakhel
thank u, next|Ariana Grande|2018|5vaMsFiMw-pfzpABUDYs15qw3tqfhwtioqqwr|e
Toy|Netta|2018|5vcmKP6mPzf5UpXjvoUi3Zkg2j3rcwu16vkmc
7 rings|Ariana Grande|2019|65O-fmz73bvZy_TmCpTZcrgg156dbit2ykhc0|e
Adore You|Harry Styles|2019|65_hZz1OvXkbj3cLXn2uGAjA6w4urdecy51w
Arcade|Duncan Laurence|2019|5vFbPMqmd_KLU1EAQGHtGBgg2hc087yhzth95
bad guy|Billie Eilish|2019|5vw4cffjJg1hUcZl_cosOkjw29geiq3y5em0l
Before You Go|Lewis Capaldi|2019|5vbsu8CcsjYRz3VtBMATLQEg2autr9bjs780i
Cruel Summer|Taylor Swift|2019|65RK-BaJYJG4VQSK2gjc6s8wa6ywtvjn595o
Dance Monkey|Tones And I|2019|65ixZyFycqtN4YUXPxFDMJRgd2emytzlkwom
Don't Start Now|Dua Lipa|2019|5v48rpOOcAgmlNEna67OkQEw38kb3jkqd0n36
everything i wanted|Billie Eilish|2019|5vaFzrb3JYeyekm0JOrXmfXQx3qhcllzooqn
Lose You To Love Me|Selena Gomez|2019|65mbT2pyzwvOOldhgl5gM0nw3b3uyghevko3t
Memories|Maroon 5|2019|5vOmxPd1ChOTYXlM1jbvDk5Qsz0rge8rby37
Roller Coaster|Danny Vera|2019|65DnECsH6PvvLwNh4SVDkF4w31r002xls337f
Señorita|Shawn Mendes & Camila Cabello|2019|5vzwbW_fegKJiDY2dojfbBTw1qk685r2kiglo
Watermelon Sugar|Harry Styles|2019|5vjSvP9tKEfE7W451w0Bkjag2sgg54bdaq54i
cardigan|Taylor Swift|2020|5vBa0r1vUKKJGPNmCbTVcJaw30u7wqjqs8o1o
Heat Waves|Glass Animals|2020|65o0y5EUD8XwzoYhS9Fxp3qg2x8teljecron
Levitating|Dua Lipa ft. DaBaby|2020|5vTiEnF8cKdG_1tkV_UE8Ddw2abm9zfwasids
Midnight Sky|Miley Cyrus|2020|65b7Xih7aNVcS3BMRZMlLDhg7etupktqtxw7
Physical|Dua Lipa|2020|5vh0V4wdaD0eYA5AiEgnn6Og3p3qyoz2t2hqz
Pink Pony Club|Chappell Roan|2020|5vdgsmr1xU--3ofNuYXuzl6Q2bs59mx8o4gyk
abcdefu|GAYLE|2021|657npkgvvlHgAUh8dmR6u9YA2malw37hzvadi|e
Bad Habits|Ed Sheeran|2021|658ghdfKTQRRtNHczDBXq24g2hflag86e6yce
Cold Heart|Elton John & Dua Lipa|2021|5vzXeaDhdjJOyjFu9jvgDxSQ3a1afoxje3rg9
deja vu|Olivia Rodrigo|2021|5vU6zIuyZuhlpYBIWAVP9L-w2yc8pwgk9axvh|e
drivers license|Olivia Rodrigo|2021|5vQ4nMEvhM4UHNlfY-6M-kcQ3iyjkiz9kmgz1|e
Easy On Me|Adele|2021|65TAgwXgVWMKHRui-Ra1bWLA275xqz8w9f2po
Enemy|Imagine Dragons, Arcane & League of Legends Music|2021|65iB7EyVxVJ5bAbJkDTk7iHw1h479oq3ytn99
good 4 u|Olivia Rodrigo|2021|5vgblNWHLiXh6ZIMNjWamqAQcxy4k0nmmel4|e
I WANNA BE YOUR SLAVE|Måneskin|2021|5v54JPIdXQrmMLB1GVY_3q3A2wlabo97v8hbo|e
My Universe|Coldplay X BTS|2021|34BcDzFnQE9E4_UryZRSEJAw2up6uj2xkg8et
Peaches|Justin Bieber ft. Daniel Caesar & GIVĒON|2021|5v6D2YIlsZJb0LaBcUS3zppQ20s0sufncgsm0|e
Seventeen Going Under|Sam Fender|2021|65p2a33GwDO2uQFotRCz2OAwzxtt75266h7f|e
Shivers|Ed Sheeran|2021|5vqJ-l6Yo7d7vggYZgZ9PyEw2xizm8vvr9u7n
STAY|The Kid LAROI & Justin Bieber|2021|5v5ZqCo0EZk60Cby0hGeeNkg6g1knap11hzx|e
ZITTI E BUONI|Måneskin|2021|65g1p4JzrU0S0pISBLrm9cng1b8gmzlwvgh5a|e
Anti-Hero|Taylor Swift|2022|65j_kPwnPHTjI1gjvZlPsqyAekipk22zypkn
As It Was|Harry Styles|2022|65ZxAWBjhpykRsA-E9YyLLUQ8mjlfss7gbay
End of Beginning|Djo|2022|5vOIEQB61xfKC7jP0moCkK3Q13aps7gzipfu0
I Ain't Worried|OneRepublic|2022|5vHqE9oYrG5gPsbz9tW4n48w1s5ynh6ujrstt
Lift Me Up|Rihanna|2022|65lSC4ssDJX7DVxNo0UsKNgA183pxod6d3sxi
Nonsense|Sabrina Carpenter|2022|65yXrphPmS_bAzK-uDkvt3bg2orrex8q7enew
SNAP|Rosa Linn|2022|65lPpQd4Q0XaDyf5uM8lBDIQ1h3xsrkiswr56
Dance The Night|Dua Lipa|2023|5vnZ9Wb6v2XxC82wnhTcrOQg262vn6qpfp6n8
Flowers|Miley Cyrus|2023|65aJ73_hT-qEbIf307LWNEsQvnraswhcvbxr
greedy|Tate McRae|2023|5vCuzty4VopWbYk5iz6sQeUw15rbfyjdjranw|e
HOT TO GO!|Chappell Roan|2023|65ETsjboK2ZI7WklGN2ueCqQ14lowxil19n2
Houdini|Dua Lipa|2023|65LNq1xgSoUjHGlwAQHodkeQ16g2gdexw7oot
Now and Then|The Beatles|2023|65l2xqCfPcVBOuEU69csg3-A1vc9524j3pxzm
Padam Padam|Kylie Minogue|2023|65bBM0n9LDhl5Nzp1dJAiwUQ3esyw1ks7xib5
Stumblin' In|Cyril|2023|65yZde-c7V9yWB51Iqizrp8g24rirgvfxvsh4
Tattoo|Loreen|2023|5vWt1s2qhnbtdE918fuE4icw1lt4elwp3hs2u
vampire|Olivia Rodrigo|2023|65ArPxtEmyMWhNd-7pmkuV4Q27x5lttghta9t|e
What Was I Made For?|Billie Eilish|2023|65Fml3AcjEbZxEkXQj4_3m6A2rtuzm63rqe7a
360|Charli xcx|2024|65znZLyfWQ_sLGGgYrcfyYJg2vhol2s6jlxas|e
Apple|Charli xcx|2024|65Sb_M05d2wuNZp6kHolvbuAf3mcblf8p54o
back to friends|sombr|2024|5v12N97M8tFFUzmPGmNANZ0Aobmc95i4xom
Bad Dreams|Teddy Swims|2024|65Oi_1yU2KcAXK-IeD8tEPmg3d48z868n10e9
Bad Idea|Ravyn Lenae|2024|65OHoAXxkT_Kp6lQMcTHvM3w2no3jimfna1m4
Beautiful Things|Benson Boone|2024|5vTdUAb-4Cw_GU2w7UuN1o8Q309oqdlqkez0n
BIRDS OF A FEATHER|Billie Eilish|2024|5vNDHTToR_XWbfgwvOaI2Zfg3tke91rbrz1qa
Die With A Smile|Lady Gaga & Bruno Mars|2024|5vB2qZ7blGQxtvH1T6GHylvQ1pk881m0hm4e3
Diet Pepsi|Addison Rae|2024|5vF_EuxT2XUXyFLQ6qp3T0swquu84cb4fvkt
Espresso|Sabrina Carpenter|2024|654Bq9voAdJfFP4-OYSr1W6Qn8hllnzpjzna|e
Fortnight|Taylor Swift ft. Post Malone|2024|65atjR8KdH1kYg0YyN-wvOOg1g1q2hdu3zq8
Good Luck, Babe!|Chappell Roan|2024|65w21PI7h_BG16DuPgXRgLKg3my8jy92pq0cf
i like the way you kiss me|Artemas|2024|65zEnBZQex_Z4Qkgf7HTvUhA2hax1cxs1jhka
Ma Meilleure Ennemie|Stromae, Pomme & Coldplay|2024|5vNiyrYkZZBsseB9Ww42p0rw1451oxoqb0emt
Messy|Lola Young|2024|5vglgoAs3vmTtSScGWIMk6pQ3kdeckzby9uy5|e
Please Please Please|Sabrina Carpenter|2024|5vxw8Jae6qtufP3Ei5GzErMQ28fyjt2r56ts2|e
Sailor Song|Gigi Perez|2024|5vbf4YTnYS8XEDVgt6hBEumg225muojc950cb
Stargazing|Myles Smith|2024|5v_J84aFLxuzv2kh3KbXjA3wb3xggdwlgq17
Taste|Sabrina Carpenter|2024|5vJlemIMWW4OTvougU81ctHA15lmd48q64xp9
That's So True|Gracie Abrams|2024|5vhRwNBzoHK7bFqVpW6lKVbA30t7nwx6jbv71|e
The Code|Nemo|2024|654fy73_L2r4CkdmWge0imUws8ote1tlwhfl
Too Sweet|Hozier|2024|651B8TJaLsBEgOoEfeZJ9TiA1udt76tk3wzki
we can't be friends (wait for your love)|Ariana Grande|2024|65ysOUGKhz19L7IYgg6YYllA3gxhz6uqic0ty
WILDFLOWER|Billie Eilish|2024|653sPohHI3liJxihLF9Ixcogntb3sww5orfi
12 to 12|sombr|2025|5vJZL4d7Y7C-UPoQ3Z7upl3Qtqvnbmcf8vo3
Abracadabra|Lady Gaga|2025|65f_D1CB56_vwMeFvWWShlJQ3fe7a2u4n9ygj
Azizam|Ed Sheeran|2025|65msWv0fksZMskjiXUnb5sLQ25ei277q4f1eq
Camera|Ed Sheeran|2025|5vHKzAaNGLWYVvhQAVEuu4Ng2jl9ux4m7rfha
DAISIES|Justin Bieber|2025|5vOpkZLWhGQyY26IWH2PTDlg1aivzvnsxml4w
Die On This Hill|SIENNA SPIRO|2025|65I1LPS7prCT1Ok4fgyT-oXw1s5q88w4hgq5g
Dracula|Tame Impala|2025|5vX3ubNYBalFBStVpNDXd9iQ1qu5dxwltlj4|e
Fast|Demi Lovato|2025|654ZxIZ0O0T0SxLBgxkzUObg3o45ct5sek1zy
Jealous Type|Doja Cat|2025|65ffmy32UQT5qB-T2nJV1QNQvxthllilusjh|e
Manchild|Sabrina Carpenter|2025|5v9YFeZiWcXvaO2SsbMObL5w2u58pih3wjngd|e
Midnight Sun|Zara Larsson|2025|65WbtgqhoL_0wzQ9fLnn03Wg3jbzyzix6shi7
Opalite|Taylor Swift|2025|65OnKicrLKbEQyFp6xHur3dAdbx7dhd1iu9p
Ordinary|Alex Warren|2025|5v9C-C5eFk3RRPmidn0CFbrgj3args81ekja
Rein Me In|Sam Fender|2025|65UdQco5M1xjQjQ8HgT7Mlvw3cw1bcvxcz8qy|e
Revolving door|Tate McRae|2025|65K7aGPx9j2iAL-MtgaNWlsw2gnzrf9aj1me1|e
Sapphire|Ed Sheeran|2025|65FbJsYwNGlBUVsPFKssy9Ew3cyvps7iuyxm5
Sports car|Tate McRae|2025|5vO4YIhllvZqhmgef_h2AJWQ10qvgu0bm3n46
Survive|Lewis Capaldi|2025|65gDg9UuoaNJpNGCIIsM1K5g3jqb7qhniuuj1
Suzanne|Mark Ronson & RAYE|2025|5vDajyZJOiCPZkDG9kUTjaBQ3ddkb8e8w2dci
The Dead Dance|Lady Gaga|2025|5vy0trL2ZIJ5lYPz98B6kPHg3ls22cbabsxly
The Fate of Ophelia|Taylor Swift|2025|5vWMop7EhUt3VDjKACCsUhrA1y6pu65dza2hs
TIT FOR TAT|Tate McRae|2025|5vcYpMWV-TAysaxjdealwrng1hq9kedy61i6j|e
undressed|sombr|2025|5vSMTdK4M1vjyB8_E7hODPCgyr97ldj635o2
American Girls|Harry Styles|2026|5vJUHKZzMrhJEhEKjR9mRWQAseg2cgvcmojh
Aperture|Harry Styles|2026|65RvkOmw0auYbD-Q5pDnnHmw1tkcjtwl3hg07
Boston|STELLA LEFTY|2026|65RA_FXM12diDm-LJh3yVawA3gt0r8tk5bcuf
Bring Your Love|Madonna & Sabrina Carpenter|2026|5vkSzERViL0iR98NHdZB3PpA110rt7k8ognjb
Coming Up Roses|Harry Styles|2026|65RPGKcx57kMGPDVXp8ldGPg2q8z0kyf7sw55
drop dead|Olivia Rodrigo|2026|5viVet9hhiTk68tYENbPecxA1mwf0qkm1pl47
FEVER DREAM|Alex Warren|2026|651WoTiJtqlKRMNDu3DsCrcgam20n53cf381
Go Easy|Dua Lipa|2026|65suZlDfabRRawAZcSYPWIoQ13bcj02991qk0
Great Expectation|SIENNA SPIRO|2026|65sd0a_OGpLzlmc7zd2Zu3Fg2v89sxphu8jd3
hate that i made you love me|Ariana Grande|2026|5vAkHzBy7C-Bc5U3jfX4D2PQ3zryp3dee3co
Homewrecker|sombr|2026|65LhtqxZJIpiIVWEyh6xKa_Q3rw7bskfs143a
Housewife|Tate McRae|2026|65BSfU8_avHvhqMiVHe3sAug3ut9hax9qru1h
I Knew It, I Knew You|Taylor Swift|2026|65c3ZC5sR4vtfxH-_ulgckUA138ebm2htsp6i
My Body Isn't Ready|sombr|2026|65jfwCQOiNqtNiUL4aBkemJg1p8nyd45u261c
PASSENGER|Alex Warren|2026|5vQWuq9kVDBmrIWvaWLj9fQA2yb9wvjf6r0n4
Patient Zero|Taylor Swift|2026|652-dQ9iyj1lMGzNYQNDyMzwhdjo5qyvwrhq
Save Me Tonight|Jennifer Lopez & David Guetta|2026|5vVgay02sMo8FYzJ8UMf6dXg16pi0bsi5m5nd
Self Aware|Temper City|2026|65SIlN7za2AIWRhLKKIAz0eg1af371m6fikqb
stupid song|Olivia Rodrigo|2026|65q9Z4ob9OfunQsrqK_uEJFAox601nel9nq1
the cure|Olivia Rodrigo|2026|65pbwec1XXODVAIMsAX4o7PQ378fsllc7v1de|e
#Rock
Rock Around the Clock|Bill Haley & His Comets|1954|65GiJIR5lkBzZ7iM9ARbQPHA1jlkwzoa222tx
Tutti Frutti|Little Richard|1955|65KK3BquigapEFqyL8JCjCrQ3dxa1cdgsfgl5
Heartbreak Hotel|Elvis Presley|1956|5vzH0KGl4VctQ5HHKgPrgaHQ21bkuzai61cti
Hound Dog|Elvis Presley|1956|5v7Bnl7Shv2zSEdNHQS5Qbmg1y92birenw13c
Long Tall Sally|Little Richard|1956|5v0i_0w7FjlP-cEpdLNV7_gw72hbtxgt6uzr
Love Me Tender|Elvis Presley|1956|5vvfPgQQudkjtFw8F5Lt0J5gsbpwpq6xhugy
Great Balls of Fire|Jerry Lee Lewis|1957|3h9asqoV2QG1fWGG3my1YV8A1xhcdo0lmvr5s
Jailhouse Rock|Elvis Presley|1957|65zEM22PzTFPGDXt5ricdaxA2ydhpn035trak
Peggy Sue|Buddy Holly|1957|656Lwp4lrd8V9iTe37tlcrwA1s3un06da5jfq
Johnny B. Goode|Chuck Berry|1958|65n4Ro3o-f3iZqTwBhu0gzUA1klojmftl2ajm
Can't Help Falling in Love|Elvis Presley|1961|65EliaxUEIY36By4NzjJVnwwwy9fsm5a600j
The House of the Rising Sun|The Animals|1964|5vvZznikX2j_2xAeb6QzhViw3vj6oqh6cn1y3
You Really Got Me|The Kinks|1964|5v67XCgcZMgJNlnqkCAruHbQ29m038pnae0d0
(I Can't Get No) Satisfaction|The Rolling Stones|1965|5v7k0ozaRlEzQoY-_anqlmmw1s4nknddd805b
Like a Rolling Stone|Bob Dylan|1965|65pWixr_82xMT4tPH_5UhMOg1it0c2ssnz37c
My Generation|The Who|1965|65gs_b8XMQu6ohVMq12aq3zQ2v829pf885zqu
Hey Joe|The Jimi Hendrix Experience|1966|5vqIp3vboWQh--MPSRqc5jsA32xy4gqrxsbu4
Paint It, Black|The Rolling Stones|1966|5vBUBAlxXn_GRSO55n4i3amQ1hsum3pzlp0vy
Light My Fire|The Doors|1967|5v3WGLm8OIfrxFjtLCFPGW5Q2ak5eih37i0qm
Purple Haze|The Jimi Hendrix Experience|1967|65XbFkCpVfAstt_LoZQfY4wQ36oe47z1gvhvj
All Along the Watchtower|Jimi Hendrix|1968|5vD0AzSHkX8FomE8s6MgtbRgzuwxbphm3vqc
Born to Be Wild|Steppenwolf|1968|65cTNtH-AI0Phd_yX6CXTvjQ2smojfls62m9s
Sympathy for the Devil|The Rolling Stones|1968|5vU1LjzZShyOL9zi9b-_4tkQ1s9x03ne5j6bq
Bad Moon Rising|Creedence Clearwater Revival|1969|65OMwOzWNiQGykNs2gKxsuxg34ye5r9udtd4l
Gimme Shelter|The Rolling Stones|1969|659LozysZyctZh66-PPjIufgrggd0n5vyu84
Little Green Bag|George Baker Selection|1969|37A8BA-b4WD3MiAPonzhuLeAk6fivnc0ejcr
Proud Mary|Creedence Clearwater Revival|1969|5voyakMdca8857Xoff6mCFnw28pgl9it4omth
Space Oddity|David Bowie|1969|5vRfs8M30snogWZhajuDWQuQ2apsohvut075y
Suspicious Minds|Elvis Presley|1969|65-AHk_6asI36_RZSPpJEOfA29g9vdah0hso
Venus|Shocking Blue|1969|65Htw7T-jz7t9e3VThv78W1g4aky15oexfyn
Whole Lotta Love|Led Zeppelin|1969|5vfvYwgRSimcNZaNk9Nz7c2w3lyont0j8cnue
Have You Ever Seen the Rain|Creedence Clearwater Revival|1970|65i2f9Rhe12cc9lvYT9_fDyQ3b6mx8iy67b6n
Iron Man|Black Sabbath|1970|5vUwkndKvxXhCgo67q5JT3MQczf1yapxn0pv
Lola|The Kinks|1970|5vbIL3Isl09-Yuteb7ZAqEww2nb371qm3he67
Paranoid|Black Sabbath|1970|5vvp0Hpw4reXOlA4fhLFZNIg2fyh1igsrtyrf
Baba O'Riley|The Who|1971|5veW-QwlPg_x1TkJUIZ_TGHg1gyvn11yh7231
Hocus Pocus|Focus|1971|65jLO85P1-oY0cS6CfoRmGmwelw5evb0vqv0
Riders on the Storm|The Doors|1971|5vEVpDGcUIJdjTnNE3LcF4OA3o3hnsvomeflz
Stairway to Heaven|Led Zeppelin|1971|65XHnzJYLX5xUww1bLGkDHFA3w1ip67k59iug
Smoke On the Water|Deep Purple|1972|65KpQXExn8H5wFrO2UdxeF2w39cr9tx35lqsq
Starman|David Bowie|1972|5vuv2UNjbSfupY2B5ix0smEAhmjw5h3t0q75
Angie|The Rolling Stones|1973|5vXT3NJK9oK-ifUWGbvkuSxQgz60ouumipid
Dream On|Aerosmith|1973|65-JZDtz76n0MKeDlKvxKGSwptrawqzoapq7
Knockin' On Heaven's Door|Bob Dylan|1973|5vA8MMP-8rVOI-mg3udiRW6Q2s9s55xbeqos5
Money|Pink Floyd|1973|5vbUNpTQqwysZneNODHQQ9Nw1t0lu6l5yq85g|e
Radar Love|Golden Earring|1973|65QjHKN9rJkc1O0Ljp8MMcCw21nor5qpptbof
Killer Queen|Queen|1974|5vcxKtQ_DTjK_YcKxBVHhmrA1pm55ekmlzvux
Sweet Home Alabama|Lynyrd Skynyrd|1974|65aK0Z_s2g3yQXBp2qQktOsA1idw18bigaa99
Bohemian Rhapsody|Queen|1975|5vu040xEq0PiD1QKsh1P-u7Axp99w2knaudj
Born to Run|Bruce Springsteen|1975|5vDmQUJvK6lf3GHbwDFopaHA3b0ehtymhv0rw
Kashmir|Led Zeppelin|1975|65g07GPRlTn8dnRMLQikWubgd2fsmkn3q8by
Paloma Blanca|George Baker Selection|1975|5voj51ubZkt5epd5hkTr3lbQ1p8w1mtu3258m
Wish You Were Here|Pink Floyd|1975|65ynOwdZ9DW6JKnElNLisdbg3jwko8le5cxqe
Blitzkrieg Bop|Ramones|1976|65Arnv-WpHsdUeNZDhRjk-nA398xjkmhmpwu7
Go Your Own Way|Fleetwood Mac|1976|650TdoU-wezOBKyS6Y_J2cUQ1madt3elj4n1x
Hotel California|Eagles|1976|5ve32E0VLpf6wKS4_eTcWsqgqn0gg8jlmjnc
More Than a Feeling|Boston|1976|5v79WUu1HeY2HeCyjBbkQfOA39p2tcxc18bh4
Somebody to Love|Queen|1976|5v0VTBXdUodsf3SLBd-ymgwQ3t1bnoeegwz9m
"Heroes"|David Bowie|1977|65ESifHOO2m0HMeoWUZn00Gw5t9hq2b2zbh0
Dreams|Fleetwood Mac|1977|5v1DfnKsQbMyzxlr7ilanWcw2fxv55d0s28pr
God Save the Queen|Sex Pistols|1977|5vIKyi3tMHv9PE9MUOB-66sA179vrqrt0qgxc
Paradise By the Dashboard Light|Meat Loaf & Ellen Foley|1977|3ePrc7ZuTWskARb0noPAD0pg3itv8etchjile
The Chain|Fleetwood Mac|1977|5vnvgxJsXP9SbCbQwliV5Nmw2335qrky71xoa
We Are the Champions|Queen|1977|657Ip3bGStXOdM9AbQeGvcJAdux8f3vydwdf
We Will Rock You|Queen|1977|65ANaTlwaavfkNJvV5OPej4w2afmlt30qtwh2
Don't Stop Me Now|Queen|1978|5vMUBQnZzvww3kOqN45KVPfg2izbjcd1xvxc9
Saturday Night|Herman Brood & His Wild Romance|1978|3iGQJ5rZmIwd0IOQMciIH0vQ2btkr3ynnpxpt
Sultans of Swing|Dire Straits|1978|5vnEV9Whb1l8y53qc-WDvClg177f4s3dn6au0
Another Brick in the Wall, Pt. 2|Pink Floyd|1979|5viiFBk_ng--uq1WyouEINuwjz0bldcnvnrz
Boys Don't Cry|The Cure|1979|5vV_aR1dpHpF_QJEJWwCXWjw130thu5qu2tw3
Highway to Hell|AC/DC|1979|5v0FSpCf4AdXq1-zdg6nzfEw36mhflbb3i62f
London Calling|The Clash|1979|5vQOVlbOfbnx9IkND5tse0Xw3q7mqrtrnv8lo
Another One Bites the Dust|Queen|1980|5vsmWY4MQicnKjqo2qnMgj7Q2njr7emmr9y4v
Back In Black|AC/DC|1980|65CC6sjB0O9y97N7jgN_8VeQ1ln69aecozte1
Love Will Tear Us Apart|Joy Division|1980|65DhlGXcRRanJDEBXm03u4fg25wiocwdz7qoc
You Shook Me All Night Long|AC/DC|1980|65NzrxryDiz4WsVBPZlTFmeg35pvi832g3gsc
Don't Stop Believin'|Journey|1981|5v-8XT-kZ64yIim74xaVTxhw955ix3syg6a4
Start Me Up|The Rolling Stones|1981|5vpWayeczcf13yDz1-tqBA6g2oyzulfacmwkx
Under Pressure|Queen ft. David Bowie|1981|65JT8cQP99EtxrMnOO6Rwx-Q21udf11bx3tw3
Eye of the Tiger|Survivor|1982|5vP7c3h9Btph35bho5ijqL0g5na61fim5jyn
Run to the Hills|Iron Maiden|1982|65L-wigBF2DRJEuvJzVutK-g3o65ox9d8fiev
Should I Stay or Should I Go|The Clash|1982|5vxuoFybwJzXwH7V0le1Y8_A2mopsoo7m4qru
The Number of the Beast|Iron Maiden|1982|65LWhD_gYiyrAJdPtE895_4g2daoknoajevqu
Twilight Zone|Golden Earring|1982|5vh6pVWyonoZDesKp_zhO1VQkpv336owc3mj
Jump|Van Halen|1983|65ifrxKLfegIpok0_HMNz75A2au3jg925258i
Let's Dance|David Bowie|1983|656uG-nWEb9n2GTx3I3wRyaw1ox46zw3hdodx
Rebel Yell|Billy Idol|1983|65cju-i6NHcS5adUa4mhQKXQ18asu1pnbg8qv
Sunday Bloody Sunday|U2|1983|65QXVOEcFHfHzLju5nINkUgAdgzr1hsxkhnq
Born in the U.S.A.|Bruce Springsteen|1984|65BWi_ggLp3ZmzpwtLeiwvyQ7etuxw4nq8j3
Dancing In the Dark|Bruce Springsteen|1984|65z5duHBdpF0dbMBOyvxIvTQm9ie1miaslz1
I Want to Break Free|Queen|1984|5vg3s0F-mMy5l4m24CWRrH0wjls6onr1p4zt
I Want to Know What Love Is|Foreigner|1984|65bFvE-kfQIaCVnML3ZJWiag2cqobjcbf102n
Radio Ga Ga|Queen|1984|5vE8QSgTDTDJFc5x2RO6KrEAvmtnp1jr4dvp
Rock You Like a Hurricane|Scorpions|1984|5viwPX2cZCSLfEDRsKeGystQ2s6dwabn5p0f4
When the Lady Smiles|Golden Earring|1984|5vdw9YesSO-akMS2foK-EbDg1sinof4gwnd4
Money for Nothing|Dire Straits|1985|5vZLDYD1fh_fvJ1XGqbYlaPgr4aobbzki1vc|e
Livin' On a Prayer|Bon Jovi|1986|5vdRUwILfEeViJB0qhuWXcJAi29uzu9x18qg
Master of Puppets|Metallica|1986|5vrZb6b5KYjWmbbsan_hTtKg3f9pgrb20lzal
The Final Countdown|Europe|1986|65aFXAISZNUgIPfzaoVWPtIw1atd0lsgze1hb
You Give Love a Bad Name|Bon Jovi|1986|65FT-AVRvC0XWiVgVRpy4TAA1og7b5hr997mj
Everywhere|Fleetwood Mac|1987|5vtIiJzCMlSWm9a5K7mZuWsQ9vmpa6b8iwrc
I Still Haven't Found What I'm Looking For|U2|1987|5vzbIV8MbiavEc-ecxcWMmTA165v3oc5133xf
Sweet Child O' Mine|Guns N' Roses|1987|5vpYItZy5l_pVRHh94XSPlzA1thiqe309xt32
Welcome to the Jungle|Guns N' Roses|1987|5vYA3Fhn_M9DUmvnUa0Rx2kgusrfr0uo4qqs
With or Without You|U2|1987|65-QSp4d9ZrGQWhC_UKKTNfQ9199rm30u5ae
Thunderstruck|AC/DC|1990|3h2RnM3iHanqN0C1Y7rfCNIA1i7g3g6mybs6b
Wind of Change|Scorpions|1990|65XPK3VYxSI-uzwgECFYsfXwcxymzmhaljns
Alive|Pearl Jam|1991|65N38U02HTRx_SGy8R9JRnzA1enqfsjsvld3w
Black|Pearl Jam|1991|65p5ikotyIHcyK-sFJmHNLHA1rox9i9wa3iow
Come As You Are|Nirvana|1991|65iFUXk_EsyAkmV76lJWx6oAvngfsrqncnuo
Enter Sandman|Metallica|1991|5vaQ1Uyt7yZbN8oV_tj3pRiA16qq3jykit330
Losing My Religion|R.E.M.|1991|65SJLe7xRXPEzXQTFPQnCB1w6zsebld2minm
Nothing Else Matters|Metallica|1991|5vm6E37TMNCeZ0SeBVffvoXQ34xaudk6ce2vw
November Rain|Guns N' Roses|1991|65Z2sMxi9uVVq08aUUqyGttA29ue9d59gemw7
One|U2|1991|5vWAVVKru48uONdvBitL5YdA3fv8uqu9qtytg
Smells Like Teen Spirit|Nirvana|1991|65ZUlOArbTJthrDJvZjc9NXQ1m8kq8nh9i65w
The Show Must Go On|Queen|1991|65-W0M4V2l-ytUv4meb31CUQ2cnp5f1pyevp8
Under the Bridge|Red Hot Chili Peppers|1991|65m1t2ryFMgsktrllx47slug2ln5fdzgf98t2
Creep|Radiohead|1992|65kQehP5F5NKmJ1qlWl3cZXA1z434tfzxgqlp|e
Everybody Hurts|R.E.M.|1992|65sMUTcTQA9L1sEPNEwh_H5wofkh23msntik
Friday I'm in Love|The Cure|1992|5v5O0TC2P96yPAbOy6XHQuYgmd7r0seh5hsg
Killing In the Name|Rage Against the Machine|1992|65z1O9hCLQ5DLRG_ErjAlw6gpei7cwlewzn1|e
Are You Gonna Go My Way|Lenny Kravitz|1993|65N_4HTo3zBjBybiXq0gdRmg2r6244v8qibvf
Heart-Shaped Box|Nirvana|1993|65QSZsPvQ9rqf-TaLZF__03w3e8pp89c95rxs
I'd Do Anything for Love (But I Won't Do That)|Meat Loaf|1993|5vVg_54JwzJGFf2iJcrZn6wg3i3df9gcbdz53
Basket Case|Green Day|1994|34agkyjcr8nbXDQC3005Z_0A12sjbwkif71ji
Black Hole Sun|Soundgarden|1994|65QTZSBrLd6rFfH0tPOLt17A36ybw1l0fsmam
Self Esteem|The Offspring|1994|65L9pRENGafn5j6LnW9tTVnw2ckix4ymgiz84
Zombie|The Cranberries|1994|650UR1kwfmGOcR6INo86k67w25wniqws2bkdx
Champagne Supernova|Oasis|1995|65JlukiLLWQWfH59XnQsEn8Qtj5ofj5ailm2
Don't Look Back In Anger|Oasis|1995|65PSWJsF7NpRl1ihLBEQ38ew1y5dedorlfkc0
Wonderwall|Oasis|1995|65qxaTPGIDPbmdqVE_8chJbQ3l3xwqzqs04q2
Bitter Sweet Symphony|The Verve|1997|5vSp2ZdlgkupcvXZKRzVO9IAdizd7t673l3g
Du hast|Rammstein|1997|5vWnUI7vFnN6o7Gnxj24y0UA2ipdnh125tpqu
Everlong|Foo Fighters|1997|65NSXHAId2W0390ndUsmx_vw25xb4sxbrjmav
Karma Police|Radiohead|1997|5vRiE1INpKGAYMWVymrQCLTg143ffmakqsc1i
Nobody's Wife|Anouk|1997|5vnT2JsdxpN83fhkC7i83hMw3jb2yx1ay90lu
Song 2|Blur|1997|5v4htHQhrXsp7vpr8siaO27Q1se4ocfx8zc4h
Every You Every Me|Placebo|1998|65CEe8RVB6n0MWvZ0P_xANHA3dw5xsd4d1gwt
Fly Away|Lenny Kravitz|1998|5vWy1ygIsfkWTDPJvW0156mQ3i168hjvrbsb4
I Don't Want to Miss a Thing|Aerosmith|1998|5vK8wRfUryFufW1q2m2vlLiQxgqjedmhgvce
Pretty Fly (For a White Guy)|The Offspring|1998|5vXBQe99tEBBQXgB45sJNTsAo8qvm5f2bt2p
All the Small Things|blink-182|1999|5vmCKNjLZr7yfJf_RMSrtjLg8c0bhp3sd72f
Break Stuff|Limp Bizkit|1999|651skTTPfe8N7Iq1dlmHPwGwk6b85q8576xe|e
Californication|Red Hot Chili Peppers|1999|5vxwjMsRG3hD6GJah0aw7FcAyo2oxma6ryte
Beautiful Day|U2|2000|65KeyEbHafkfJeKHaPqd5RSw3ptfkp8g3vnce
I Would Stay|Krezip|2000|37V3cVCU48XnJLI3l6oy4mHg30x9yydpw7nkj
Ice Queen|Within Temptation|2000|65kFMKD4YO3q1UH5IgDiC5jQ363u37jemdl5u
In the End|Linkin Park|2000|5vDK3AXoRqsJDH6WAX3y4KtQdhon0cn15hns
It's My Life|Bon Jovi|2000|65Utu66GJXtTGE5H_jS29pDg1gwtq3iayizn4
Last Resort|Papa Roach|2000|5vsmVADQ9_Bj3N4D1XnEzVPQsubcy8jwdxdy|e
Rollin' (Air Raid Vehicle)|Limp Bizkit|2000|65alyGHg-vxM9R2Hq9LvBh5A1dieolyywcax8|e
Teenage Dirtbag|Wheatus|2000|5vhNmz4yymsHbI1klivVJNUg7cler8vi6g7c|e
Chop Suey!|System Of A Down|2001|5vmR90pQ8XvyB8EHFQzLRS3g1efwk6dppw9fv
Clint Eastwood|Gorillaz|2001|65YVMGR5qGswnUbutGYcXsMg1058f0msk9sqo|e
Fat Lip|Sum 41|2001|5vXhjYRHSBGDZE4XyHl3c_QQ15bzrq0ob4aup|e
How You Remind Me|Nickelback|2001|651OIjwVjhi89ywcdgs_VA2w1ui9zs6wq2ymp
Plug In Baby|Muse|2001|65Hp3BrS1n6PdYsasoUp-44Q1qa0nrx8tgk3b
Rain Down On Me|Kane|2001|38vDH6e4sH6FP5A5oI7Zx-cw25r13dut66uw9
Sonne|Rammstein|2001|5vWIm-7jJIjh-7d5j7DdeZiw3v75hwog2rs4w
Toxicity|System Of A Down|2001|5vNsyUdlzZj67M9t2hK6d1Kw2b0ktve8ihtse
By the Way|Red Hot Chili Peppers|2002|653r_n4fwL1Wv0CDklG9J7-g1yl340wohagr2
Can't Stop|Red Hot Chili Peppers|2002|5vdMRitz-bx0R7J3XcE-lWqA3sf7amn86bey1
Bring Me To Life|Evanescence|2003|5v0rlgAP0SRkUQbkgjjSZJlQxwyon3xqa17b
I Miss You|blink-182|2003|652EQHk9Bo2Xd_joW8oBlT3g2mdxsvluen706
Mr. Brightside|The Killers|2003|5vWxdOgBBHchQQd9giuh-VIA19ef277kky7w1
Numb|Linkin Park|2003|5vk9xFXEg_iTHvLs7DDi7Uuwmw6zal0ssj5u
Seven Nation Army|The White Stripes|2003|65_i1Yf2NEP7ND99MYpiU9zA3jtwui2xfmf1u
American Idiot|Green Day|2004|5vNLku-onKREdgi4XprkJ-AQpixc4odkg7a2|e
Boulevard of Broken Dreams|Green Day|2004|5v6s1nnE_ap3T10Jmr9gDOwQksgamy3kkl0p|e
Lost|Anouk|2004|37kiRsepSFqfNiDPLhWGxsBQmb3l3z2tkclm
Take Me Out|Franz Ferdinand|2004|5vvui5zMN_6jETclp32XQgDA1xaoa9fi6iktt
Best of You|Foo Fighters|2005|65MDI2Ui1u0IDD_eFUjwhzVQ2ikswrpyfnrk6
Feel Good Inc.|Gorillaz|2005|65gVngHvoyxgf3bPP9T5UZKg3ctqmqifjdjah
I Bet You Look Good On the Dancefloor|Arctic Monkeys|2005|5v_h4EGLtxfWjVSxy3pl64mw3n1ea0hvqyr2k
I Write Sins Not Tragedies|Panic! At the Disco|2005|65uiEMjb2AN6rlbDR6jWRx9g1tneknp2y5iub|e
Love You More|Racoon|2005|3hQFefe7Kx1VnnTDAi6rIZ4Arenf44t98zwg
Rockstar|Nickelback|2005|65TP_cf5LfM7TWihRSPXC-gw135x89arsgykm
Sugar, We're Goin Down|Fall Out Boy|2005|5vQze-ERAT2azJ0NLAvb-y6Q1e8h8pswvanm3
Chasing Cars|Snow Patrol|2006|652lhCgOLV1pb_v9DYUKgQoA15x0dffpt7a3b
Hard Rock Hallelujah|Lordi|2006|34LD6YVLnVARgTpEJVjI4giAnpyytfl6z8li
Supermassive Black Hole|Muse|2006|65dkpjwJUzl85RpTGiO1fy6wo7regqcj6473
Welcome to the Black Parade|My Chemical Romance|2006|5vQ7cxn6fVvxnoThBN2LH_8g2xad4ya1bikzs
505|Arctic Monkeys|2007|655WmbHxm7HhvM1_jlET7dWg2djkthdlugfdd
Electric Feel|MGMT|2007|65R0oAAcmvXlKvFmlYiWeHYQffdhat60bxcr
Kids|MGMT|2007|659NnnNN4SZo8lmebMPHsVdg1gqd8n9lldzxc
Misery Business|Paramore|2007|5vNkXhy-B2TFpgb1CZ86xobAa95d673odqjm
Ruby|Kaiser Chiefs|2007|65V0b4YVif0u2Wc-72vUIF6g1rc2c1pfp1hal
Sweet Goodbyes|Krezip|2007|37_deMQLksnHA1RdW0p0l0pAk9b8f1hf2kz6
The Pretender|Foo Fighters|2007|65X0H4ah16DB57KVXNX6QMTAe99ikjayjbft
What I've Done|Linkin Park|2007|5ve_VAXQynWDbtIx0A3JE_-wjjkulnw5ugyk
Dog Days Are Over|Florence + the Machine|2008|5vuRsvGp7xdKZNYZhdI3LKdQm3ty8ctzwdar
Human|The Killers|2008|5vCe3PlEIOLnXFHyWanU-yVw1nfbti4xvblzd
Sex on Fire|Kings of Leon|2008|65n-dSJXpYR9PVcCKulbsWDQapn461l2zrhy
Use Somebody|Kings of Leon|2008|5vIx2zxamcP7pdO_bpzb64QQ2nl4mfhsjiz6n
Little Lion Man|Mumford & Sons|2009|5vT7146_S84nkTcDDbryPjwQs76z0mr8awb9|e
No Surrender|Kane|2009|5voDsvzbsD5yEy7YAHQ1q4Ig1sny1ti3nmidh
Times Are Changing|Di-rect|2009|5vUbWUi4eptsouPcV11EmJSQ14ugbb2gjwd95
Uprising|Muse|2009|5vXaS2py-fE-mqIUmL_yDE1g32ltlptzh0yfq
Pumped Up Kicks|Foster the People|2010|5vBlvf4U0WU8nyTfGtFpg_kg3842qqbmggdrm
Lonely Boy|The Black Keys|2011|65sZ5onw2CsFHCBQd77S-0Tg3va46n1beedms
Ho Hey|The Lumineers|2012|65MwseVp21o0FUbvANwuw25Qwpcj183gihd0
I Will Wait|Mumford & Sons|2012|37aZ2r66TJQetf1x1K53Wegg2mogxcj9ql7zk
Birds|Anouk|2013|5vKdPUqvVpsOhadAQ16GQcWw209v55mli0wwg
Do I Wanna Know?|Arctic Monkeys|2013|5vccu6oQFrDnPfwp9O3p3fwA3fl577czawnn2
I Wanna Be Yours|Arctic Monkeys|2013|65iwzf5vYZGrA2anO-hMBN7A2ysasnxhqi66l
Still Into You|Paramore|2013|65wdJUkXoOSYqcGzhy2fDUwgb9aua2ldhbfa
In Your Arms|Chef'Special|2014|6541FHxzPdpqFfazry3kenJg21cg4e67xi23u
Streets|Kensington|2014|5v5KkOZN4_GfGjAUv2uRcKQw4mplb06ohsb4
Stressed Out|Twenty One Pilots|2015|65qXTo8gaTk3G7bIcEekhiVAefe7k1dzzfys
The Less I Know the Better|Tame Impala|2015|65XSoqfKQvkB6799mcMzI1Jg13c6h6fkbcoh5|e
Heathens|Twenty One Pilots ft. MUTEMATH|2016|65WcWntoEvj1MX8kK-_zaeVg348gy716dg9in
Sorry|Kensington|2016|3h92Q49xvbhcR-U9BJD1U_0A2jjv0w2v98iz1
High Hopes|Panic! At the Disco|2018|5vCSVU0VimE8RVtTBP_wVOywxs8pnwxyqnic
Deutschland|Rammstein|2019|5vyAEd9BWJ1K7ThLoCcxYb4gnx0wiflrj061
Mary On a Cross|Ghost|2019|652TjBHDvFSaVVrhZHQdsQAg3jcaa3as63u0n
Soldier On|Di-rect|2020|65yTueYZlYHWPsjfzu2WBFbg2xp51ruwiv7vp
Chaise Longue|Wet Leg|2021|65fNf7dh4Gp4nWYArNwOu35A2z2la9yxtcjjx
Multicolor|Son Mieux|2022|65wwzfuK0QhSm6oaWbAPPXSQ30d91maxqq8l4
The Emptiness Machine|Linkin Park|2024|65vR3yWxXd9ODkgz13U3jx8Q1v4pf89ycdl3s|e
Caramel|Sleep Token|2025|65hvx8W-gycCpdGxoHeZYixQ3u4t14dorhg7y
#Dance
Das Modell|Kraftwerk|1978|65Pxkez646octpwq4zNPbR4A3c24jt6mhnuyz
Blue Monday '88|New Order|1988|655Ei-pFYOVZyNijmfebkIjgeb8bu6qabiay
Pump Up the Jam|Technotronic|1989|65zSQE2OwzLQtkJp9AN93-HAd1okbvy938uk
Ride on Time|Black Box|1989|65GoTIl1Nt9BwwSh-cw2GkVw18uwzl8pqxtqm
Gonna Make You Sweat (Everybody Dance Now)|C+C Music Factory ft. Freedom Williams|1990|65FAutPojXS2EHYJ9IJ_ELnA1ujjj82528wdl
The Power|SNAP!|1990|5vmoTbhhOq9-eRRkA3jt9zBwzka6094banye
Finally|CeCe Peniston|1991|5vbN_r8koJ87p-x2v8aTWX7Q17j5s8gs5vqfi
Get Ready for This|2 Unlimited|1991|3adOV4RX8DBjtj1DP4abMDlAhkyo1apqvl01
Gypsy Woman (She's Homeless)|Crystal Waters|1991|5voO9jLE1v-RQT4P-fY_CXuQ1oni52ca9g293
James Brown Is Dead|L.A. Style|1991|65DYCA7KAv4SjDWtbf-WZpiw7igkmap6lbwo
It's My Life|Dr. Alban|1992|5vUUF-OpzcPbB-KSQIKuxyYQ1q7feblr0lw5h
Out of Space|The Prodigy|1992|5v7HNq_KEmTzb7ejrYAu60Ww196s7enwhaz0w
Rhythm Is a Dancer|SNAP!|1992|65c-Jxrfy3mRbpCC-2A6xf1g27v91pcgy5qw4
Twilight Zone|2 Unlimited|1992|5vYLPhOynZdKIvLgnCOIq74w35zccoy7cnvte
I Like to Move It|Reel 2 Real ft. The Mad Stuntman|1993|65yKKtMdF9Y8DtzZNl_tUjjw372v0zkc7a2os
Mr. Vain|Culture Beat|1993|5vmHQXw1ebvwK7-X-9dhnukw3gx2hefhm8qw3
No Limit|2 Unlimited|1993|5vkPdfexyNO3-1OKnDJFpzmA3t3rodeokdqtj
Saturday Night|Whigfield|1993|65Thrf07_Gs5N0ftnyQxUxCA3a6dgeh81gne4
Show Me Love|Robin S|1993|5v34At-V74zv-VJdJjW9zQHA2k3xp5qrgnffl
The Rhythm of the Night|Corona|1993|65xbLYndfGg8RXusKYVrdpsA36qnt183pgmx1
What Is Love|Haddaway|1993|65A-UwaVzhhlJNaGMbKUfXvA58ldpnficfle
Cotton Eye Joe|Rednex|1994|65MKJpaQJpKqGUpbHYPwvAHg11w6yg4gaj0jv
Hyper Hyper|Scooter|1994|6597xKFMCb-BZa5RbLYDqLjQ2624y3p0w9t51
Wonderfull Days|Charly Lownoise & Mental Theo|1994|65R_FvYfYHL3wCJ9O4cD55mQ3udzv6rh412xb
Be My Lover|La Bouche|1995|5vUs37cyft58odHHETvqtTwA1l7laybkck9v7
Born Slippy (Nuxx)|Underworld|1995|5vERzPGCnWkqa6Li6rwPTNHg20y17w50f378k
Burnin' Love|Critical Mass|1995|37VS6uhlZfKc-DQmIW8bTemw3ova6g8h6xwy7
Captain Jack|Captain Jack|1995|3ioB8HbQnoshNxHOKdLbqpkQ26lp478yah0f0|e
Children|Robert Miles|1995|658nfA5RnILXVljUJcO7SJvA850k8vh125da
I Wanna Be a Hippy|Technohead|1995|5vFBQLO_JXrkh_q2PjkQwbKQ2u0wvewulmroy
Insomnia|Faithless|1995|652MEPzzNRnvH5YiBUYsgvkQ3uol7yim15f8f
Luv U More|DJ Paul Elstak|1995|5vrynEdDQa2VPa5DQgmCVvUwe2vho7ehrfm0
Rainbow In the Sky|DJ Paul Elstak|1995|5vV9b7Ak-o9nj47PY5dcSOyQ33l9h20mqapap
Breathe|The Prodigy|1996|5vOf-M0apr2fhU_N95pZw7tg1gf6o3bjl5ipb
Coco Jamboo|Mr. President|1996|653IbCfdRDSW7_r0b0BGKbtw3d7lokt0lbzdi
Firestarter|The Prodigy|1996|65RZNkEx72mI406j5axscnoAlkh856ciwkdh
Freed from Desire|Gala|1996|65Pp3TZ5w4WtNM3qk8sIALHAtgmewqjq652u
Have You Ever Been Mellow|Party Animals|1996|65YDrd7gpT2Z4Ja_LUSmswqQ20cc93div6evt
Around the World|Daft Punk|1997|65TKXXfNXZ7-uYOGAPW2C96A1j8u4qzkt663z
9 PM (Till I Come)|ATB|1998|656ug4CO4F5ILmB8Vus-QeBg1z3j0o6va7tg6
Blue (Da Ba Dee)|Eiffel 65|1998|5vqP2ObxusG6JlKzqcRW7dggb18y5kyzav7p
Boom, Boom, Boom, Boom!!|Vengaboys|1998|65iK9DdjTH-JcLd5FCV-0eXQ9nq3kij94md0
God Is a DJ|Faithless|1998|5vllKmzuLQM2WxFO2rkRu_bQx0wr0m5cmx4e
How Much Is the Fish?|Scooter|1998|65r1usSrlmEhKiNpBonF5vWw1czqgp1cvsx3o
Music Sounds Better With You|Stardust, Benjamin Diamond & Alan Braxe|1998|3fSDcKjngAqOO7DIcASTZlKQ2c4spcsotkfxq
Right Here, Right Now|Fatboy Slim|1998|65iW2tHcchQw6uKIFC-KLnDA332w8dogf2o7u
The Rockafeller Skank|Fatboy Slim|1998|5veqqt5oL4ANERy_GIvWz-UQ1eic69h0lt7bn
We Like to Party! (The Vengabus)|Vengaboys|1998|5v7HHWvTLxONlmIRLU4ZVSuw16d6r4svvwzmw
We're Going to Ibiza!|Vengaboys|1998|5v2VzleS5h-tD0lNovc_O_Fg3c82e8q0ixouh
Better Off Alone|Alice Deejay|1999|5vaV9axuf7UJNxBlkyPGslwg1nydij674mbi6
Bla Bla Bla|Gigi D'Agostino|1999|5vv1Ss95226ANWEDwtNZTGEg110s1qywzcu5i
Hey Boy Hey Girl|The Chemical Brothers|1999|5vy9Idl1aWsQ9WCaAiquGqiA1acknn2949etc
Kernkraft 400|Zombie Nation|1999|65p8g-A_wFmqCMGSxKc9oznA2jrbrtm83rgfr
L'Amour Toujours|Gigi D'Agostino|1999|65wAHabGi3M-PUQ2n7P_EdUQ1yweorhtv97bj
Natural Blues|Moby|1999|65AQ4j02b9mT_JO_DehlJ3ew2fsju6buo00um
Porcelain|Moby|1999|65fF2QNrchNKJZKe99kpf0Aw324a5c91wtjhj
Sandstorm|Darude|1999|5vESZO3zzqodn-1p9z_uED8g2ovdqsw7ztnpl
Lady (Hear Me Tonight)|Modjo|2000|65GvLsVgWgaUjAO2zJmwBrIwlnckfy4bmiys
One More Time|Daft Punk|2000|65XZPYP60e2k0deZk3vf8k7A31dpyjcskdx10
Played-A-Live (The Bongo Song)|Safri Duo|2000|5vF7FfJtsFi6R6cDhD975Rlg3fw6278a4eltf
Harder, Better, Faster, Stronger|Daft Punk|2001|5vjaROj5cFYYJobDMnFMVGcQ3o8tks7qvytgi
Where's Your Head At|Basement Jaxx|2001|65kvSvWoWEw2SpPR1VM_XDbw1h4pyjfde32xl
Satisfaction|Benny Benassi|2002|5vpfXbfEyy4oIrVVn1xz9zfgsvhsl5i5hc26
Adagio for Strings|Tiësto|2004|5vpEnNbBkJVYkkrf31wU919A1g819s992vr1x
Call on Me|Eric Prydz|2004|65TJuGZv7ef94I0N8rptBc0gptchpeqk4qw8
Galvanize|The Chemical Brothers ft. Q-Tip|2004|5vgo73awLGjtnAw6Pj9JewAA10hsr0m59oua8
Everytime We Touch|Cascada|2005|5v50kiR9-MYwSt_8SSGUvjyQ25xjbq410zv3n
Love Generation|Bob Sinclar ft. Gary Pine|2005|65e05olwlvPo3aHcrdtQ0WqA3glpjuemy1xwd
Boten Anna|Basshunter|2006|65u7RVGZjBoQaOI3chM1iSHgmq25oqb2kb0d
Put Your Hands Up For Detroit|Fedde Le Grand|2006|5vbPyImdk4z-kDPMdZwmlIEg3mymy667um69m
World, Hold On (Children of the Sky)|Bob Sinclar ft. Steve Edwards|2006|65n5XWe0TYo8ESE3gbs2rIPQ2yl6274pyzu4g
Love Is Gone|David Guetta|2007|5v6K_W54973ssCfbTC6iH2Twhvsjjxbiiou5
Ghosts 'n' Stuff|deadmau5 ft. Rob Swire|2008|65-5XyHPV2EEi-1LZ2Er4qEw2d4iel84sslji
Hot|Inna|2008|5vMkWQ6KYnZOThYGaTPaqfog1cjlr0sksolk7
Sexy Chick|David Guetta ft. Akon|2009|65JkKOnGSDPVH3lUW3-Gswpw2yqwoexx2y48f|e
Stereo Love|Edward Maya ft. Vika Jigulina|2009|5vor3lCWC9omQNJTjwxm7PNwxspgxbuzl57d
When Love Takes Over|David Guetta ft. Kelly Rowland|2009|656LEwn4cEluvhI-ij9kUkCQ9wwzokl0ftuk
Barbra Streisand|Duck Sauce|2010|37ww_ODJaa3BRpk6A2sEBxGw1q4rionw3qyo0
Mr. Saxobeat|Alexandra Stan|2010|65Au-5P_g3lHONT9CEDtspgQ46p0tyzxizj2
One (Your Name)|Swedish House Mafia|2010|3hZU0FB9yEW1BGzmUjNupOSQ3imnfzaor20df
We No Speak Americano|Yolanda Be Cool & DCUP|2010|5vbzCAPilsDfRnms3M2NS8Zg1c3pyq9tjlrv4
Bangarang|Skrillex ft. Sirah|2011|5vXt00INAwQaQtZkwfJVAeqg1tdj7a22lp0oa|e
Feel So Close|Calvin Harris|2011|65hbD5yMTj1wXAK1CQx_golg12d9u459z2eud
Levels|Avicii|2011|5vZty9aLVXvf3ywqBUkXWHgw2vqnknj9qhuay
Party Rock Anthem|LMFAO ft. Lauren Bennett & GoonRock|2011|5vfzXn99eXakwyrUXzuQwUig2qg0b5b95l09a
Sexy and I Know It|LMFAO|2011|6567VQ-kEF4vOx7Y8KS5uPBw11a7uknibkg2e
Titanium|David Guetta ft. Sia|2011|5vRd2P_AFkH3DFPb-RodgLGgnhpmreaqlqqu
Clarity|Zedd ft. Foxes|2012|5vPRmdsPmKZcn1trBOhF1Qtg3dreekxzvkoax
Don't You Worry Child|Swedish House Mafia ft. John Martin|2012|65fMKm7fNnyDx3xDviykUVgQ1ue30pjez7kuh
Dragonborn|Headhunterz|2012|65WNzY533HfxqCaQhj3XYTYg17grmu38jg399
Feel the Love|Rudimental ft. John Newman|2012|5vr8Um9KfjxyvHhTssuaGCMQ2nwruw1fcxf3c
Spaceman|Hardwell|2012|65NtjrRZCJ6CJCujN_DE8rFw2gmc0j68vc12h
Year of Summer|Wildstylez ft. Niels Geusebroek|2012|65VmC8xFKQ94P220OITA73ew10z8vqyycls65
Animals|Martin Garrix|2013|65j8pTvzKPQAb7nO7y_u53kA3mzxyrkp19snk
Get Lucky|Daft Punk, Pharrell Williams & Nile Rodgers|2013|5vV6WFqvG8dhmIG_igSlVB1Q1ggx29u7qyw2x
Hey Brother|Avicii|2013|5vafQi0LPu5EW5rmQ5YrW0OA1e06yoofnlu9t
Red Lights|Tiësto|2013|65CrNYajgQdbkm7zv0VJVOig2kyan8nrtlntm
This Is What It Feels Like|Armin van Buuren ft. Trevor Guthrie|2013|65U20mBEPIIZKjl-3tns-BpA2lg1j1l84k6ar
Turn Down for What|DJ Snake & Lil Jon|2013|5vbkE0U8eX72geCkhrOMPAXw1x0rsnlw4nysz
Wake Me Up|Avicii|2013|65aB5gH-HyTrs33q3wC99Xtg1qswxpc25achw
Waves|Mr. Probz|2013|65u2JMkiFEVlCQNYrughLILw11xlhrmb0kvjj
Are You With Me|Lost Frequencies|2014|5vRD9rm2Z1ZID2_pcOJ2iSQQ2x9z82saf8v1n
Firestone|Kygo ft. Conrad Sewell|2014|65vGSoqEjaXWfrIolBe-RUdA1h4ka9lrrgyyr
Gecko (Overdrive)|Oliver Heldens & Becky Hill|2014|5vj2qUwuFMGucerzwZ9C85OA2vdoj3mxhd9hh
Prayer in C|Lilly Wood & The Prick|2014|65EhfJTRbwbJkTyHC3GtqY-A3eeeoyagm14ny
Rather Be|Clean Bandit ft. Jess Glynne|2014|5vy-S5bEKqjNWc4o6RQ9_SMQrplp87xlo2tf
Runaway (U & I)|Galantis|2014|65Zn92e3aOdiW44L-Td-mplw2qciudsismf8j
Summer|Calvin Harris|2014|5vwzLxOKo8UrjEFOhREbWL9Q2kw361wyz7u36
The Nights|Avicii|2014|65IDK2phHmtJ3STfWsDkNvkwpqt2c5kbhrl5
Faded|Alan Walker|2015|65qxjZ6QHwJ-o6UW4IWFoAcg30n507xxa17yf
Fast Car|Jonas Blue ft. Dakota|2015|5vE1K9a3tgOi7487Ft69UxSw331aes2kgootv
Reality|Lost Frequencies ft. Janieck Devy|2015|65pLGD8TbSxG1T3dLoiN9J3g2bc8w7fc2rdqw
Roses|The Chainsmokers ft. ROZES|2015|65U1Wjmz3jf4ynixCKnlMixgcb0wt5ht8itq
Show Me Love|Sam Feldt|2015|37xDgKspFg-UyxIUEDsutj6A225hudyz0v5ie
Stole the Show|Kygo ft. Parson James|2015|5vgzCmbgUEhrjmjI0Yd_cnPAi5d2ns6o6331
Waiting For Love|Avicii|2015|5vwGmrDx-JhjaFeS5d9uYqaA3e0bqtpkyinmn
Alone|Marshmello|2016|650A4tipzn3uuP2fwMYARZiw6ggpwa8je8if
Closer|The Chainsmokers ft. Halsey|2016|656Z1v32txdWekI_zl5R3a0w3o2mfzj7aq5qm
Don't Let Me Down|The Chainsmokers ft. Daya|2016|5vSch5iXwad78ISvyIHWGFnQ2vf3qwajtiuip
In the Name of Love|Martin Garrix & Bebe Rexha|2016|5vs92NcmU49DxyXAMiQGSa1g33c0nfrsvtxu3
Let Me Love You|DJ Snake ft. Justin Bieber|2016|65nujQxpnbWPf7Yi49YzCqAg3adcnehx1p77c
Rockabye|Clean Bandit ft. Sean Paul & Anne-Marie|2016|5vXBMHV0l7uoVBhnx2dV5QhA28zlsh8n2t8t
This Is What You Came For|Calvin Harris & Rihanna|2016|5vIrKgDpc0HEaFXAlHDJ7cFA30iplwv9v4tiz
It Ain't Me|Kygo & Selena Gomez|2017|5vHCmuxNyIzFXWNb7h-LFIjg1mj2rl06n0m5y
Mama|Jonas Blue ft. William Singe|2017|5vGhA4PgK6vKjHwkOrQoaSqAsukqt4nm0gpt
More Than You Know|Axwell /\ Ingrosso|2017|656fSmMM4gFHMzk6fUkipamA31o67o435t2ib
Scared to Be Lonely|Martin Garrix & Dua Lipa|2017|5v6dIsVjWH1VzpbEVtZWKfcw1r0i3wtpdj4s6
Zombie|Ran-D|2017|5vDKzpAfamSg4nmjV0NxVztgvmood6qdevp8
Blah Blah Blah|Armin van Buuren|2018|65Olgr77G7OMbHivlAUz87dA1hqo8izelf5e6
Happier|Marshmello & Bastille|2018|65-z_mmx-D2uOthjS3OlDobA2jtp4rcpq24yo
High On Life|Martin Garrix ft. Bonn|2018|65gB1DtRGc7IJIcMoNR5D90A2t8wmpnmida04
Losing It|FISHER|2018|5vXnM-at2uYIHbvQvn6VQuYA3bhchi8t65h2v
One Kiss|Calvin Harris, Dua Lipa|2018|5vM4H8N-IWBPMuYaWre5x5ww2j2bw41joe30q
The Middle|Zedd, Maren Morris & Grey|2018|65CS69AglaQqbXkZBroSPzNA374w3f5gv368l
Breaking Me|Topic & A7S|2019|5vGZhRjk1R_n5iWaKcZlYrig2r2j5zczp2bq8
Higher Love|Kygo & Whitney Houston|2019|65qG4FvlhnSpskBSARJVmo3A2j2ni25ez1yhl
Piece Of Your Heart|MEDUZA & Goodboys|2019|656g1mdvxs7JIscIB1e7tvBAqm7rplnuk29q
Roses (Imanbek Remix)|SAINt JHN & J Balvin|2019|652uJkfxEL7ReAinSbuNsnow2hi48r41qcgk3|e
SOS|Avicii ft. Aloe Blacc|2019|65wItv9OWzVdhvWtTYmztF5A146fti85avaj
Head & Heart|Joel Corry ft. MNEK|2020|65K_SyNl4riCRFZAYD-ucSFw2zeardi1x8qxy
Hypnotized|Purple Disco Machine & Sophie and the Giants|2020|65gufG1Gn2ywy8QEOdLWPwyw3ixs11y5tu1eb
The Business|Tiësto|2020|5vHsrKZiAb66W7DIQSVXcLxg37t9nsjptpkmf
Do It To It|ACRAZE ft. Cherish|2021|65cCciDFpduJ75B9urwRwr_Q2qkgsx87ne6dr
Marea (we've lost dancing)|Fred again.. & The Blessed Madonna|2021|5vFepO0vf8-Hy0T5yixihDegdegapqvjuegh
Where Are You Now|Lost Frequencies & Calum Scott|2021|5v-4qv8RDQi8ADOYjx00YeUQ2fuyo6rl6oqje
B.O.T.A. (Baddest Of Them All)|Eliza Rose & Interplanetary Criminal|2022|5v0aBNosspzGqTa5RKgRaayQ3ofnyaxo5857a
Delilah (pull me out of this)|Fred again.. & Delilah Montagu|2022|65t1JJ1fMMFb22tislkqgnPw3f8d5emhhdtr5
Drugs From Amsterdam|Mau P|2022|5vxai7Nh269K_nQ5mQYXPIFw1mvs6q1fk5284
I'm Good (Blue)|David Guetta & Bebe Rexha|2022|5vtFEskT6lChyn2zJAYIJSFw3q0u3upqqn4o1|e
Relax My Eyes|ANOTR & Abel Balder|2022|5vv_pbIazj9EnABGgxbz7Smw3mgssg1qkvpo7
(It Goes Like) Nanana|Peggy Gou|2023|65EXlAAHlDSbA685E1WhRxZw19q4w3ojc6ei3
Prada|cassö, RAYE & D-Block Europe|2023|65DqxftCF0D7B0MIMq1r-RUAv8g8ghx6elkh|e
I Adore You|HUGEL, J Balvin & Ellie Goulding|2024|654uYMsaHBFEQ21cTgTirnRwfujukzue4qng
Move|Adam Port, Stryv & Malachiii|2024|5vzAwPoJNoLgqVStapXH1YKw1fty0mt9v2hyj
Somedays|Sonny Fodera, Jazzy & D.O.D|2024|5vBYFchjs2E33lmOW2GOOVrQkkjmux2u1fhb
Beautiful People|David Guetta & Sia|2025|653dyW84jXv8WHbMWL9pVSeA2i1qz3w0i2m5
Blessings|Calvin Harris & Clementine Douglas|2025|5vh00e_57fV0464kjYmeo88Q3kgumrz9f99jl
I Run|HAVEN. & Kaitlin Aragon|2025|5vEmrrGmfcuusNEIM8UI5Zng20raijdpdsijm
Jamaican (Bam Bam)|HUGEL & SOLTO (FR)|2025|65HvYUxm92QUKIctdSLEhkjA3kut2prjphca7
No Broke Boys|Disco Lines & Tinashe|2025|5vnFXdkuaSlZ7qcmHpXrBxgw3oo2wv2yv8j41|e
Show Me Love|WizTheMc & bees & honey ft. Tyla|2025|65QsubF73vTzrK3kspADYLPg1imt9h23098hg
Victory Lap|Fred again.., Skepta & PlaqueBoyMax|2025|5vWCsCuCrF2RaROfMBXMKLmg5iynf8nxvvj1|e
Flower In A Hurricane|Justice|2026|5vSgEJM_Us_DbXGMABowg0-g2uephp3l09heo
Movin' To The Sun|HUGEL, Imael Angel & Ultra Naté|2026|65qdIJtFWlZ-guFZScsA5xbQ2iolzqqmwlt19
New Religion|Bebe Rexha & Faithless|2026|5vY7ONqRKbIeWjvjfX6at2kgmyx54hn7ii9p
Repeat It|Martin Garrix & Ed Sheeran|2026|5vMR1BI_GdBhbKOClAYu88yw1wi5tn67sehyg
Talk To You|ANOTR ft. 54 Ultra|2026|65qsBSEDfUDXRQE0gVbYfXTA4ctdk2vxm6od
#Disco en funk
Jungle Boogie|Kool & The Gang|1973|5vCF8Mq1ZitwSMDHO22uIggg2hpbtqn12m6wn
Can't Get Enough of Your Love, Babe|Barry White|1974|5vxENvZaBdJp9ClosaKth2TA30j0u52g54pht
Kung Fu Fighting|Carl Douglas|1974|5vLSbGbesuyGFA2bKnYhliCA1vll3tx14iqg5
Never Can Say Goodbye|Gloria Gaynor|1974|65PrrJkOtG9suPTvS-t5TmZA5drwqxqohupb
Rock Your Baby|George McCrae|1974|65VaJwgu_QbIZXV27lwlfU7Avl5nvsi07gn5
You're the First, the Last, My Everything|Barry White|1974|5vmymKpvJPhq2BpaLnARAknw6pmcv5hbbdp0
Get Down Tonight|KC and the Sunshine Band|1975|6539L5X5ZPrxRrda8Rs8jH4g33uigqb9x30ks
That's the Way (I Like It)|KC and the Sunshine Band|1975|5vhXRxiRbWGqvRk9HhaQ2LWg52oaxrbv7lkt
The Hustle|Van McCoy|1975|6549wcetXnAGZPgXLKdNdp7Q39414nmqq3793
You Sexy Thing|Hot Chocolate|1975|5vsY9_60JocDT-sbtalee5bA2zlkf4cra6c2s
Car Wash|Rose Royce|1976|5vmpCAzLxI4L4eGMll1if0-Qchqj2iay1ldi
Daddy Cool|Boney M.|1976|65qpmnSBMd5T9pJMB-DjalHw2iyou91tiw6rh
Disco Inferno|The Trammps|1976|371eO7IH2ItG39YcuhEICMrA23ac3wjojztqq
Heaven Must Be Missing an Angel|Tavares|1976|65vNOkPkoK8BhO5qKuw7PMmQftrjuymydnik
Play That Funky Music|Wild Cherry|1976|5vhJrjXazcj5N8WXYNdZTEBggaa1dtgu462q
You Should Be Dancing|Bee Gees|1976|5vNdiJUI93ezzen52knVmH1Q3v8uifgkkxsus
Everybody Dance|Chic|1977|37witlDvY3-ukGax4Hui_DPA28znfl20a0r0p
How Deep Is Your Love|Bee Gees|1977|5vZwauZP9EHU6Pj6-OYpIAYw3mepkareuapcp
I Feel Love|Donna Summer|1977|659vLwiqeIo1S17bSnH4pY2g2cr7b46azrehv
Ma Baker|Boney M.|1977|65qIbmcHKSyDhKGi9ajcWO3A1zf21e0prxrf8
Night Fever|Bee Gees|1977|65kYZstCjjHYQT-D9-sJjhEw2w8ant5u6421l
Stayin' Alive|Bee Gees|1977|65Nu3WpSCTOupD8zGPK3U3Ow339wpv39l4ucz
Yes Sir, I Can Boogie|Baccara|1977|3hUimjwwfX-GVrjyAOcASZqgp4gpfab4m6ov
Blame It On the Boogie|The Jacksons|1978|5voMAzB15EAdEtaelVPVyMRw17aiy2l4f0t9i
Cuba|Gibson Brothers|1978|65pbRn4ZEYairl5fRQT3l2rgcov8f9w85kxq
Every 1's a Winner|Hot Chocolate|1978|65bDqnJC5cFr4MsKOEg7Nr5w3a63g2ht61yro
Got to Be Real|Cheryl Lynn|1978|5vHASB-8OIbQNhsWEbcdfM7A4jj5oc943d8h
I Will Survive|Gloria Gaynor|1978|65VcBouV7efT5ypyikbLhKGA19ggk2yq8tjqt
Le Freak|Chic|1978|65qJPPemSZNsMxL_ytTsaBJA2jj20onz6rype
Macho Man|Village People|1978|5v1w_7ruGWhG6i6T9QyYbiMA210m376d2zhfm
Rasputin|Boney M.|1978|5vU6YkPPiAtgjaJtZmNq01Vg2zf37rekz0kcd
Rivers of Babylon|Boney M.|1978|5vyLfKmr_AOb-AuzkxK4KNOA2ebx3tsssj75f
September|Earth, Wind & Fire|1978|5veNSVKb1yxJBTkjp_PSR1Ww1gltuidh5fvq9
Y.M.C.A.|Village People|1978|65NFV2J8brQJJ1kCseN22gig2aujj5u2eodp3
You're the Greatest Lover|Luv'|1978|65WjRD9n21K2UFUbRkwffugw327yroox52ock
Ain't No Stoppin' Us Now|McFadden & Whitehead|1979|65rpeMo76Yp5DFAHkoqtNigA3dmy22jx68nmm
Bad Girls|Donna Summer|1979|65lxFtUeceOXpr9qWDELShBw1isyosxgesz3n
Boogie Wonderland|Earth, Wind & Fire ft. The Emotions|1979|5vtwuYJa6GhbA-0LjO-5_n6Aoyrk9321c84j
Born to Be Alive|Patrick Hernandez|1979|65HVf2wvw6dJekEgXLqEBlPQ1y3hq0rolskih
D.I.S.C.O.|Ottawan|1979|65G7sp8ccbk9ExUWvGMd7ObQ3hcsmeiuc0ztq
Funkytown|Lipps Inc.|1979|5vjsXvfe-8cYieglYvEK6_qQ3e3w18tw64h1c
Good Times|Chic|1979|370e8zagfdN3_RnK1VZGWPDA2nejm9otb20hq
He's the Greatest Dancer|Sister Sledge|1979|5vI9O4p8CwKKQiQa6n0OYpHA2yiow6at95hah
Hot Stuff|Donna Summer|1979|5vlTo-fnLKJd-RIiCCDwbIBgbtfq0froy4fl
In the Navy|Village People|1979|65ZkG3LG-Fy-lDhtKZ_YLwVwvcjy3c260hl2
Knock On Wood|Amii Stewart|1979|65YTgfX_qxArtUac49CcI5ZA1hm5xftps7ljb
Ladies' Night|Kool & The Gang|1979|6528dQhmmCLYNZ5zFLuQ-OTwiff9fr8mlyd8
Lost in Music|Sister Sledge|1979|5vT-fZTk_eNmCuJkiAv3zuyg2ng0q17ey9o
Que Sera Mi Vida|Gibson Brothers|1979|5vIseUMHv03fWzAyMcxVAZgA1zb0ia7aknlb5
Ring My Bell|Anita Ward|1979|5vlYDO2o4UWknC3o40okf40g2r2hottft80zj
Tragedy|Bee Gees|1979|65mDULtfUsWFFagOR8rDu0Og3szymgv1r3wwu
We Are Family|Sister Sledge|1979|5vBa4yNg_tWMOznuJUI3wFQA34dqevkeq1uq8
Can You Feel It|The Jacksons|1980|5vu1pdtm7Y0EucF77f6VI3iw11lh96y7ir8go
Celebration|Kool & The Gang|1980|5vMee0OQvDGqO6iSEgpC_wxg2ew507lx6nzof
Fame|Irene Cara|1980|5v4i18WUwGjabnrEBZNGS3sQ2g6cynfrbfg83
Give Me the Night|George Benson|1980|5vNVSrNM9Va59aht3hLCv3Uw1st0ki51qbtq4
You and Me|Spargo|1980|65rnbAbT6UwfZUsXDZJA_urA2rnlnjvutfff9
Get Down On It|Kool & The Gang|1981|5vxXeDGZNBZucx7j4A6Yh9zAscq65ngwsfby
Hands Up (Give Me Your Heart)|Ottawan|1981|5vE0TYY7-r7VD2E9d8NpvMMQfdfeqz70j5wb
Let's Groove|Earth, Wind & Fire|1981|65diPjL9bF6S-UYJu0zO6wLw1gz5t1jjpfgnw
Super Freak|Rick James|1981|5vlAthZH-YLwMaM7BiAq8pAg11t8k1hys25t0
A Night to Remember|Shalamar|1982|65uc7B8_NpttXrTzJSlAG0Aw26vuun6f909qo
Give It Up|KC and the Sunshine Band|1982|6536AznCjF_GFDobI_xH7vkA1fy1knxm9u5eb
It's Raining Men|The Weather Girls|1982|65mZ6hUW8qVKAzOiKlHbfy2A2edew88plqg6q
Just an Illusion|Imagination|1982|65e1av5Qb8PVj4BRrpCcVpKQ2yzabfrhcpcgw
Flashdance... What a Feeling|Irene Cara|1983|5v7vD9pTp3uppB4THg_mA_qgwknrbitj6h42
Word Up!|Cameo|1986|5vMwF6jA54oLZ8pXZZ1CwXnQ2jaxrcn1o7hy7
Cosmic Girl|Jamiroquai|1996|3agK3hhRp70H78iWkv5jo1Wg14cv28nogw4m0
Virtual Insanity|Jamiroquai|1996|3hJFwaXoyzBYzyes_p3j5R3A2u65jrnzujs06
Little L|Jamiroquai|2001|65v9S-_J9UND-AaF6qRYKibg1kvk3rh7wco3x
#Latin
Mambo No. 5|Pérez Prado|1950|3hSmIXXNW4_HdCp8Jtm4a34g2oz3dfvijat3u
La Bamba|Ritchie Valens|1958|3iCKON4gTSGU1ho8l1QriSQg21j3bu8fsa2jv
The Girl from Ipanema|Stan Getz & João Gilberto|1964|656TsnIXysa9-Z_zqNgr-wRw1904ynanzpfeh
Mas Que Nada|Sérgio Mendes & Brasil '66|1966|5voukZEpqpUaQyl_usey42egzsgknoofuqlb
Oye Como Va|Santana|1970|5vC3RecfLa14cCQ8ecpOggFQ164pax9sdiiji
Dr. Beat|Gloria Estefan & Miami Sound Machine|1984|65LebZhG7IxZMv8L7f0xC0Kg3cnjm7zxu8dz4
Conga|Gloria Estefan & Miami Sound Machine|1985|5vE-6A2C_NqaSB3bWNON9GeA3g9d8ex3ctp2r
Bamboléo|Gipsy Kings|1987|5vHnJDQ6Z702dKYoVecVqGBQ29zcdcfilcf3x
Lambada|Kaoma|1989|65ybIyzC12U0H_MLp8o-8NJw2azyuuo2wq4n5
Ojalá Que Llueva Café|Juan Luis Guerra 4.40|1989|65xKs_HcXwlQRt29YTS34hnA38et2jgmyi75p
Volare|Gipsy Kings|1989|5v-LiaGEqNkCYpM3iohE9YRg2gh9iogtg8gdv
Burbujas de amor|Juan Luis Guerra 4.40|1990|5vrEGMSGMv_g4rscOpjKLKOQ35vt0z56f22a1
Mi Tierra|Gloria Estefan|1993|5vFMggV2Eb0UOJYjZpseRbGwo9n5qesh9hnp
Macarena|Los Del Rio|1995|5vsvAqmTM5ViWZkHcycRafowb89tj68rsfqa
María|Ricky Martin|1995|65x24O6RSPl468ImWqr-3wjA3jgi5i3gh3dov
Chan Chan|Buena Vista Social Club|1997|65bsMMGgRYbs-cnYzvpORXFA2xty4oygaes2s
Bongo Bong|Manu Chao|1998|65lIDla9G_5vivCl07taSzXA6yjrth2vohy3
La Vida Es un Carnaval|Celia Cruz|1998|5vb_kuEUezgIRqQrs--_EdHQmulqnqsj9xrm
Suavemente|Elvis Crespo|1998|5vJoHpJP--TERhOOcabh9TgQ2o3cqfytqxg2t
The Cup of Life|Ricky Martin|1998|65hYniJWaOLWmPzTEQyvPRXQ3pr04j5wiq6w9
Bailamos|Enrique Iglesias|1999|5vRNo8boPIovoi93lJ1fO2QA3e1ed94s27moh
Livin' la Vida Loca|Ricky Martin|1999|65CKfLbQYYPAFrgCuSqsp0Bg3axnmamjxla4b
Mambo No. 5 (A Little Bit Of...)|Lou Bega|1999|5vlRIU_6Pye5wJTDhbOCtaFA19o1il903b9na
Maria Maria|Santana ft. The Product G&B|1999|65ZBentV6OuCLTEQZ8zm0RiA2lv94uqegsapx
Smooth|Santana ft. Rob Thomas|1999|65XgD0DF9LcEOkmchCAZw5uQ31tjcmlnvrge6
She Bangs|Ricky Martin|2000|5v1Z988eXLSHx5Pt9BNguCGA25ufk83pa7a4p
Hero|Enrique Iglesias|2001|65zMS1sP6OMfsqWV7Oac4TZQ1h8832lp9dmc3
Me Gustas Tú|Manu Chao|2001|650Wprx7_4U4EtfvjTRaChsAsiup0tufndge
Whenever, Wherever|Shakira|2001|5vA9vJNRLCSSJR_3YXCIN1Og2yabwxzj9u18p
Obsesión|Aventura|2002|65fH8pOrqyd0FQqWY5iVvqJg3vxub687gb87r
The Ketchup Song (Aserejé)|Las Ketchup|2002|3kKZivDG2mjqXwUj_2pEI7PA1w9f93fesmae1
Gasolina|Daddy Yankee|2004|5vgKaf3LM0pkhu_G9XpgeCwA3ucuud2phi687
La Camisa Negra|Juanes|2004|65hN5G7_n4xq37bvbVynVxtw3r5pnn59q9emm
La Tortura|Shakira ft. Alejandro Sanz|2005|65deOXQrjjNhZ6FJ1qcfjq4Q8h1l7fouovg6
Rompe|Daddy Yankee|2005|5vZiJ7TumBwS_5ymoltsttbQ2r5mh1s8pkfke|e
Hips Don't Lie|Shakira ft. Wyclef Jean|2006|65rMdhn8Hj4KXfmwMpo1rwYg2rkw5aw8ytu5e
I Know You Want Me (Calle Ocho)|Pitbull|2009|3hBTfB6QRNPNxBlEYIk6Dekg163xkbqfazf8f
She Wolf|Shakira|2009|5vevLhaSU2Xx-iHvzMjKdvEQgxhpv27uipt0
Danza Kuduro|Don Omar ft. Lucenzo|2010|65j2HVL99QLw39V8YPJkI-RQ3myilgm8som6t
Waka Waka (This Time for Africa)|Shakira ft. Freshlyground|2010|5vhUetAMK2lK-xbo0M9oWENg16kbqb3ia9hoa
Ai Se Eu Te Pego|Michel Teló|2011|5v5abVv2804zB9bELDW128aA16fk0bw6bc6b2
Balada|Gusttavo Lima|2011|5vQIryo33STQGNLoXEEAatyA199dz4f4gz1lx
Give Me Everything|Pitbull ft. Ne-Yo, Afrojack & Nayer|2011|5vDbFcpBisCK0MTZRljdT52gz21yqwen2ko9
Limbo|Daddy Yankee|2012|65vnkLqYHcC6yl_vCCLesCbA56vjctgt1zms
6 AM|J Balvin ft. Farruko|2013|65ClLsbDF3MsLHZd5rBZLqJQzqqbkonys3vi
Darte un Beso|Prince Royce|2013|5v9StqGxXGjU0mtFvNtig-AQ3cid40tup1msp
Propuesta Indecente|Romeo Santos|2013|5vzAOrDeuflAxj6QnqyrAa2g1a63n6sni6ema
Timber|Pitbull ft. Kesha|2013|5v4KOchVsb8Jmc4kWNU9S9jg1lmdrgqv7z0yd
Vivir Mi Vida|Marc Anthony|2013|65EP2_INF9qKJgWMHvnyIQaA1xlayrprdnklu
Ay Vamos|J Balvin|2014|5vGg5QFbg6xQMN8qkWcWRf0A2amlgwox2kl85
Bailando|Enrique Iglesias ft. Descemer Bueno & Gente de Zona|2014|5vDtoBLhjy5vclmKJemKhLAAzqzh6rgf5v0f
Fireball|Pitbull ft. John Ryan|2014|5vy6idEAZxewZuZm32q1YOng3l89i3d9kii06
El Mismo Sol|Alvaro Soler|2015|3h7xgDSeUYLnLGxJMAEjEzdg1jfxriurvxu15
El Perdón|Nicky Jam & Enrique Iglesias|2015|3htRzkQ-kSf8ycMIo6h3iPbA3fdd6pgt2igx
Ginza|J Balvin|2015|655pbMRi9L31LbVINaZtNuvQhyw66pwops1i
Chantaje|Shakira ft. Maluma|2016|5vziVFg9Gs23bALqTO6rXi3g1jaffrh5vo43i
Hasta el Amanecer|Nicky Jam|2016|5viBzHZKydPGdWSHOe2xy7Uw281tnjouj3smy
Sofia|Alvaro Soler|2016|3hev5qfILRNr1scyU6RMsszgb8rbhj50ey4e
Corazón|Maluma ft. Nego do Borel|2017|5vi9VyM4_c_lCIcY38RMe7Nw1jx41ool9e49f
Despacito|Luis Fonsi & Daddy Yankee|2017|65DcvsQV6evQl83f3_RKzfeA3ns3n3c7zuxjp
Felices los 4|Maluma|2017|5vH2grZkPFJUC9SyOZMvo9bw3in07ahoosv4c
Havana|Camila Cabello ft. Young Thug|2017|65fUL-QHi5xUaGHr2leIu6Tg1khilblz7l3sh
Mayores|Becky G & Bad Bunny|2017|5vlrCWrqPEAzEw2YsXbWMrZw36ifyltbzmelr
Mi Gente|J Balvin & Willy William|2017|65-3E3MdruDfxpW9CBS67Rmg2vcl821ax97tu
Se Preparó|Ozuna|2017|65GJIl9kUI_T9MPzAfwBDJ5wkylayk1lspg
SUBEME LA RADIO|Enrique Iglesias ft. Descemer Bueno & Zion & Lennox|2017|65g6cX79d7ifVcWOutkbuzew2389zfvppghn4
Échame la Culpa|Luis Fonsi & Demi Lovato|2017|65xrrZmuux_1CFsBASzJvpCw1k1jrh3hqprip
Dura|Daddy Yankee|2018|652wqvdfLVDDT6K-fv4D2zMA2bbdh2fk0wwpj
MALAMENTE|ROSALÍA|2018|5vLcDMWh73p1KjvzhLphBJDQ3s2zb6bphuh1q
MÍA|Bad Bunny ft. Drake|2018|65cq22nRiop81FNLujTeuUhg345id1uh32aub
Taki Taki|DJ Snake ft. Selena Gomez, Ozuna & Cardi B|2018|5vpRbEYfEm3Vaq4Qb7ba_9NAptud7gqh4knw|e
X|Nicky Jam & J Balvin|2018|65OxeAdsJO4al_HFOTUrkS1Adudwchqfmg3t
Callaíta|Bad Bunny & Tainy|2019|65kz7XLPJPrXrpG4o1zMdTcg3oq3hvqisb9v|e
Con altura|ROSALÍA & J Balvin ft. El Guincho|2019|65vxdWH02qSOrXUdcON0xybge56hg7p9joy5
Con Calma|Daddy Yankee ft. Snow|2019|5vr6cvtpXcLaMnw2cnnkY6Rg31scifcyxg8oj
Pa Olvidarte|Emma Heesters & Rolf Sanchez|2019|5vdDN4wZNthFPjK1Sd6Qg2Og2jy6iq3qk3k7t
RITMO|The Black Eyed Peas & J Balvin|2019|65pzOe1dkdU690donhNZobVw29otbmtgzh3qq|e
Tusa|KAROL G & Nicki Minaj|2019|65ACQpKceOdiCtJGxVUTNHpA2gabvsv30nqbz|e
BICHOTA|KAROL G|2020|655Vrjac2ISv4X5zA6Bw7drg69b1s5mjwftn|e
Caramelo|Ozuna|2020|5v8bO5WB_V-CvYF6j-u-uNNQ20ah9cjy94nwx
DÁKITI|Bad Bunny & JHAYCO|2020|5vkau5HE4ot65rdrIle37nxA36905dbgp71f1|e
Hawái|Maluma|2020|65vWv1szyHKA0_HBnY1X-QVw1r3gaa6rwsn92
Más Más Más|Rolf Sanchez|2020|65QiUTi2Qzmepvj6Gt_q5w1Q186jotifqpsh9
Tú Me Dejaste De Querer|C. Tangana, Niño de Elche & La Húngara|2020|5v7BTCJNZrh4k0PujXldEOXA1a0c0o8txh909
Envolver|Anitta|2021|5vKm-WpbNi2Hzq3NR30e1Hww31ln6wlv1l4he
In Da Getto|J Balvin & Skrillex|2021|65ZCtqfGudFC3naG9O5UlDtQ3fu7wqtabg5e8
Pepas|Farruko|2021|5vZ4nWdRbOYi-TKSpbSG_Ndg25ovt17lcfq83|e
Todo de Ti|Rauw Alejandro|2021|65uCqcuNkkqC3TqJRiCuGKXgcedm1g352dcu|e
DESPECHÁ|ROSALÍA|2022|5vBragdSM12I-DVblhhEjpbg2jn4w5bj3z72|e
Me Porto Bonito|Bad Bunny & Chencho Corleone|2022|65moSi6usZEuIqr2J_3uIlRQ3q37espdtcpsh|e
Normal|Feid|2022|5vurqHpfJz53yjYUAvc7ymRQ25esje8ojjb71|e
PROVENZA|KAROL G|2022|5vyALH9WcAjSS0KaKtYJ06Sg3kxuth0g4gvg8
Quevedo: Bzrp Music Sessions, Vol. 52|Bizarrap & Quevedo|2022|658A48Oi0cOvVp9yCssbB6FQf8oddijr34b3
Tití Me Preguntó|Bad Bunny|2022|5v7sFhMC0J5aaJHiEXjFZDag3uwxmyjr0qka|e
Columbia|Quevedo|2023|65CpvCTpIxJtDkksxKCYYH1g3sxam6b7t8kp7
Ella Baila Sola|Eslabon Armado & Peso Pluma|2023|5vjSog3XORr9HFQwCch0FCZQ2am2q3qu5p06r
LALA|Myke Towers|2023|5vPSaMiHPWxonNGM4LKi3kKg1j0ar5fjhilty|e
LUNA|Feid & ATL Jacob|2023|5vFc1yk7MFNt4KkqofHW8Bpw3nry0ddjwkqxc
MONACO|Bad Bunny|2023|65qiDhbWoxddj5KbPRVALQFA3s8ecs0n5nvte|e
Shakira: Bzrp Music Sessions, Vol. 53|Bizarrap & Shakira|2023|65CuEO2hnWmsst1DqPh8B2yQ2bph1rtnd1kz0
TQG|KAROL G ft. Shakira|2023|5vAsGIyf-G7RZIT6oWmu9WUAtr2kw4uml1j6|e
Gata Only|FloyyMenor & Cris MJ|2024|65uPWBlImZuCByQYPHEv2Amgyds5b4eciqqq|e
Si Antes Te Hubiera Conocido|KAROL G|2024|65DwczyXazOfmRFZAxrNdYOQ1wd5c0pxihms
BAILE INoLVIDABLE|Bad Bunny|2025|5vOuo44xBr25Z7610rwCvfcA3ph49x93ggwh7|e
DtMF|Bad Bunny|2025|652eqcHEsxxEgIgvm66CLh_Qocvyx67zmh9a|e
LA PLENA|W Sound, Beéle & Ovy On the Drums|2025|5vniIUJ9f-zhGEgT66nOqL6wutgdmmnftlir|e
NUEVAYoL|Bad Bunny|2025|65LpdVWh7TngfeVwfhITGGyQ1lpao0w0vfbdc
si te pillara|Beéle|2025|65gzFiwikGW8m-SgMDiqopsQ2xn8trb1quh9
AGUA|Maluma & Shakira|2026|5vaCUlKLlmnHArPKTTl8Ui8gjnnpncdsil7
BbY WOW|KAROL G, Judeline & rusowsky|2026|5vlDBPLEVSQNYfVLACrwFECA1jtanx2tj5yox
CARITA FELIZ|Myke Towers|2026|5vXaqxhYNi5PEbGWCL0WThVw342tnpa6rwh19
Choque|Bad Gyal & Chencho Corleone|2026|5vlsVxoaYBGHFly9VmzS-_Qg2mcnrove6cj3v|e
Dai Dai|Shakira & Burna Boy|2026|65Vnq8AYU9lGqkfedctptbEw2mfyxswxajqz
LA GRACIOSA|Quevedo & Elvis Crespo|2026|65ai3CNNauzJBm1PeDvqFPXggnjl2a3iwwr0
#Afrobeats
Pata Pata|Miriam Makeba|1967|5vwPAZUFeDRdzLRR4vEd_fnA1j43bzrp47ed
Soul Makossa|Manu Dibango|1972|5vngPYROezuAGHMCS7EbmG7w3izy2e07dpj79
Water No Get Enemy|Fela Kuti|1975|5v4Emj_clLUomVGQLR7ocG-g120y6erebe1bb
Zombie|Fela Kuti|1976|5vAq8fJ5fFJZIwLW5_cW-KCwpjiz467uu7ka
Asimbonanga|Johnny Clegg & Savuka|1987|34xoU9JGQqzL0gfKT4bU6uMwj8c3jsz5isvl
Scatterlings of Africa|Johnny Clegg & Savuka|1987|3haq20yw5aLcatpYC-9WPKYg25cb9an691d4e
Yé ké yé ké|Mory Kanté|1987|3i5I-ZPOce2eIi165lM1V-TQ1p88hdlkkc86m
Didi|Khaled|1992|5vnWGKyA7zEJoKO8n6Q4WxUw192tu3dqsf2ja
7 Seconds|Youssou N'Dour ft. Neneh Cherry|1994|5vvnqAOdSlW29jQxOTVYMxNgmdenfcn4aw8y
Aïcha|Khaled|1996|6556VyLMvk6GeGayKADK82qg3d2margls4r9u
Simarik|Tarkan|1997|5v6bql2Fu5yHXTfFSWEiUMlQ2b1shdz7i5u5p
1er Gaou|Magic System|1999|65uMs0SRHOCnPL_Hd2Ewo9Ug3vrk3uwft2chz
African Queen|2Baba|2004|65veaOgU0EBN0iEdbWtfc_Tg3apaqzol3banq
Wavin' Flag|K'NAAN|2009|5vRKjWT0pSqMm78mssimuKQQ2e9owdzce93u3
Oliver Twist|D'banj|2012|5vRayQpZd8bl6_JSlaQKoP1A2p8pzkky3kqk|e
Azonto|Fuse ODG & Itz Tiffany|2013|5vCtNw3CYsD6zlfFKW9eojOg2890xb0tdz0cf
Personally|P-Square|2013|5vt1wsT_AjdfCAjUt37znHBQqlw6xeiz6lac
Dangerous Love|Fuse ODG ft. Sean Paul|2014|5veMrONA9QMda_jdlLLaHPzA2qhwqpwpfio01
Magic in the Air|Magic System|2014|65a29B8_jr1lj1_eKcQ12CLQ1mo5eq7el5az1
Ojuelegba|Wizkid|2014|5vkZFFFD3c2gNkcXxRaiHJwQ2lbg6hi1i69p9
Leg Over|Mr Eazi|2016|5vA7pDfY1znq7-MEueC7VBGQ245rsvtc9iuix
Come Closer|Wizkid ft. Drake|2017|65Ow21WMQJCNf_tHHbuF5itg9ybsd9hx5v7v|e
Eloko Oyo|Fally Ipupa|2017|5vk5PAICoMRUPnO7Wy-By9eQ49hlypllnzaw
Fall|Davido|2017|65QyZ2OHM8xuYiUp1vRI0wYQ21n0z0rs03cb7
If|Davido|2017|5v3ZwqBennbqnwT5SPPiz4Gg21djoaplldwa4
On the Low|Burna Boy|2018|65cm1l5qEzAS6MIqUS2xcGrA1in5vpfy1c4ap
Ye|Burna Boy|2018|65zKub9Vboiuss2JWo1yMGjQt2f0b3pw6qb2|e
Dumebi|Rema|2019|5vOvWNw9TrmUuwy0-PIm_eEglkxizuoq4308
Jerusalema|Master KG ft. Nomcebo Zikode|2019|5vUr2sCt1oat7C2OqBtIKELg26os2djezhj87
Love Nwantiti (ah ah ah)|CKay|2019|65Hh9X2Ix_b3kGP7nesw0TfQ1vd2skhu62tvo|e
Yo Pe|Innoss'B|2019|5vJOkulZTBDCu33u_KcQcJIA20wh778i6139s
Essence|Wizkid ft. Tems|2020|5vs9y6c38zmr4InHNVem3LVA3gp0y039hn0d7
Free Mind|Tems|2020|65I3YQnZYPUjjQwqPzG4dkdwq0pjyu97rtpq
Peru|Fireboy DML|2021|65CsK6IY-gex7DjNH1icPPpwae8r4y3ftuco|e
Ameno Amapiano Remix|Goya Menor & Nektunez|2022|65TvBcyWlhk4gNf9v68XD14w3277ypeffgyon|e
Buga (Lo Lo Lo)|Kizz Daniel & Tekno|2022|5vE5BN2jGZsYI5sUKx6o67dQ1nxyoj50wc9f5
Calm Down|Rema|2022|5vPH47HcAFkctR0S2G7_2ZkA1fkt6npr71u4m
KU LO SA|Oxlade|2022|5ven_-5RM-LnjYn4CcJXhgKQ1znlgc34we4sy
Last Last|Burna Boy|2022|5vQsAPi__2JSlww4YcIRQ8Cgllcjfbda8qjp
People|Libianca|2022|5v6-nc54TT9Tmh6Ton1vHfkQ20j5t8wz54qay
Rush|Ayra Starr|2022|65-UXrL8WDrlxEi_48-gsP4g93luly4zj6yt
soso|Omah Lay|2022|65M35ioDVUGy9O3CGYWn_qjg3oava5kqfqq2j
Soweto|Victony & Tempoe|2022|65cFe5BB2XyKPej24MNg1gmAhxxk1hyvhej1|e
Tanzania|Uncle Waffles & Tony Duardo ft. Sino Msolo and Boibizza|2022|65w0xayyg87MvUIuuAkrHKjA1mmmgfg41z2s5
Terminator|Asake|2022|65VzXAAizLmf05SQWFqH7HOgyo3sgtzg0fvu
City Boys|Burna Boy|2023|659qn9xRsRSGwJdssq0k0QYQ26e1v5ejmieuq|e
Lonely At The Top|Asake|2023|65r3n98-dXWs3A3rXG7fqneg390ugtwq8msxd
Mnike|Tyler ICU & Tumelo.za|2023|65KUjDtVSmBaN-b_BrC1WLRg12luyzert4n90
Unavailable|Davido ft. Musa Keys|2023|5vr19RgKcaNnfgyW37-mMvRA1kv56oricvyha|e
Water|Tyla|2023|5vmmLmiJCA_u0kEcx5PEVFzwxswd8l99fcqp
Commas|Ayra Starr|2024|65riMMTsBr3jXOxA_y2y2JyAdadfmdclywgi
Love Me JeJe|Tems|2024|5vVU8gFmd3gSex-jDf7ewZJg3b36xsp0rcuok
PUSH 2 START|Tyla|2024|654OKeDAY-CVMf8V5U1zJGPA11yr8lxvaohgi
Shake It To The Max (FLY)|MOLIY & Silent Addy|2024|5vrqNcnpe_N4yAfW-IpyGgWw17b7d22z4hjiz
Baby (Is it a Crime)|Rema|2025|65hJSPp3NlAIVYV025S_nhWA1q5cy8fyphejb
CHANEL|Tyla|2025|65efKaZKZUyE3H5prRp00nnA3jmp9ili4qe9y|e
Kai!|Olamide & Wizkid|2025|65gT92uxfTsg8HqTe-yPgO0A2u3d13z4vxpcm|e
Laho|Shallipopi|2025|5vsbTTIrKhPFBH2E9A-XIwbg25ccvfynt7m2m|e
With You|Davido ft. Omah Lay|2025|5vVm_g26I2vEwFrmhfbTukUA3t5584yfsntvt
Jogodo|Wizkid & Asake|2026|65gkJ6qgASKPKh1_TcWLeqFg1r5hcxwlcvfrz
Oh No|Rema|2026|5vEodykdXgTxuUzggRl81deQatr7w6285d23
SHE DID IT AGAIN|Tyla ft. Zara Larsson|2026|5vWB-Z23kgKwTv-KKxIXCS3giirwpwbe5ih
SLICK|Victony|2026|5vrKQmpad-X_4yrY5uZ7Of2A1vlh7oco079lw|e
#Reggae en dancehall
Israelites|Desmond Dekker|1968|65SsGQ_LC3LnlwpATG0zTLRA35iapwi4vprg5
You Can Get It If You Really Want|Jimmy Cliff|1970|5vjXtE4kDGxS7L-HvGqggowAf6g5mmkhnea5
The Harder They Come|Jimmy Cliff|1972|5vcFUvcnAvQzzRCwfUHZJD3Q13jrb95xwro7g
Get Up, Stand Up|Bob Marley & The Wailers|1973|65BF55QuH9ZDhgOBji-gzMqgvchxczeib8fm
I Shot the Sheriff|Bob Marley & The Wailers|1973|5vbmoFqjcMrX1nB5GegvruZQ2ue8kbh9b0p02
No Woman, No Cry|Bob Marley & The Wailers|1974|65wHIXycL_j5aryVpsQkZNaQ129n25wiyf6wh
Jamming|Bob Marley & The Wailers|1977|5vBEC38ZOxqo0YOaO3IfPHGw2i7tj9dmrq1ct
One Love / People Get Ready|Bob Marley & The Wailers|1977|65avTUXzq4m9-WclGYMi5-6A3sk49skpi5vem
Three Little Birds|Bob Marley & The Wailers|1977|5vimhymkCRuNX0hwCBiO3bdgvh4aidua524c
Is This Love|Bob Marley & The Wailers|1978|65JOfQeS4vNw4DHlmvCvk_-A3dng0hc7gmm1h
Now That We Found Love|Third World|1978|65xqnQMSlZs3LlKEyf1o-kWQ33xafjmu7w6v1
Could You Be Loved|Bob Marley & The Wailers|1980|5vgvyZjtHtwqZGQh2QfmoS2A32plhduaw4xpg
Redemption Song|Bob Marley & The Wailers|1980|65mY0MnIFzSmOY-clBOWZv7A2xjvkiah96h9d
Electric Avenue|Eddy Grant|1982|65DSVRMmDX7gRCI93pfciSDQ1molfz16y8wjs
Pass the Dutchie|Musical Youth|1982|65pPEL8NQdH-KOOKbo56riqw34hhf7w0e1enu
Buffalo Soldier|Bob Marley & The Wailers|1983|65JeCb0j4eYxXFBmRzWfyqDwwiqkln4q5ixt
Red Red Wine|UB40|1983|65YFkfY1vNe2W6-rL3gQmMzwgtnvhx53jcb4
Reggae Night|Jimmy Cliff|1983|65Q34zTUUxrHkBhKAuXkDlGQ32mvwhp6wd5u4
Bad Boys|Inner Circle|1987|5vU-rH4QUXgCpb4yPvGp-ghw157osd3v8xpnc
Gimme Hope Jo'anna|Eddy Grant|1988|65-fTSl7kSsMfBFjPMWJT67Ap8duo0t68uz7
Kingston Town|UB40|1989|5v5khuAEiqhBc5dm8nKL2NUQ34j84u8kpw32h
Close to You|Maxi Priest|1990|5vN4IIiq9qKa_kx1wuSVPSAA2erzyydx7vw5i
Informer|Snow|1992|65wGl6ccTVKbrU5j7ZfORhBwe4b2uzkpx62u
Sweat (A La La La La Long)|Inner Circle|1992|65aS9r7pBLH5DObjF3dDiJBw3npi5n8cmysai
(I Can't Help) Falling in Love With You|UB40|1993|5vIR1Zv9VNOL3xvMPSj8MHgg38am8ld842157
Oh Carolina|Shaggy|1993|5vk0NUOq8TMsvKNQ5C1ZC-2w3bh6ey5g8x0jc
Baby, I Love Your Way|Big Mountain|1994|5v0WxOsvMTNdlIcSWYnpmBdw1w8h2c68zfscy
Here Comes the Hotstepper|Ini Kamoze|1994|5vpJelKyyU2pBS-iEqnBSr-Q1q21d4byltf3c
You Don't Love Me (No, No, No)|Dawn Penn|1994|5vnVE1HzgjHE-uKVfINCLE9A2ks2w1kwnkcai
Boombastic|Shaggy|1995|5vZOoLB2PLKpvhvaW6VypQag3j6zqmno5hywl
Shy Guy|Diana King|1995|65K7dIGsQLNBdietqXXTLxwQucsuuak8jggz
Who Am I (Sim Simma)|Beenie Man|1997|657kLnK6WaxOpJNQPrGG6klw3gntqukpi7h0w
Angel|Shaggy ft. Rayvon|2000|65QC26oI9rY_hdCMbjxmJQDQ344qo9h68vmyy
It Wasn't Me|Shaggy ft. Ricardo Ducent|2000|65nmbT_sOV7ayWjmFhiqTkmA10he6gd13jlc6
Gimme the Light|Sean Paul|2002|65mt36h--aNGBqHFauNTg3XQvh0n84shsfng|e
Pon de River, Pon de Bank|Elephant Man|2003|65rj7mr-mzMAKg3KtC3bZErg3w2g9w4ago0bn
Turn Me On|Kevin Lyttle|2003|5v8GIEUvHXb2iltw2PhWarBw35jjyufhmh1y6
Temperature|Sean Paul|2005|657Z4yBPulMpTO6iorMUJ0zQiia3g11c1mio
We Be Burnin'|Sean Paul|2005|650jc7azA6H7UtOe30TWSr5A7ns8gtbpq6nc
Welcome to Jamrock|Damian "Jr. Gong" Marley|2005|65_1P3z2nfC9Of_5CI0Fc35g29skwn9501f42
She Doesn't Mind|Sean Paul|2011|65_zsFSoJplr-606pnco2tug2sw2lm2jqcw2z
Rude|MAGIC!|2013|65kG67e6d1w1k4itWy42fzKQ3rfk5emu2yx5y
Watch Out for This (Bumaye)|Major Lazer ft. Busy Signal, The Flexican & FS Green|2013|65fVu3Pjei8WOeZyMqBDvoEwm29z7is6lkgi
Cheerleader (Felix Jaehn Remix)|OMI ft. Nicky Jam|2014|3hwzH2K8yYfFXbGK95QjgvQQ843t6i4xj7eg
Lean On|Major Lazer ft. MØ & DJ Snake|2015|65Nd_GHe67VZ36L4YUVeT0Rg1ebk7ymjqbk71
Light It Up|Major Lazer ft. Nyla|2015|65YPK2TKP-Gf_WieMS5cOvag2y1l4jj18445i
Cold Water|Major Lazer ft. Justin Bieber & MØ|2016|5v8JcHAlXx4Rg-oMwvUFCP6w2nvs3g7cmtik6
Fever|Vybz Kartel|2016|65gDacD8UFuhr0JdlhNhb-Qg31lrm6d0915fw|e
No Lie|Sean Paul ft. Dua Lipa|2016|5vvN-AN3SMryUbEXF3nU5HDw2us1otwuht9tz
Toast|Koffee|2018|5vChSGZxu8P4__ZauNowVyGw1ffnv3xt6n5n5
Go Down Deh|Spice ft. Sean Paul & Shaggy|2021|5vaSAn9sG-XVQU7M68Vdyl-w1un5vlfetmtiz
#K-pop
Gee|Girls' Generation|2009|65OwjNUypej0frC8TxylOrPgj35bsaoz3nii
FANTASTIC BABY|BIGBANG|2012|5vzbsSI9Ytmb6cPSAf8tJj0A3tlurh3qblglv
Gangnam Style|PSY|2012|65fldPJ-oKdRLhCmA6KgMx-g1vwp7gcchmlcv
TT|TWICE|2016|65R0bSAtszihJ7CilLetgXmgo1e8umcu7gj2
DDU-DU DDU-DU|BLACKPINK|2018|65VR4ayphHZzCcPzKXrjYFuA18g9jr2hm3h7c
FAKE LOVE|BTS|2018|65g28PPPuNpw5ed1yH4tN9Ygaomrljaixxab
SOLO|JENNIE|2018|65uxA3In-4QE3-6ZLVVhINNQjp4msosgbo27
What is Love?|TWICE|2018|5vESniuS1Zw7-SQpgqoBLLlQg0b1vulvz3d1
Boy With Luv|BTS ft. Halsey|2019|5vC42E5VJzriEMblka9glylA3fhcmetgaumji
Kill This Love|BLACKPINK|2019|65ItGSXzY4TLrGOHGVsneNXg39j6j6bk1ywrn
Dynamite|BTS|2020|65o6CmtUcVuHIa_yHkJjTZzQ1ivykdanfb18t
God's Menu|Stray Kids|2020|5vqGe1E7CHo5DpsTUP6-3BTg3k1spjtsbph7w
How You Like That|BLACKPINK|2020|5vj7KxoiSYlJCC-AImq_qdyQ1z9e5p93lozud
WANNABE|ITZY|2020|65rDtO1u7bWKOd0fOuJg1rsw1doyo6cg19llc
Butter|BTS|2021|5vgMhGFe-3tTjYGCJs94AzWA2fczn55ib0urp
MONEY|LISA|2021|65fq7RUEq0B3z8l-DRtV1p4g1id7mlc7uw3wh|e
ANTIFRAGILE|LE SSERAFIM|2022|5vnFszy_bAHPVhxKxGW84rew3kysrbdpumk7r
Ditto|NewJeans|2022|5vhXJmWtNfzl1DxZrktptLRghlsslqt4gt12
Hype Boy|NewJeans|2022|5vhfMImek8NeJHQt9X_C01Ug2ze1bj4yt379f
Pink Venom|BLACKPINK|2022|5vrbFfQJ7Bp07giZRXxW9reQ2e92fpehvyepq
That That|PSY|2022|5v8h9cYppqgPNU_Cef23cwrg2g5l72ejoyugr
Cupid|FIFTY FIFTY|2023|5vdHOVUAqVWdiTN3GpeQk1_gpxkptumkktif
Seven|Jung Kook & Latto|2023|3i_8ABzs06nyEtuGGNoWuHQA1snr8gkan78py|e
Standing Next to You|Jung Kook|2023|65F-REP8ysN-mufsJ2Usi7fAc8ppxekg3ud1
Super Shy|NewJeans|2023|65oAxHkDu-xmn8i9h3lQi1Egvoroajxv20jz
APT.|ROSÉ & Bruno Mars|2024|65ehU48_QaousPJI62cS7gQw1mt5brlfnxdsj
Magnetic|ILLIT|2024|5v6H5nlUraL2XVYh_So-3f3w2dkoiy09cshpa
ROCKSTAR|LISA|2024|5v4aDitKo_FVZUNYNCwMdSNQ3cgcltqgg7hb|e
Supernova|aespa|2024|5vZ9RhQJ220ZzfYwUkCqfhjw39u3eesdlckzq
Touch|KATSEYE|2024|5vnx2GMghCulAQfR87xbezYg1enpcf8eo5frs
toxic till the end|ROSÉ|2024|5vRRVJ2N3X2tQPPViKDJ0bmA3qzgvxtx002xq
Whiplash|aespa|2024|65fRuhXhn7BBHlA2HkN5q9EA3g5y1z2hhsf88
Who|Jimin|2024|654EwuxaC3kx1lC4iDWyWB9wh86i1ddbe0ve
Gabriela|KATSEYE|2025|65wzpE7ysvPwMCyd0rqhceXg3ix6fp66ya74z
Gnarly|KATSEYE|2025|5vOCHoWRI6H5rWU3xRAX5c1A37c529d2n2enh|e
Golden|HUNTR/X|2025|65Sp2hxAlvj0VKO8iDxFykUQn8x7rq4s4jll
How It's Done|HUNTR/X|2025|5vIIalyiVORta96-vL1LBmAg2z5hyh45sfk56
JUMP|BLACKPINK|2025|5vwOUiO7FpvRBWc3ikpQ7psQ30l1e6vfvm8qp
like JENNIE|JENNIE|2025|5vZaNfRgmDL3SMKzzqistyyQn7a8qhariu2u|e
Soda Pop|Saja Boys|2025|5vSIoNxxWqxYDonjKjw1LLig1szmg48a5oehy
Your Idol|Saja Boys|2025|5v2Ode5LQpJCXxs-ilwtSyBAjy03tqex1wpa
Animal|KATSEYE|2026|5vQblMyb2kv7OrLEDOp0v8Gw355k5jipxkxy1
Hooligan|BTS|2026|5vnFE3dR0k2HSCjNxsQ81GOQ21yberfafcdz4
LEMONADE|aespa|2026|65KVA5qkL9tw17rM8QdvJhQg10g5r4tn3f94r
PINKY UP|KATSEYE|2026|5vlH4lTBci59tNMIYOmnN0aw2lei1qcbfm80a|e
SaWaDiKa|LISA|2026|5v3dHBkHTat12YP9b1Q-xm-Q3h3e5vgiamufh|e
SWIM|BTS|2026|5v586zicsj9wjL2_-HS-UTZQpvur07zq7on9
#Country
I Walk the Line|Johnny Cash|1956|3hcZgR50f_i89eiOhlHuBvdw33w7lv92glnih
Ring of Fire|Johnny Cash|1963|5vLBJolP1rs3zVVm2RvYwIdQ3rhgibnjgf8qo
Take Me Home, Country Roads|John Denver|1971|5v7c3IuJnAH1v8B9-FhbjgQg349ro5ufrwqy5
Jolene|Dolly Parton|1973|65_L-2-lKTG7jyUH_q9Rg4kg2a7l6vctm2ymi
Annie's Song|John Denver|1974|5v6HzBq84YSc268f-VgIQj-Qnyx9mlip3ou1
The Gambler|Kenny Rogers|1978|5vFpJl0GzmeUdzd6JTzCe9YA1ige0e95jozn9
9 to 5|Dolly Parton|1980|5vPfVRP9FDPRTjQeGYtoBGBQ2iwxy23ue3g8u
On the Road Again|Willie Nelson|1980|5vWpuEVyIAmw5sLYFJelXsHw1s01ffkqzn2hx
Islands In the Stream|Dolly Parton & Kenny Rogers|1983|5vOvQS-e298AS9UDnlv0LZ3w2hkmm841sqbf7
Achy Breaky Heart|Billy Ray Cyrus|1992|65Xux38xo-Lzd2j2T4dQt8tw2s344xrueg46f
Hurt|Johnny Cash|2002|65BWD5gkeAsELRUj19RY7QcA5cc0nwmiwmy6
Need You Now|Lady A|2009|5v7oZwF72OVSfSt9crg33RvA116bk3rybjxts
Calm After the Storm|The Common Linnets, Ilse DeLange & Waylon|2014|5vK2ZLBtTTNsX7rwShNIUAhwb2olivp33ugo
Tennessee Whiskey|Chris Stapleton|2015|5vdrPg0lTnz4VazX6AhClluA37gt87dbqvu1n
Something in the Orange|Zach Bryan|2022|65MrPx5TP5J4NwEYn6oOTHBw3c15cdrkza8kj
Stick Season|Noah Kahan|2022|65u_5QfFvT7SD-BnfP-sYeyw3svxef4e0oexs
Austin (Boots Stop Workin')|Dasha|2023|5v9ooM8V3SUSTnWeWDpnFIXw1hpi7ye8uyiv6|e
Fast Car|Luke Combs|2023|650uAvi7DyMiQExpLI7-JXUwppnwp9wujeoo
I Remember Everything|Zach Bryan ft. Kacey Musgraves|2023|65Y0Wmrnu_PU_CIWeVRi5B5g3abj73rumpe8z
Last Night|Morgan Wallen|2023|5vO7xOSVSWSVxbRuVAYSGJMA1p36sacu41zxs|e
A Bar Song (Tipsy)|Shaboozey|2024|65z9gfXnlGZG17Lk7w7hDkNAxyb9lh4ekflo|e
Good News|Shaboozey|2024|5v12cURbd12Mf0rqJDWVQBSQp2kb3pyy5k3z
I Had Some Help|Post Malone ft. Morgan Wallen|2024|65CCz902f_fxp88ZqiYM5lNQfk5tyjau8sxi|e
TEXAS HOLD 'EM|Beyoncé|2024|653pJ7xRJeUj-1ONs7H7grtw20wsaa4c3c8ik|e
Choosin' Texas|Ella Langley|2025|5vOElMtPngHbQLhIxHjLVTkAway8qfu6zlts
Kingdom of Fear|Cameron Whitcomb|2026|5v9I14jlfU6Ut3AMl77gQraQ33z2zieoxdt1g
#Film en musical
Summer Nights|John Travolta & Olivia Newton-John|1978|65G5ISbss6mb-3lcv6lbM-Qg3vafyrrqqhla5
You're the One That I Want|John Travolta & Olivia Newton-John|1978|658Mk6_yMPp_bRtjfrzALWLA15w94upojej8o
Chariots of Fire|Vangelis|1981|65sq-FNZOY1K40VMeuRz8BFA31l3m1cremqy0
Footloose|Kenny Loggins|1984|651xuJhEDD7iuX2TVRjCB8HA33itbegu7uvoo
Ghostbusters|Ray Parker Jr.|1984|5vtIVhF6fiKryjHrnmMEwcFw13z3980dl3ukv
Summer of '69|Bryan Adams|1984|5vpz6ya9sCkPMKxtCjFw-odg302dmbe0yk6p0
Burning Heart|Survivor|1985|65iVxXSRob7nOcSm5dmU8GMw1rai5947ddbva
The Power of Love|Huey Lewis & The News|1985|65HSOS1PBoFQCNqRsXfbQV6Qewsoqx6jduxg
Danger Zone|Kenny Loggins|1986|5vTfLxURGwTV2otCmVLyee-A2ir0gr79sl4je
Take My Breath Away|Berlin|1986|65Ldiw3cgEe_kujdDXwfTZiA17bh2b23bfv5w
(I've Had) The Time of My Life|Bill Medley & Jennifer Warnes|1987|65iSUoy-p8rQr_7NELbjJhAQ32xr3w0yynkuu
La Bamba|Los Lobos|1987|5vJsS59irj6FE8rFk52fI9iw480gkfgy32ym
Under the Sea|Samuel E. Wright|1989|5vbVbxTm65vMvzX8wJUZiyFA2of7v76pvq03s
(Everything I Do) I Do It for You|Bryan Adams|1991|5v0Mn2eVr2oNPqcsqXFErsMwsy4pfn3gdtnf
Beauty and the Beast|Peabo Bryson & Céline Dion|1991|5v0ZnO4Z3R_QRFTQDKeioC4A2ae0ydnrwrr25
Can You Feel the Love Tonight|Elton John|1994|5v16dgiXRcucL3KqC1VPZbXA1a3s52cv1y8ti
Circle of Life|Elton John|1994|65UnuEJCJVfkXfiop6Geo3aAz5u3go83bvf2
Hakuna Matata|Nathan Lane|1994|658CvG_I2wRR08biwAgsnsoQ1mcxf9x9p95nb
Kiss from a Rose|Seal|1994|5vbwfjFhETOT6mL7W8qv_iugnpjndan75ekn
You've Got a Friend in Me|Randy Newman|1995|5vdDN94jtR2y4_RitBWSEsiQdn3n4a6udsz9
Time|Hans Zimmer|2010|654B2koqdffr-ZcT1J4X78Vw27rvza300glkw
Let It Go|Idina Menzel|2013|65zblISZyaj3Idl7PrSBL0mw13us2f3g9ocyg
My Shot|Lin-Manuel Miranda|2015|5vDJxXjfO5ioNCFg3atHUFRg1jps64n0o8ar7
City of Stars|Ryan Gosling|2016|5vIMeJuZg8LLHx3cSWToTCUA261uxwmiev3yx
How Far I'll Go|Auli'i Cravalho|2016|5v8IOfTmHjqBmJWZ7nNEVONQ3hr8cgxadhprb
The Greatest Show|Hugh Jackman|2017|65WlRXz7i2tLZRmjtcUZNYdA3dm2cx7kq3xi3
This Is Me|Keala Settle & The Greatest Showman Ensemble|2017|65Y0ZbQjWpi7RuU2t8yQ8nVg3635wrianvn91
We Don't Talk About Bruno|Carolina Gaitán - La Gaita|2021|65UHYji5Zc4rzDJJ95eJw1_Q1cdi4oveoq606
I'm Just Ken|Ryan Gosling|2023|5vhY7LmFp23SaBPBWGZxDwAAogo2pr0x3fea
Defying Gravity|Cynthia Erivo ft. Ariana Grande|2024|65-IRnSu83Aw5IXkllg71poQ1c30x19nqupo1
#Kerst
White Christmas|Bing Crosby|1942|5vXd4baAGAktBC3Kao648PHQ27lwsah2iu8cq
The Christmas Song|Nat King Cole|1946|5via_8AAYC-0F1XxJaf8DQNA3842d859qc36d
Jingle Bell Rock|Bobby Helms|1957|5vApw0qX3TSX0gaX0Iwhw2QQ2cfl7zhncrnaq
Rockin' Around the Christmas Tree|Brenda Lee|1958|65QmRlhbCC6OPJ74eD9-K52g2uxd3j52y2byq
Let It Snow! Let It Snow! Let It Snow!|Dean Martin|1959|65-Uxvgx1d4EP7TTN1pFEJ4Q1eall5zlt1yfr
It's the Most Wonderful Time of the Year|Andy Williams|1963|5vXn0JEhznAr9pO8jiRdey8g33l4c4hrspi97
Feliz Navidad|José Feliciano|1970|5v89C6WxDTXJwdCMmVQS4P-A1yylmxlm6a0nm
Happy Xmas (War Is Over)|John Lennon|1971|65pHn-1WpEuPLDyCd45pAa4Q2v9699np1u1uy
I Wish It Could Be Christmas Everyday|Wizzard|1973|5vuZnS8k2LNNKmSGnAhF8ggg1jao1dc5m2xwc
Merry Xmas Everybody|Slade|1973|65M0pdO3b1xGQ01ti6ArR3Tw3dwjmgtauje98
Step Into Christmas|Elton John|1973|5vjzClYwgak4gAWuY_G1vcFg2ckyidx12koag
Eenzame Kerst|André Hazes|1976|65qBoq66SaQWVjnApjP3fA-w2xxusyr3h6vny
Mary's Boy Child / Oh My Lord|Boney M.|1978|65IQ8PATT0vlBDDQ4gsXVQ6Qmf2eznpklwt5
Wonderful Christmastime|Paul McCartney|1979|65V4dn-FQUoB57hp9QvRy7uAnlof9pop58rx
Do They Know It's Christmas?|Band Aid|1984|65xnFAlEUVrpDpigJXhL0d2Q1zodcpbgvi5gg
Last Christmas|Wham!|1984|65Ral_cLXzthF3a8GwvJEN6wdfmqsbfkvrvk
Thank God It's Christmas|Queen|1984|65yfWruRaZS9bktq7uzf-RwQhtswgkesy5c8
Merry Christmas Everyone|Shakin' Stevens|1985|5vFqGYaOFIG19TslWlY-YncQ2p6pr35qadj9m
Driving Home for Christmas|Chris Rea|1986|65LyDOVszEP8YclDk4-XaxqA2m3l323h5js3g
Christmas in Hollis|Run-DMC|1987|5vALw95orp_v5j3N_p0nsxKg2o60onc2yh0go
Fairytale of New York|The Pogues ft. Kirsty MacColl|1987|5vpri-qjQP6CZjsq2g80ZaCg34nlwzp64ffk7
All I Want for Christmas Is You|Mariah Carey|1994|5v35NJHWWmuy3rA5rTs9YkOA29zw7j8o4z7ix
Wonderful Dream (Holidays Are Coming)|Melanie Thornton|2001|5veJbHSjfBOWuUGcAVAyTC-g1tx0t3ofaov2l
Christmas Lights|Coldplay|2010|5v-bDgaCnI7xB-V2wqllbzPQ2gnfi7rclczng
It's Beginning to Look a Lot Like Christmas|Michael Bublé|2011|5v_5VqM2pgk1rzPzFS-7RS_g6lr0c0kumfr4
Mistletoe|Justin Bieber|2011|657-kXlWpwGBjjuhWvVZoPHgug68qz6ssi9s
One More Sleep|Leona Lewis|2013|5veyJG8wmPaX8WToMhVkGBzg1yuck7qwdhuue
Underneath the Tree|Kelly Clarkson|2013|65Iz-X7e4s0b-bIvzQ1-XgPA1dkct9e6uhl5x
Santa Tell Me|Ariana Grande|2014|65a9IdZJmOWSorfvGkJnTOgAcj49oqox9mja
Snowman|Sia|2017|5vLkxD--_GTqT_0hQVEemmng2eoq1m0v41lpm
Merry Christmas|Ed Sheeran & Elton John|2021|65tGqjEVSeKkR3X6KGkFJaaQ2ma9h2uqy2qe8
`;
