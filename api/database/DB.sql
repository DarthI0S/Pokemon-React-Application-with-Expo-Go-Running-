#drop database if exists mi_app;
CREATE DATABASE IF NOT EXISTS mi_app;

USE mi_app;

-- 1. Crear tabla de categorías
CREATE TABLE IF NOT EXISTS categorias (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(50) NOT NULL,
    imagen TEXT
);

-- 2. Crear tabla de pokemones
CREATE TABLE IF NOT EXISTS pokemones (
    id INT AUTO_INCREMENT PRIMARY KEY,
    nombre VARCHAR(100) NOT NULL,
    descripcion TEXT NOT NULL,
    imagen TEXT,
    categoria_id INT NOT NULL,
    FOREIGN KEY (categoria_id) REFERENCES categorias(id)
);

-- 3. Insertar categorías
INSERT INTO categorias (nombre, imagen) VALUES
('Eléctrico', 'https://static.wikia.nocookie.net/temtem_gamepedia_en/images/2/2f/Electric.png/revision/latest?cb=20201010231304'),
('Agua', 'https://static.wikia.nocookie.net/temtem_gamepedia_en/images/9/9d/Water.png/revision/latest?cb=20201010231302'),
('Fuego', 'https://static.wikia.nocookie.net/temtem_gamepedia_en/images/3/30/Fire.png/revision/latest?cb=20201010231306'),
('Planta', 'https://static.wikia.nocookie.net/temtem_gamepedia_en/images/a/a7/Nature.png/revision/latest?cb=20201010231305'),
('Fantasma', 'https://static.wikia.nocookie.net/temtem_gamepedia_en/images/b/bf/Mental.png/revision/latest?cb=20201010231303'),
('Bicho', 'https://static.wikia.nocookie.net/temtem_gamepedia_en/images/b/bf/Wind.png/revision/latest?cb=20201010231300');

-- 4. Insertar pokemones
INSERT INTO pokemones (nombre, descripcion, imagen, categoria_id) VALUES

-- ELECTRICO
('Pikachu', 'Cuando varios de estos Pokémon se juntan, su energía eléctrica puede acumularse y provocar tormentas.', 'https://images.wikidexcdn.net/mwuploads/wikidex/e/e0/latest/20200214192043/Pikachu_HOME.png', 1),
('Jolteon', 'Sus células generan un nivel bajo de electricidad. Esta energía se acumula en su pelaje, que se eriza formando agujas cargadas eléctricamente.', 'https://images.wikidexcdn.net/mwuploads/wikidex/0/0e/latest/20210524165031/Jolteon_HOME.png', 1),
('Pichu', 'Todavía no es capaz de controlar bien la electricidad. Cuando se sorprende o se emociona, libera descargas involuntariamente.', 'https://images.wikidexcdn.net/mwuploads/wikidex/5/51/latest/20210524165033/Pichu_HOME.png', 1),
('Pachirisu', 'Se le puede ver haciendo acopio de electricidad en las bolsas de sus mejillas y descargándola en los árboles.', 'https://images.wikidexcdn.net/mwuploads/wikidex/f/f0/latest/20210524164813/Pachirisu_HOME.png', 1),
('Emolga', 'Vive en los árboles y planea de una rama a otra gracias a las membranas de sus brazos. Almacena electricidad en sus bolsas eléctricas.', 'https://images.wikidexcdn.net/mwuploads/wikidex/d/d0/latest/20210524165002/Emolga_HOME.png', 1),

-- AGUA
('Squirtle', 'Cuando se siente amenazado, se esconde en su caparazón y dispara chorros de agua por la boca para atacar a sus enemigos.', 'https://images.wikidexcdn.net/mwuploads/wikidex/0/06/latest/20200214185855/Squirtle_HOME.png', 2),
('Vaporeon', 'Su estructura celular es similar a la de las moléculas de agua. Puede fundirse con el agua y hacerse invisible en ella.', 'https://images.wikidexcdn.net/mwuploads/wikidex/e/ec/latest/20200214192546/Vaporeon_HOME.png', 2),
('Piplup', 'Es un Pokémon orgulloso que detesta recibir comida de la gente. Tiene una capa de plumas que lo protege del frío.', 'https://images.wikidexcdn.net/mwuploads/wikidex/b/bf/latest/20220604130125/Piplup_HOME.png', 2),
('Oshawott', 'La vieira que lleva en el vientre está hecha del mismo material que sus uñas. La utiliza para atacar y defenderse.', 'https://images.wikidexcdn.net/mwuploads/wikidex/f/f1/latest/20210524164617/Oshawott_HOME.png', 2),
('Quaxly', 'Este Pokémon es meticuloso y siempre mantiene limpia su cabeza. Sus patas fuertes le permiten nadar con gran velocidad.', 'https://images.wikidexcdn.net/mwuploads/wikidex/4/4e/latest/20230530022958/Quaxly_HOME.png', 2),

