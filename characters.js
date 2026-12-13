'use strict';
// Catálogo original: dez representantes adultos por distrito. Perfis resumidos.
const rosterRows = [
`Adrian Hawthorne|21|M|Herdeiro de joalheria|Carismático, competitivo|arte, design
Sebastian Laurent|23|M|Filho de costureira|Culto, irônico|literatura, moda
Nicolas Sterling|19|M|Aprendiz de perfumaria|Gentil, atento|perfumes, música
Dominic Vale|25|M|Artesão|Responsável, protetor|artesanato, família
Felix Beaumont|20|M|Estudante de teatro|Teatral, divertido|teatro, moda
Celeste Beaumont|22|F|Família influente|Perfeccionista, orgulhosa|arte, moda
Vivienne Rosewood|24|F|Artesã independente|Criativa, independente|artesanato, design
Ophelia Crane|18|F|Estudante bolsista|Reservada, curiosa|leitura, arte
Dahlia Whitmore|25|F|Loja de antiguidades|Sarcástica, observadora|história, antiguidades
Bianca Moreau|20|F|Fotógrafa|Sociável, criativa|fotografia, música`,
`Roman Voss|23|M|Família tradicional|Disciplinado, reservado|arquitetura, história
Cassius Ward|25|M|Família de pedreiros|Protetor, responsável|artesanato, família
Julian Kane|20|M|Família de arquitetos|Questionador, criativo|arquitetura, desenho
Marcus Flint|22|M|Trabalhador local|Calmo, conciliador|leitura, história
Darius Bennett|19|M|Aprendiz de restauração|Otimista, curioso|arte, arquitetura
Helena Voss|21|F|Família tradicional|Orgulhosa, disciplinada|arquitetura, leitura
Athena Stone|24|F|Família de engenheiros|Racional, independente|ciência, design
Freya Mercer|20|F|Criada pelos avós|Independente, reservada|história, natureza
Naomi Blackwell|25|F|Professora comunitária|Empática, dedicada|educação, leitura
Evelyn Rhodes|18|F|Aprendiz de escultura|Tímida, criativa|escultura, desenho`,
`Oliver Reed|21|M|Estudante de tecnologia|Lógico, sarcástico|astronomia, tecnologia
Isaac Monroe|24|M|Engenheiro|Gentil, analítico|ciência, música
Ethan Clarke|19|M|Aprendiz de eletrônica|Criativo, curioso|tecnologia, desenho
Milo Dawson|22|M|Técnico local|Pessimista, irônico|leitura, tecnologia
Atlas Quinn|25|M|Professor|Idealista, dedicado|educação, ciência
Iris Bennett|20|F|Engenheira|Curiosa, brilhante|astronomia, tecnologia
Ada Sinclair|23|F|Designer educacional|Criativa, empática|educação, design
Nova Ellis|18|F|Artista audiovisual|Artística, espontânea|cinema, fotografia
Clara Finch|25|F|Bibliotecária|Reservada, atenta|literatura, história
Luna Hart|21|F|Produtora de conteúdo|Carismática, curiosa|fotografia, podcasts`,
`Finn Caldwell|22|M|Pescador|Extrovertido, protetor|música, mar
Kai Sullivan|24|M|Comércio marítimo|Reservado, independente|história, mar
Dylan Rivers|19|M|Músico|Sociável, criativo|música, viagens
Nathaniel Brooks|25|M|Comerciante|Responsável, exigente|culinária, família
Adrian Shore|20|M|Família do comércio marítimo|Charmoso, confiante|viagens, música
Marina Hayes|19|F|Filha de pescadores|Carismática, observadora, leal|fotografia, música, mar
Coraline West|24|F|Restaurante familiar|Cuidadosa, acolhedora|culinária, família
Sienna Cove|21|F|Artista|Aventureira, criativa|arte, viagens
Pearl Anderson|25|F|Contadora|Racional, ambiciosa|matemática, leitura
Isla Morgan|18|F|Moradora costeira|Gentil, tímida|natureza, desenho`,
`Elias Morgan|23|M|Família do setor energético|Analítico, curioso|ciência, astronomia
Victor Hale|25|M|Engenheiro|Ambicioso, confiante|tecnologia, ciência
Jasper Cole|20|M|Aprendiz de manutenção|Divertido, sociável|música, humor
Leon Watts|21|M|Estudante|Competitivo, dedicado|matemática, ciência
Oscar Bell|18|M|Estudante|Sonhador, curioso|astronomia, leitura
Aurora Blake|22|F|Estudante de ciência|Idealista, perfeccionista|ciência, astronomia
Electra Sloan|24|F|Artista de iluminação|Sarcástica, criativa|arte, fotografia
Nora Ashford|19|F|Moradora de Voltara|Empática, gentil|leitura, música
Stella Monroe|25|F|Professora de matemática|Analítica, paciente|educação, matemática
Phoebe Wright|20|F|Artista de teatro e rádio|Extrovertida, expressiva|teatro, rádio`,
`Theo Mercer|21|M|Viajante local|Curioso, sociável|viagens, fotografia
Miles Carter|24|M|Administração ferroviária|Reservado, organizado|história, leitura
Asher Collins|19|M|Aprendiz de mecânica|Otimista, curioso|tecnologia, música
Vincent Rowe|25|M|Trabalhador de transporte|Pragmático, independente|viagens, história
Luca Jennings|22|M|Músico|Extrovertido, divertido|música, viagens
Naomi Parker|23|F|Fotógrafa e jornalista|Independente, curiosa|fotografia, jornalismo
Evelyn Brooks|20|F|Livraria|Tímida, gentil|literatura, arte
Jade Mitchell|25|F|Mecânica|Independente, direta|tecnologia, design
Piper Dawson|18|F|Café dos avós|Sociável, acolhedora|culinária, música
Vivian Hayes|22|F|Moradora de Travessia|Diplomática, perfeccionista|história, viagens`,
`Samuel Brooks|23|M|Família trabalhadora|Protetor, impulsivo|natureza, família
Rowan Miller|25|M|Artesão|Calmo, reservado|madeira, arte
Silas Green|20|M|Aprendiz de marcenaria|Amigável, curioso|artesanato, desenho
Logan Pierce|24|M|Morador rural|Desconfiado, independente|natureza, leitura
Forrest Hayes|18|M|Estudante|Sensível, curioso|botânica, desenho
Hazel Woodward|22|F|Moradora de Cedrália|Independente, irônica|natureza, tradições
Willow Bennett|19|F|Pintora|Gentil, artística|pintura, natureza
Autumn Clark|25|F|Dona de oficina|Determinada, responsável|artesanato, design
Fern Ellis|21|F|Contadora de histórias|Empática, curiosa|literatura, história
Briar Quinn|24|F|Moradora rural|Sarcástica, reservada|leitura, natureza`,
`Julian Foster|22|M|Artista de moda|Criativo, sociável|moda, design
Adrian Weaver|25|M|Trabalhador têxtil|Responsável, paciente|artesanato, família
Felix Grant|19|M|Artista teatral|Expressivo, espontâneo|teatro, música
Nathan Silk|24|M|Comerciante|Diplomático, organizado|moda, história
Ezra Mitchell|20|M|Poeta|Pessimista, reservado|literatura, música
Scarlett Monroe|21|F|Estudante de moda|Ambiciosa, criativa|moda, fotografia
Violet Sterling|24|F|Ateliê comunitário|Dedicada, empática|artesanato, moda
Ruby Collins|18|F|Aprendiz de bordado|Otimista, gentil|bordado, desenho
Amara Finch|25|F|Professora|Idealista, dedicada|educação, literatura
Chloe Hart|20|F|Moradora de Tramália|Sociável, criativa|moda, antiguidades`,
`Noah Whitaker|22|M|Padaria e agricultura|Gentil, responsável|culinária, família
Caleb Fields|25|M|Fazenda familiar|Pragmático, dedicado|natureza, tradições
Owen Miller|19|M|Aprendiz de moinho|Divertido, sociável|música, culinária
Arthur Whitlock|24|M|Administrador|Racional, organizado|matemática, leitura
Toby Finch|18|M|Aprendiz de padaria|Criativo, gentil|culinária, desenho
Daisy Miller|20|F|Padaria familiar|Otimista, empática|culinária, tradições
Amber Dawson|25|F|Gestora rural|Exigente, responsável|natureza, organização
June Parker|21|F|Escritora|Empática, reservada|literatura, história
Poppy Grant|18|F|Aprendiz de confeitaria|Animada, criativa|culinária, música
Eleanor Reed|24|F|Biblioteca local|Autocrítica, dedicada|literatura, educação`,
`Caleb Walker|23|M|Fazenda familiar|Responsável, protetor|família, natureza
Mason Hart|25|M|Família rural influente|Orgulhoso, confiante|história, natureza
Wesley Cooper|21|M|Centro veterinário|Empático, paciente|animais, educação
Dean Carter|24|M|Armazém|Quieto, dedicado|leitura, natureza
Jesse Rhodes|18|M|Aprendiz rural|Divertido, espontâneo|música, animais
Eden Cooper|22|F|Filha de veterinário|Independente, cuidadosa|animais, natureza
Savannah West|25|F|Dona de fazenda|Determinada, responsável|natureza, tradições
Mabel Brooks|19|F|Moradora de Estância|Sociável, sonhadora|literatura, música
Sierra Morgan|24|F|Artista|Sarcástica, criativa|arte, desenho
Delilah Bennett|20|F|Moradora rural|Tímida, gentil|natureza, leitura`,
`Isaiah Fields|23|M|Trabalhador comunitário|Leal, dedicado|educação, família
Elijah Green|25|M|Professor|Idealista, paciente|educação, história
Micah Bloom|19|M|Aprendiz agrícola|Criativo, otimista|desenho, natureza
Gabriel Freeman|24|M|Comerciante|Desconfiado, pragmático|história, família
Amos Carter|21|M|Músico|Extrovertido, animado|música, tradições
Violet Green|22|F|Trabalhadora comunitária|Empática, determinada|educação, natureza
Esther Rivers|25|F|Educadora|Madura, dedicada|educação, literatura
Blossom Hayes|18|F|Artista|Sonhadora, sensível|pintura, natureza
Olive Dawson|24|F|Família agrícola|Protetora, responsável|família, culinária
Zinnia Moore|20|F|Música|Questionadora, carismática|música, composição`,
`Elliot Ashford|21|M|Morador do distrito|Reservado, sarcástico, leal|literatura, música, fotografia
Tobias Everwood|25|M|Trabalhador da mineração|Protetor, responsável|família, história
Benjamin Coal|19|M|Padeiro|Gentil, reservado|culinária, leitura
Felix Blackwood|23|M|Morador do distrito|Questionador, independente|música, história
Silas Holloway|24|M|Biblioteca local|Reflexivo, pessimista|literatura, história
Lyra Holloway|20|F|Escritora|Determinada, curiosa|literatura, escrita
Madeline Reed|25|F|Professora|Empática, paciente|educação, leitura
Ember Collins|22|F|Compositora|Sarcástica, criativa|música, escrita
Alice Whitaker|18|F|Loja local|Gentil, tímida|arte, leitura
Raven Stone|24|F|Moradora do distrito|Sarcástica, desconfiada|literatura, natureza`
];
const roster=rosterRows.flatMap((rows,d)=>rows.split('\n').map((line,i)=>{const [name,age,gender,occupation,personality,hobbies]=line.split('|');return {id:`T${String(d*10+i+1).padStart(3,'0')}`,name,age:+age,gender:gender==='M'?'Masculino':'Feminino',district:d+1,occupation,personality,hobbies,source:'catalog'}}));
