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
 2020:[["Gianluigi Donnarumma","GK",89],["Achraf Hakimi","RB",88],["Marquinhos","CB",89],["Vitinha","CM",88],["Ousmane Dembélé","RW",92],["Kylian Mbappé","ST",95]]}}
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