-- FUEGO
('Charmander', 'La llama que tiene en la punta de la cola indica su estado físico y emocional. Si está saludable, arde con fuerza.', 'https://images.wikidexcdn.net/mwuploads/wikidex/d/d9/latest/20200214190405/Charmander_HOME.png', 3),
('Vulpix', 'Al nacer tiene una sola cola blanca que se divide en seis al crecer. Puede controlar el fuego y expulsar llamas de su boca.', 'https://images.wikidexcdn.net/mwuploads/wikidex/8/8d/latest/20230613015324/Vulpix.png', 3),
('Flareon', 'Almacena calor en su cuerpo y puede alcanzar temperaturas de hasta 900 °C. Expulsa aire extremadamente caliente por la boca.', 'https://images.wikidexcdn.net/mwuploads/wikidex/1/16/latest/20200214190750/Flareon_HOME.png', 3),
('Torchic', 'Lleva una llama en su interior que arde constantemente. Cuando lo abrazan, se siente cálido y puede lanzar bolas de fuego.', 'https://images.wikidexcdn.net/mwuploads/wikidex/4/44/latest/20200214192534/Torchic_HOME.png', 3),
('Castform sol', 'Su forma cambia dependiendo de las condiciones meteorológicas. Bajo un sol intenso adopta su forma soleada y se vuelve de tipo fuego.', 'https://images.wikidexcdn.net/mwuploads/wikidex/f/f9/latest/20210524164639/Castform_sol_HOME.png', 3),

-- PLANTA
('Bulbasaur', 'Desde que nace, lleva una semilla en su espalda que crece alimentándose de la energía que obtiene mediante la fotosíntesis.', 'https://images.wikidexcdn.net/mwuploads/wikidex/5/50/latest/20200214192839/Bulbasaur_HOME.png', 4),
('Leafeon', 'Realiza la fotosíntesis y produce aire puro. Su cuerpo desprende un aroma similar al de la hierba fresca.', 'https://images.wikidexcdn.net/mwuploads/wikidex/b/bf/latest/20210524164801/Leafeon_HOME.png', 4),
('Rowlet', 'Durante el día acumula energía mediante la fotosíntesis. Es capaz de atacar silenciosamente con sus hojas afiladas.', 'https://images.wikidexcdn.net/mwuploads/wikidex/3/30/latest/20200214185910/Rowlet_HOME.png', 4),
('Petilil', 'Sus hojas son muy nutritivas y pueden restaurar la energía de quienes las comen, aunque su sabor es muy amargo.', 'https://images.wikidexcdn.net/mwuploads/wikidex/f/f1/latest/20200214194734/Petilil_HOME.png', 4),
('Shaymin tierra', 'Cuando recibe gratitud, florecen las flores de su espalda. Puede transformar lugares contaminados en campos llenos de flores.', 'https://images.wikidexcdn.net/mwuploads/wikidex/2/2b/latest/20210524164717/Shaymin_tierra_HOME.png', 4),

-- FANTASMA
('Gengar', 'Se esconde en las sombras de las personas y Pokémon para absorber su calor. Su presencia provoca una sensación de frío.', 'https://images.wikidexcdn.net/mwuploads/wikidex/0/03/latest/20210524164735/Gengar_HOME.png', 5),
('Phantump', 'Según las leyendas, son espíritus de niños que se perdieron en el bosque y quedaron atrapados en tocones de árboles.', 'https://images.wikidexcdn.net/mwuploads/wikidex/3/34/latest/20200214192137/Phantump_HOME.png', 5),
('Mimikyu', 'Su apariencia real es tan aterradora que quien la ve queda afectado por una misteriosa enfermedad. Por eso oculta su cuerpo bajo un disfraz.', 'https://images.wikidexcdn.net/mwuploads/wikidex/3/36/latest/20210524164624/Mimikyu_HOME.png', 5),
('Pumpkaboo', 'Las almas de los muertos se alojan en su cuerpo. Su tamaño determina el tipo de espíritu que contiene.', 'https://images.wikidexcdn.net/mwuploads/wikidex/e/e9/latest/20210524164812/Pumpkaboo_HOME.png', 5),
('Sinistea', 'Este Pokémon está formado por un espíritu que habita en una taza de té antigua. Se dice que su sabor es desagradable.', 'https://images.wikidexcdn.net/mwuploads/wikidex/6/62/latest/20200214192131/Sinistea_HOME.png', 5),

-- BICHO
('Butterfree Gigamax', 'Sus enormes alas producen escamas tóxicas que puede dispersar en el aire. El viento generado por ellas es capaz de derribar árboles.', 'https://images.wikidexcdn.net/mwuploads/wikidex/9/9d/latest/20210524164925/Butterfree_HOME.png', 6),
('Ninjask', 'Es tan rápido que resulta prácticamente invisible. Se alimenta de la savia de los árboles y emite un sonido agudo que puede resultar molesto.', 'https://images.wikidexcdn.net/mwuploads/wikidex/d/de/latest/20210524165035/Ninjask_HOME.png', 6),
('Cutiefly', 'Se siente atraído por el aura de las flores y las personas. Se alimenta del néctar y del polen que encuentra.', 'https://images.wikidexcdn.net/mwuploads/wikidex/e/e1/latest/20200214185541/Cutiefly_HOME.png', 6),
('Combee', 'Está formado por tres pequeñas abejas que trabajan juntas para recolectar néctar. Construyen sus panales en lugares donde abundan las flores.', 'https://images.wikidexcdn.net/mwuploads/wikidex/7/7d/latest/20210524164725/Combee_HOME.png', 6),
('Caterpie', 'Su cuerpo está cubierto por una piel verde. Utiliza las antenas de su cabeza para liberar un olor desagradable que ahuyenta a sus enemigos.', 'https://images.wikidexcdn.net/mwuploads/wikidex/f/ff/latest/20210524164946/Caterpie_HOME.png', 6);