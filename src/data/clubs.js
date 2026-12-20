/**
 * Squad data: club -> decade -> players.
 *
 * Each row is [name, position, rating]. Ratings are editorial estimates of a
 * player's level during that decade at that club, not official data.
 * Positions: GK, CB, LB, RB, CDM, CM, CAM, LW, RW, ST.
 *
 * To add a squad, add a decade under a club (or add a new club). The shape is
 * validated by tests/data.test.js.
 */
const RAW_CLUBS = {
RMA:{name:"Real Madrid",d:{
 1990:[["Bodo Illgner","GK",84],["Fernando Hierro","CB",89],["Roberto Carlos","LB",92],["Raúl","ST",90]],
 2000:[["Iker Casillas","GK",93],["Luís Figo","RW",93],["Zinedine Zidane","CAM",96],["Ronaldo Nazário","ST",94]],
 2010:[["Sergio Ramos","CB",92],["Marcelo","LB",89],["Casemiro","CDM",90],["Toni Kroos","CM",92],["Luka Modrić","CM",93],["Karim Benzema","ST",93],["Cristiano Ronaldo","LW",99]],
 2020:[["Thibaut Courtois","GK",92],["Antonio Rüdiger","CB",87],["Jude Bellingham","CAM",91],["Vinícius Júnior","LW",92]]}},
FCB:{name:"Barcelona",d:{
 1990:[["Andoni Zubizarreta","GK",84],["Ronald Koeman","CB",86],["Pep Guardiola","CDM",87],["Hristo Stoichkov","LW",91],["Romário","ST",93]],
 2000:[["Víctor Valdés","GK",86],["Carles Puyol","CB",91],["Xavi","CM",94],["Ronaldinho","LW",96],["Samuel Eto'o","ST",91]],
 2010:[["Dani Alves","RB",90],["Gerard Piqué","CB",89],["Sergio Busquets","CDM",92],["Andrés Iniesta","CM",95],["Luis Suárez","ST",92],["Lionel Messi","RW",99]],
 2020:[["Marc-André ter Stegen","GK",88],["Ronald Araújo","CB",86],["Pedri","CM",89],["Robert Lewandowski","ST",90],["Lamine Yamal","RW",91]]}},
MUN:{name:"Manchester United",d:{
 1990:[["Peter Schmeichel","GK",93],["Roy Keane","CDM",91],["Ryan Giggs","LW",90],["David Beckham","RW",89],["Eric Cantona","ST",92]],
 2000:[["Edwin van der Sar","GK",90],["Rio Ferdinand","CB",91],["Paul Scholes","CM",91],["Cristiano Ronaldo","RW",97],["Wayne Rooney","ST",91]],
 2010:[["David de Gea","GK",90],["Nemanja Vidić","CB",90],["Patrice Evra","LB",87],["Paul Pogba","CM",87],["Robin van Persie","ST",90]],
 2020:[["Lisandro Martínez","CB",85],["Casemiro","CDM",87],["Bruno Fernandes","CAM",88],["Marcus Rashford","LW",84]]}},
LIV:{name:"Liverpool",d:{
 1990:[["David James","GK",77],["Jamie Redknapp","CM",82],["Steve McManaman","RW",86],["Robbie Fowler","ST",87],["Michael Owen","ST",88]],
 2000:[["Pepe Reina","GK",86],["Jamie Carragher","CB",87],["Xabi Alonso","CDM",89],["Steven Gerrard","CM",93],["Fernando Torres","ST",92]],
 2010:[["Alisson","GK",92],["Virgil van Dijk","CB",94],["Trent Alexander-Arnold","RB",89],["Sadio Mané","LW",91],["Mohamed Salah","RW",94]],
 2020:[["Alisson","GK",90],["Virgil van Dijk","CB",90],["Trent Alexander-Arnold","RB",88],["Andy Robertson","LB",85],["Mohamed Salah","RW",92]]}},
ARS:{name:"Arsenal",d:{
 1990:[["David Seaman","GK",88],["Tony Adams","CB",88],["Patrick Vieira","CDM",89],["Dennis Bergkamp","CAM",93],["Ian Wright","ST",88]],
 2000:[["Jens Lehmann","GK",84],["Sol Campbell","CB",88],["Ashley Cole","LB",88],["Patrick Vieira","CDM",92],["Robert Pirès","LW",90],["Thierry Henry","ST",97]],
 2010:[["Petr Čech","GK",87],["Cesc Fàbregas","CM",90],["Mesut Özil","CAM",90],["Alexis Sánchez","LW",89],["Pierre-Emerick Aubameyang","ST",88]],
 2020:[["David Raya","GK",87],["William Saliba","CB",91],["Declan Rice","CDM",89],["Martin Ødegaard","CAM",90],["Bukayo Saka","RW",90]]}},
CHE:{name:"Chelsea",d:{
 1990:[["Ed de Goey","GK",83],["Frank Leboeuf","CB",84],["Marcel Desailly","CB",89],["Gianfranco Zola","CAM",90],["Gianluca Vialli","ST",84]],
 2000:[["Petr Čech","GK",94],["John Terry","CB",92],["Claude Makélélé","CDM",89],["Frank Lampard","CM",94],["Arjen Robben","RW",89],["Didier Drogba","ST",92]],
 2010:[["Thibaut Courtois","GK",91],["César Azpilicueta","RB",85],["N'Golo Kanté","CDM",93],["Eden Hazard","LW",94],["Diego Costa","ST",87]],
 2020:[["Édouard Mendy","GK",84],["Reece James","RB",86],["Enzo Fernández","CM",85],["Cole Palmer","RW",88]]}},
MCI:{name:"Manchester City",d:{
 2000:[["Joe Hart","GK",80],["Richard Dunne","CB",79],["Stephen Ireland","CAM",78],["Robinho","LW",85]],
 2010:[["Ederson","GK",90],["Vincent Kompany","CB",91],["Fernandinho","CDM",88],["David Silva","CAM",93],["Kevin De Bruyne","CAM",94],["Sergio Agüero","ST",94]],
 2020:[["Ederson","GK",89],["Rúben Dias","CB",91],["Rodri","CDM",94],["Kevin De Bruyne","CAM",91],["Phil Foden","RW",89],["Erling Haaland","ST",96]]}},
BAY:{name:"Bayern Munich",d:{
 1990:[["Oliver Kahn","GK",92],["Lothar Matthäus","CB",88],["Stefan Effenberg","CM",87],["Giovane Élber","ST",87]],
 2000:[["Oliver Kahn","GK",91],["Philipp Lahm","RB",88],["Michael Ballack","CM",90],["Franck Ribéry","LW",91],["Luca Toni","ST",86]],
 2010:[["Manuel Neuer","GK",97],["Philipp Lahm","RB",92],["Jérôme Boateng","CB",88],["Thiago Alcântara","CM",88],["Thomas Müller","CAM",89],["Arjen Robben","RW",92],["Robert Lewandowski","ST",96]],
 2020:[["Manuel Neuer","GK",89],["Alphonso Davies","LB",86],["Joshua Kimmich","CDM",90],["Jamal Musiala","CAM",90],["Michael Olise","RW",88],["Harry Kane","ST",93]]}},
JUV:{name:"Juventus",d:{
 1990:[["Angelo Peruzzi","GK",86],["Ciro Ferrara","CB",86],["Zinedine Zidane","CAM",93],["Alessandro Del Piero","CAM",93]],
 2000:[["Gianluigi Buffon","GK",96],["Fabio Cannavaro","CB",92],["Pavel Nedvěd","CM",91],["Alessandro Del Piero","CAM",90],["David Trezeguet","ST",90]],
 2010:[["Gianluigi Buffon","GK",91],["Giorgio Chiellini","CB",90],["Andrea Pirlo","CM",93],["Paul Pogba","CM",89],["Paulo Dybala","CAM",88],["Cristiano Ronaldo","ST",96]],
 2020:[["Wojciech Szczęsny","GK",85],["Gleison Bremer","CB",87],["Federico Chiesa","RW",85],["Dušan Vlahović","ST",85]]}},
MIL:{name:"AC Milan",d:{
 1990:[["Sebastiano Rossi","GK",83],["Franco Baresi","CB",93],["Paolo Maldini","LB",95],["Demetrio Albertini","CM",88],["George Weah","ST",91],["Marco van Basten","ST",93]],
 2000:[["Dida","GK",87],["Alessandro Nesta","CB",94],["Paolo Maldini","LB",92],["Andrea Pirlo","CM",93],["Kaká","CAM",95],["Andriy Shevchenko","ST",94]],
 2010:[["Gianluigi Donnarumma","GK",87],["Thiago Silva","CB",91],["Kaká","CAM",86],["Zlatan Ibrahimović","ST",93]],
 2020:[["Mike Maignan","GK",90],["Theo Hernández","LB",88],["Tijjani Reijnders","CM",85],["Rafael Leão","LW",87]]}},
INT:{name:"Inter Milan",d:{
 1990:[["Gianluca Pagliuca","GK",87],["Javier Zanetti","RB",86],["Diego Simeone","CM",86],["Youri Djorkaeff","CAM",88],["Ronaldo Nazário","ST",97]],
 2000:[["Júlio César","GK",89],["Maicon","RB",90],["Walter Samuel","CB",90],["Esteban Cambiasso","CDM",88],["Wesley Sneijder","CAM",91],["Zlatan Ibrahimović","ST",93]],
 2010:[["Samir Handanović","GK",87],["Milan Škriniar","CB",87],["Radja Nainggolan","CM",86],["Diego Milito","ST",89],["Mauro Icardi","ST",88]],
 2020:[["Yann Sommer","GK",85],["Alessandro Bastoni","CB",89],["Nicolò Barella","CM",90],["Hakan Çalhanoğlu","CDM",88],["Lautaro Martínez","ST",91]]}},
PSG:{name:"Paris Saint-Germain",d:{
 1990:[["Bernard Lama","GK",83],["Raí","CAM",87],["David Ginola","LW",86],["George Weah","ST",90]],
 2010:[["Thiago Silva","CB",91],["Marco Verratti","CM",89],["Ángel Di María","RW",89],["Edinson Cavani","ST",90],["Neymar","LW",93],["Kylian Mbappé","ST",93],["Zlatan Ibrahimović","ST",94]],
 2020:[["Gianluigi Donnarumma","GK",89],["Achraf Hakimi","RB",88],["Marquinhos","CB",89],["Vitinha","CM",88],["Ousmane Dembélé","RW",92],["Kylian Mbappé","ST",95]]}},
ATM:{name:"Atlético Madrid",d:{
 1990:[["José Francisco Molina","GK",84],["Diego Simeone","CM",87],["Milinko Pantić","CAM",85],["Christian Vieri","ST",88]],
 2000:[["Leo Franco","GK",82],["Antonio López","LB",82],["Simão","RW",84],["Fernando Torres","ST",91]],
 2010:[["Jan Oblak","GK",93],["Juanfran","RB",85],["Diego Godín","CB",92],["Filipe Luís","LB",89],["Gabi","CDM",87],["Koke","CM",88],["Antoine Griezmann","CAM",93],["Diego Costa","ST",90],["Radamel Falcao","ST",91]],
 2020:[["Jan Oblak","GK",90],["José Giménez","CB",86],["Marcos Llorente","CM",86],["Rodrigo De Paul","CM",85],["Koke","CM",86],["João Félix","CAM",86],["Antoine Griezmann","CAM",89],["Luis Suárez","ST",86]]}},
BVB:{name:"Borussia Dortmund",d:{
 1990:[["Stefan Klos","GK",85],["Matthias Sammer","CB",93],["Jürgen Kohler","CB",89],["Andreas Möller","CAM",88],["Karl-Heinz Riedle","ST",87]],
 2000:[["Jens Lehmann","GK",87],["Christoph Metzelder","CB",85],["Sebastian Kehl","CDM",84],["Tomáš Rosický","CAM",87],["Márcio Amoroso","ST",87],["Jan Koller","ST",86]],
 2010:[["Roman Weidenfeller","GK",86],["Łukasz Piszczek","RB",88],["Mats Hummels","CB",91],["Marcel Schmelzer","LB",83],["Sven Bender","CDM",83],["İlkay Gündoğan","CM",88],["Shinji Kagawa","CAM",88],["Mario Götze","CAM",90],["Marco Reus","LW",91],["Jadon Sancho","RW",89],["Robert Lewandowski","ST",94],["Pierre-Emerick Aubameyang","ST",92]],
 2020:[["Gregor Kobel","GK",87],["Mats Hummels","CB",87],["Niklas Süle","CB",85],["Raphaël Guerreiro","LB",85],["Emre Can","CDM",84],["Jude Bellingham","CM",90],["Julian Brandt","CAM",85],["Jadon Sancho","RW",90],["Erling Haaland","ST",94]]}},
AJX:{name:"Ajax",d:{
 1990:[["Edwin van der Sar","GK",92],["Frank de Boer","CB",90],["Danny Blind","CB",87],["Edgar Davids","CM",91],["Clarence Seedorf","CM",89],["Jari Litmanen","CAM",93],["Marc Overmars","LW",90],["Finidi George","RW",86],["Patrick Kluivert","ST",90]],
 2000:[["Maarten Stekelenburg","GK",84],["Christian Chivu","CB",88],["Johnny Heitinga","CB",85],["Maxwell","LB",82],["Nigel de Jong","CDM",84],["Wesley Sneijder","CAM",87],["Rafael van der Vaart","CAM",88],["Luis Suárez","ST",88],["Klaas-Jan Huntelaar","ST",90],["Zlatan Ibrahimović","ST",88]],
 2010:[["Jasper Cillessen","GK",85],["Toby Alderweireld","CB",87],["Jan Vertonghen","CB",88],["Matthijs de Ligt","CB",88],["Daley Blind","LB",84],["Frenkie de Jong","CM",90],["Christian Eriksen","CAM",89],["Donny van de Beek","CM",85],["Hakim Ziyech","RW",87],["Dušan Tadić","LW",86]],
 2020:[["André Onana","GK",86],["Jurriën Timber","CB",87],["Edson Álvarez","CDM",84],["Ryan Gravenberch","CM",84],["Mohammed Kudus","CAM",86],["Steven Bergwijn","LW",83],["Dušan Tadić","LW",86],["Antony","RW",85],["Sébastien Haller","ST",86]]}},
POR:{name:"Porto",d:{
 1990:[["Vítor Baía","GK",90],["Jorge Costa","CB",85],["João Pinto","RW",85],["Sérgio Conceição","LW",84],["Mário Jardel","ST",91]],
 2000:[["Vítor Baía","GK",87],["Paulo Ferreira","RB",86],["Ricardo Carvalho","CB",91],["Pepe","CB",88],["Nuno Valente","LB",85],["Costinha","CDM",84],["Maniche","CM",87],["Deco","CAM",92],["Ricardo Quaresma","RW",87],["Benni McCarthy","ST",87],["Lisandro López","ST",87]],
 2010:[["Iker Casillas","GK",85],["Danilo","RB",86],["Eliaquim Mangala","CB",86],["Álex Sandro","LB",87],["Fernando","CDM",87],["João Moutinho","CM",87],["James Rodríguez","CAM",89],["Hulk","RW",91],["Yacine Brahimi","LW",85],["Radamel Falcao","ST",92],["Jackson Martínez","ST",90]],
 2020:[["Diogo Costa","GK",90],["Pepe","CB",85],["Wendell","LB",84],["Stephen Eustáquio","CM",84],["Otávio","CAM",85],["Luis Díaz","LW",89],["Mehdi Taremi","ST",87]]}},
BEN:{name:"Benfica",d:{
 2000:[["Maxi Pereira","RB",85],["Luisão","CB",86],["Petit","CDM",83],["Simão Sabrosa","RW",89],["Ángel Di María","RW",89],["Nuno Gomes","ST",86],["Óscar Cardozo","ST",87]],
 2010:[["Ederson","GK",86],["Nélson Semedo","RB",85],["Nicolás Otamendi","CB",88],["Rúben Dias","CB",87],["Fábio Coentrão","LB",87],["Nemanja Matić","CDM",87],["Pablo Aimar","CAM",88],["João Félix","CAM",88],["Ever Gaitán","RW",87],["Raúl Jiménez","ST",85]],
 2020:[["Odysseas Vlachodimos","GK",85],["António Silva","CB",85],["Alejandro Grimaldo","LB",88],["Florentino","CDM",84],["Enzo Fernández","CM",87],["João Mário","CAM",85],["Rafa Silva","RW",86],["Darwin Núñez","ST",87],["Gonçalo Ramos","ST",85]]}},
TOT:{name:"Tottenham Hotspur",d:{
 1990:[["Erik Thorstvedt","GK",80],["Gary Mabbutt","CB",84],["Sol Campbell","CB",86],["Darren Anderton","RW",85],["David Ginola","LW",88],["Teddy Sheringham","ST",87],["Jürgen Klinsmann","ST",90]],
 2000:[["Paul Robinson","GK",84],["Ledley King","CB",87],["Michael Carrick","CM",85],["Luka Modrić","CM",88],["Aaron Lennon","RW",83],["Gareth Bale","LB",87],["Robbie Keane","ST",87],["Jermain Defoe","ST",85],["Dimitar Berbatov","ST",91]],
 2010:[["Hugo Lloris","GK",90],["Kyle Walker","RB",89],["Jan Vertonghen","CB",89],["Toby Alderweireld","CB",90],["Danny Rose","LB",85],["Eric Dier","CDM",84],["Mousa Dembélé","CM",87],["Luka Modrić","CM",90],["Christian Eriksen","CAM",92],["Dele Alli","CAM",90],["Gareth Bale","LW",94],["Son Heung-min","LW",89],["Harry Kane","ST",95]],
 2020:[["Hugo Lloris","GK",85],["Pedro Porro","RB",85],["Cristian Romero","CB",89],["Micky van de Ven","CB",85],["Destiny Udogie","LB",83],["Pierre-Emile Højbjerg","CDM",85],["James Maddison","CAM",86],["Dejan Kulusevski","RW",86],["Son Heung-min","LW",90],["Harry Kane","ST",93]]}},
NAP:{name:"Napoli",d:{
 1990:[["Giovanni Galli","GK",82],["Ciro Ferrara","CB",88],["Fernando De Napoli","CM",84],["Alemão","CM",85],["Gianfranco Zola","CAM",88],["Diego Maradona","CAM",91],["Careca","ST",90]],
 2010:[["Pepe Reina","GK",86],["Elseid Hysaj","RB",84],["Raúl Albiol","CB",85],["Kalidou Koulibaly","CB",90],["Faouzi Ghoulam","LB",86],["Jorginho","CDM",88],["Allan","CM",87],["Marek Hamšík","CM",90],["Lorenzo Insigne","LW",90],["José Callejón","RW",87],["Dries Mertens","ST",89],["Gonzalo Higuaín","ST",93],["Edinson Cavani","ST",93]],
 2020:[["Alex Meret","GK",82],["Giovanni Di Lorenzo","RB",87],["Kim Min-jae","CB",89],["Mário Rui","LB",83],["Stanislav Lobotka","CDM",87],["Piotr Zieliński","CM",87],["André-Frank Zambo Anguissa","CM",86],["Scott McTominay","CM",85],["Khvicha Kvaratskhelia","LW",90],["Victor Osimhen","ST",92]]}},
ROM:{name:"AS Roma",d:{
 1990:[["Francesco Antonioli","GK",80],["Cafu","RB",90],["Aldair","CB",88],["Giuseppe Giannini","CAM",87],["Francesco Totti","CAM",89],["Vincenzo Montella","ST",87],["Marco Delvecchio","ST",84]],
 2000:[["Doni","GK",85],["Cafu","RB",91],["Walter Samuel","CB",91],["Philippe Mexès","CB",86],["Vincent Candela","LB",87],["Daniele De Rossi","CDM",90],["Emerson","CM",88],["Simone Perrotta","CM",85],["Francesco Totti","CAM",94],["Gabriel Batistuta","ST",89],["Mirko Vučinić","ST",86]],
 2010:[["Alisson","GK",90],["Alessandro Florenzi","RB",85],["Kostas Manolas","CB",88],["Antonio Rüdiger","CB",86],["Aleksandar Kolarov","LB",86],["Daniele De Rossi","CDM",89],["Miralem Pjanić","CM",90],["Radja Nainggolan","CM",88],["Francesco Totti","CAM",90],["Mohamed Salah","RW",89],["Edin Džeko","ST",90]],
 2020:[["Rui Patrício","GK",84],["Chris Smalling","CB",86],["Gianluca Mancini","CB",85],["Bryan Cristante","CM",82],["Leandro Paredes","CM",83],["Lorenzo Pellegrini","CAM",87],["Henrikh Mkhitaryan","CAM",85],["Paulo Dybala","ST",88],["Tammy Abraham","ST",84]]}},
LAZ:{name:"Lazio",d:{
 1990:[["Luca Marchegiani","GK",85],["Alessandro Nesta","CB",90],["Fernando Couto","CB",87],["Siniša Mihajlović","LB",90],["Pavel Nedvěd","CM",90],["Juan Sebastián Verón","CM",90],["Roberto Mancini","CAM",87],["Marcelo Salas","ST",89],["Christian Vieri","ST",92]],
 2000:[["Angelo Peruzzi","GK",90],["Alessandro Nesta","CB",94],["Jaap Stam","CB",90],["Siniša Mihajlović","LB",87],["Diego Simeone","CM",86],["Dejan Stanković","CM",88],["Hernán Crespo","ST",91],["Tommaso Rocchi","ST",84]],
 2010:[["Federico Marchetti","GK",82],["Stefan de Vrij","CB",87],["Senad Lulić","LB",80],["Lucas Leiva","CDM",84],["Hernanes","CM",88],["Sergej Milinković-Savić","CM",90],["Luis Alberto","CAM",90],["Felipe Anderson","RW",87],["Miroslav Klose","ST",86],["Ciro Immobile","ST",92]],
 2020:[["Ivan Provedel","GK",84],["Francesco Acerbi","CB",86],["Alessio Romagnoli","CB",84],["Manuel Lazzari","RB",80],["Matías Vecino","CM",82],["Sergej Milinković-Savić","CM",90],["Luis Alberto","CAM",88],["Mattia Zaccagni","LW",83],["Ciro Immobile","ST",92]]}},
VAL:{name:"Valencia",d:{
 2000:[["Santiago Cañizares","GK",92],["Roberto Ayala","CB",90],["Carlos Marchena","CB",86],["Fábio Aurélio","LB",82],["David Albelda","CDM",87],["Rubén Baraja","CM",88],["Gaizka Mendieta","CM",90],["Pablo Aimar","CAM",91],["David Silva","CAM",89],["Vicente","RW",86],["Joaquín","RW",85],["David Villa","ST",91]],
 2010:[["Diego Alves","GK",84],["Jordi Alba","LB",87],["Nicolás Otamendi","CB",87],["Dani Parejo","CM",86],["Ever Banega","CM",86],["Geoffrey Kondogbia","CM",85],["Sofiane Feghouli","RW",83],["Gonçalo Guedes","RW",83],["Roberto Soldado","ST",88],["Rodrigo","ST",86]]}},
SEV:{name:"Sevilla",d:{
 2000:[["Andrés Palop","GK",86],["Dani Alves","RB",88],["Sergio Ramos","CB",87],["Javi Navarro","CB",84],["Adriano","LB",85],["Renato","CM",84],["Jesús Navas","RW",85],["Julio Baptista","CAM",86],["Frédéric Kanouté","ST",88],["Luis Fabiano","ST",89]],
 2010:[["Sergio Rico","GK",82],["Coke","RB",82],["Gabriel Mercado","CB",80],["Sergio Escudero","LB",82],["Steven N'Zonzi","CDM",86],["Ivan Rakitić","CM",89],["Éver Banega","CM",87],["Carlos Bacca","ST",86],["Kevin Gameiro","ST",84]],
 2020:[["Yassine Bounou","GK",89],["Jesús Navas","RB",84],["Jules Koundé","CB",89],["Diego Carlos","CB",87],["Marcos Acuña","LB",85],["Fernando","CDM",84],["Ivan Rakitić","CM",84],["Joan Jordán","CM",83],["Lucas Ocampos","LW",85],["Youssef En-Nesyri","ST",84]]}},
B04:{name:"Bayer Leverkusen",d:{
 2000:[["Hans-Jörg Butt","GK",85],["Lúcio","CB",89],["Jens Nowotny","CB",85],["Zé Roberto","LB",87],["Carsten Ramelow","CDM",82],["Michael Ballack","CM",90],["Bernd Schneider","CAM",86],["Ulf Kirsten","ST",85],["Dimitar Berbatov","ST",88]],
 2010:[["Bernd Leno","GK",87],["Jonathan Tah","CB",86],["Lars Bender","CM",84],["Charles Aránguiz","CM",85],["Hakan Çalhanoğlu","CAM",86],["Kai Havertz","CAM",89],["Son Heung-min","LW",86],["Julian Brandt","LW",86],["Karim Bellarabi","RW",83],["Stefan Kießling","ST",85]],
 2020:[["Lukáš Hrádecký","GK",86],["Jeremie Frimpong","RB",88],["Jonathan Tah","CB",87],["Piero Hincapié","CB",86],["Alejandro Grimaldo","LB",89],["Granit Xhaka","CM",88],["Exequiel Palacios","CM",85],["Florian Wirtz","CAM",92],["Moussa Diaby","RW",86],["Patrik Schick","ST",88],["Victor Boniface","ST",85]]}},
LYO:{name:"Olympique Lyonnais",d:{
 2000:[["Grégory Coupet","GK",88],["Cris","CB",87],["Éric Abidal","LB",86],["Mahamadou Diarra","CDM",87],["Michael Essien","CM",89],["Juninho Pernambucano","CAM",93],["Florent Malouda","LW",88],["Sidney Govou","RW",85],["Karim Benzema","ST",89],["Sylvain Wiltord","ST",86]],
 2010:[["Hugo Lloris","GK",87],["Anthony Réveillère","RB",80],["Samuel Umtiti","CB",86],["Aly Cissokho","LB",80],["Corentin Tolisso","CM",84],["Yoann Gourcuff","CAM",86],["Nabil Fekir","CAM",88],["Lisandro López","ST",85],["Alexandre Lacazette","ST",90]],
 2020:[["Anthony Lopes","GK",83],["Houssem Aouar","CM",86],["Lucas Paquetá","CAM",85],["Memphis Depay","LW",88],["Moussa Dembélé","ST",83],["Alexandre Lacazette","ST",87]]}},
MON:{name:"AS Monaco",d:{
 1990:[["Fabien Barthez","GK",90],["Lilian Thuram","CB",87],["Youri Djorkaeff","CAM",87],["Emmanuel Petit","CM",86],["Thierry Henry","LW",88],["George Weah","ST",90],["Jürgen Klinsmann","ST",90],["Sonny Anderson","ST",86]],
 2000:[["Flavio Roma","GK",80],["Sébastien Squillaci","CB",80],["Patrice Evra","LB",80],["Ludovic Giuly","RW",84],["Jérôme Rothen","LW",84],["Fernando Morientes","ST",88],["Dado Pršo","ST",84]],
 2010:[["Danijel Subašić","GK",85],["Djibril Sidibé","RB",82],["Benjamin Mendy","LB",85],["Fabinho","CDM",87],["Tiémoué Bakayoko","CM",84],["João Moutinho","CM",85],["James Rodríguez","CAM",87],["Bernardo Silva","RW",88],["Thomas Lemar","LW",86],["Radamel Falcao","ST",90],["Kylian Mbappé","ST",90]]}},
NEW:{name:"Newcastle United",d:{
 1990:[["Shay Given","GK",85],["Philippe Albert","CB",84],["Warren Barton","RB",80],["Rob Lee","CM",83],["Peter Beardsley","CAM",85],["David Ginola","LW",88],["Faustino Asprilla","ST",84],["Les Ferdinand","ST",87],["Alan Shearer","ST",93]],
 2000:[["Shay Given","GK",88],["Jonathan Woodgate","CB",85],["Gary Speed","CM",84],["Kieron Dyer","CM",83],["Nolberto Solano","RW",84],["Laurent Robert","LW",83],["Craig Bellamy","ST",84],["Michael Owen","ST",85],["Alan Shearer","ST",91]],
 2020:[["Nick Pope","GK",87],["Kieran Trippier","RB",87],["Sven Botman","CB",86],["Fabian Schär","CB",82],["Dan Burn","CB",82],["Bruno Guimarães","CM",88],["Joelinton","CM",84],["Anthony Gordon","LW",85],["Miguel Almirón","RW",82],["Alexander Isak","ST",89]]}},
LEI:{name:"Leicester City",d:{
 2010:[["Kasper Schmeichel","GK",86],["Danny Simpson","RB",78],["Wes Morgan","CB",82],["Robert Huth","CB",82],["Christian Fuchs","LB",80],["N'Golo Kanté","CDM",92],["Danny Drinkwater","CM",84],["Riyad Mahrez","RW",91],["Marc Albrighton","LW",80],["Jamie Vardy","ST",90]],
 2020:[["Kasper Schmeichel","GK",83],["Ricardo Pereira","RB",82],["Wesley Fofana","CB",85],["Çağlar Söyüncü","CB",82],["Youri Tielemans","CM",86],["James Maddison","CAM",86],["Harvey Barnes","LW",84],["Jamie Vardy","ST",84]]}}
};

const toPlayer = ([name, pos, ovr]) => ({ name, pos, ovr });

/** Same data as RAW_CLUBS, with each row turned into { name, pos, ovr }. */
export const CLUBS = Object.fromEntries(
  Object.entries(RAW_CLUBS).map(([code, club]) => [
    code,
    {
      code,
      name: club.name,
      decades: Object.fromEntries(
        Object.entries(club.d).map(([decade, rows]) => [decade, rows.map(toPlayer)]),
      ),
    },
  ]),
);
