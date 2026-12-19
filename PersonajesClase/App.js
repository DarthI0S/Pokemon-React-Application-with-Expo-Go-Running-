import { useEffect, useState } from 'react'; //
import { StatusBar } from 'expo-status-bar';
import { FlatList, Image, StyleSheet, Text, TouchableOpacity, View, Dimensions,} from 'react-native';

const { width } = Dimensions.get('window');
const API_URL = "http://192.168.100.15:3000";


export default function App() {
  const [pokemones, setPokemones] = useState([]); //lista vacia de personajes 
  const [pokemonSelected, setPokemonSelected] = useState(null); //personaje seleccionado
  const [categorias, setCategorias] = useState([]); //lista vacia de categorias
  const [categoriaSelected, setCategoriaSelected] = useState(null); //categoria seleccionada

  useEffect(() => {
  const cargarCategorias = async () => {
    try{
      const response = await fetch(`${API_URL}/categorias`);
      const data = await response.json();
      setCategorias(data);
    } catch (error) {
      console.error("Error categorias:", error);
    }
  };
    cargarCategorias();
  }, []);
  
  const cargarPokemones_categoria = async (categoria) => {
    setCategoriaSelected(categoria);
    try {
      const response = await fetch(`${API_URL}/pokemones/categoria/${categoria.id}`);
      const data = await response.json();
      setPokemones(data);
    } catch (error) {
      console.error("Error pokemones:", error);
    }
    };

const cargarPokemon = async (id) => {
  console.log("Tocaste el pokemon id:", id);
  try {
    const response = await fetch(`${API_URL}/pokemon/${id}`);
      if (!response.ok) {
      throw new Error("Error al consultar el Pokémon");
    }
    const data = await response.json();
    console.log("Pokemon recibido:", data);
    setPokemonSelected(data);
  } catch (error) {
    console.error("Error pokemon:", error);
  }
};
  const volver = () => {
    setCategoriaSelected(null);
    setPokemones([]);
  };
  //3 pantalla para pokemon seleccionado
  if (pokemonSelected) {
  return (
    <View style={[styles.container, { backgroundColor: '#1f1f1f' }]}>
      <View style={[styles.productsHeader, COLORES[pokemonSelected.categoria]]}>
        <TouchableOpacity style={styles.backButton} onPress={() => setPokemonSelected(null)}>
          <Text style={[styles.backButtonText, {color:'black'}]}>← Volver</Text>
        </TouchableOpacity>
        <Text style={[styles.productsTitle, {color:'black'}]}>{pokemonSelected.nombre}</Text>
        <Text style={[styles.productsSubtitle, {color:'black'}]}>
          #{pokemonSelected.id} · {pokemonSelected.categoria}

        </Text>
          {pokemonSelected.imagen ? (
          <Image
            source={{ uri: pokemonSelected.imagen }}
            style={[styles.detalleImagen, COLORES[pokemonSelected.categoria]]}
          />
        ) : null}
      </View>

      <View style={styles.detalle}>
        <Text style={styles.detalleDescripcion}>{pokemonSelected.descripcion}</Text>
      </View>
      <StatusBar style="light" />
    </View>
  );
}
//2 pantalla por categoria seleccionada
  if (categoriaSelected) {
    return (
      <View style={styles.container}>
        <View style={styles.productsHeader}>
          <TouchableOpacity style={styles.backButton} onPress={volver}>
            <Text style={styles.backButtonText}>← Volver</Text>
          </TouchableOpacity>
          <Text style={styles.productsTitle}>{categoriaSelected.nombre}</Text>
          <Text style={styles.productsSubtitle}>{pokemones.length} pokemones</Text>
        </View>

      <FlatList
        data={pokemones}
        numColumns={2}
        keyExtractor={(item) => item.id.toString()}
        columnWrapperStyle={styles.productRow}
        contentContainerStyle={styles.productsGrid}
        ListEmptyComponent={
          <Text style={styles.emptyText}>Sin resultados</Text>
        }
        renderItem={({ item }) => (
          <TouchableOpacity
            style={styles.productCard}
            onPress={() => cargarPokemon(item.id)}
          >
            {item.imagen ? (
              <Image
                source={{ uri: item.imagen }}
                style={styles.productImage}
              />
            ) : null}

            <Text style={styles.productName}>{item.nombre}</Text>
            <Text style={styles.productNumber}>#{item.id}</Text>

            <View style={styles.productType}>
              <Text style={styles.productTypeText}>
                {categoriaSelected.nombre}
              </Text>
            </View>
          </TouchableOpacity>
        )}
      />
        <StatusBar style="light" />
      </View>
    );
  }

  // PANTALLA 1: categorías
  return (
    <View style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Pokedex</Text>
        <Text style={styles.subtitle}>Elige una categoría</Text>
      </View>

    <FlatList
      data={categorias}
      numColumns={2}
      keyExtractor={(item) => item.id.toString()}
      columnWrapperStyle={styles.categoryRow}
      contentContainerStyle={styles.categoriesGrid}
      renderItem={({ item }) => (
        <TouchableOpacity
          style={[styles.categoryCard, COLORES[item.nombre]]}
          onPress={() => cargarPokemones_categoria(item)}
        >
          {item.imagen ? (
            <Image
              source={{ uri: item.imagen }}
              style={styles.categoryImage}
            />
          ) : null}

          <Text style={styles.categoryName}>{item.nombre}</Text>
        </TouchableOpacity>
      )}
    />
      <StatusBar style="light" />
    </View>
  );
}

export const styles = StyleSheet.create({

  // CONTENEDOR GENERAL
  container: {
    flex: 1,
    backgroundColor: '#F4F6FA',
  },

  // ENCABEZADO
  header: {
    backgroundColor: '#E53935',
    paddingTop: 55,
    paddingBottom: 30,
    paddingHorizontal: 22,
    borderBottomLeftRadius: 30,
    borderBottomRightRadius: 30,
    elevation: 6,
  },

  title: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#FFFFFF',
    letterSpacing: 1,
  },

  subtitle: {
    fontSize: 15,
    color: '#FFECEC',
    marginTop: 6,
  },

  // TÍTULOS DE SECCIÓN
  sectionTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#263238',
    marginHorizontal: 20,
    marginTop: 25,
    marginBottom: 15,
  },

  // LISTA DE CATEGORÍAS
  categoriesContainer: {
    paddingHorizontal: 15,
    paddingBottom: 25,
  },

categoriesGrid: {
  paddingHorizontal: 20,
  paddingTop: 20,
  paddingBottom: 30,
},

categoryRow: {
  justifyContent: 'space-between',
},

categoryCard: {
  width: (width - 56) / 2,
  height: 175,
  marginBottom: 16,
  borderRadius: 22,
  padding: 12,
  justifyContent: 'center',
  alignItems: 'center',

  elevation: 3,
  shadowColor: '#000',
  shadowOpacity: 0.10,
  shadowRadius: 5,
  shadowOffset: { width: 0, height: 2 },
},

categoryImage: {
  width: 110,
  height: 110,
  resizeMode: 'contain',
},

categoryName: {
  fontSize: 17,
  fontWeight: 'bold',
  color: '#374151',
  textTransform: 'capitalize',
  marginTop: 8,
},
detalle: { padding: 20, alignItems: 'center', backgroundColor: '#1f1f1f' },
detalleImagen: { width: 220, height: 220, resizeMode: 'contain', marginBottom: 20, marginLeft: 50 },
detalleDescripcion: { fontSize: 16, color: '#ffffff', textAlign: 'center', lineHeight: 24, backgroundColor: '#1f1f1f' },


  // PANTALLA DE PRODUCTOS / POKÉMON
  productsHeader: {
    backgroundColor: '#E53935',
    paddingTop: 50,
    paddingBottom: 25,
    paddingHorizontal: 20,
    borderBottomLeftRadius: 25,
    borderBottomRightRadius: 25,
  },

  backButton: {
    marginBottom: 15,
  },

  backButtonText: {
    fontSize: 17,
    color: '#FFFFFF',
    fontWeight: 'bold',
  },

  productsTitle: {
    fontSize: 27,
    fontWeight: 'bold',
    color: '#FFFFFF',
    textTransform: 'capitalize',
  },

  productsSubtitle: {
    fontSize: 14,
    color: '#FFECEC',
    marginTop: 5,
  },

  // GRID DE POKÉMON
  productsGrid: {
    paddingHorizontal: 20,
    paddingTop: 20,
    paddingBottom: 30,
  },

  productRow: {
    justifyContent: 'space-between',
  },

  productCard: {
    width: (width - 56) / 2,
    minHeight: 190,
    marginBottom: 16,
    backgroundColor: '#FFFFFF',
    borderRadius: 20,
    padding: 12,
    alignItems: 'center',
    justifyContent: 'center',

    elevation: 3,
    shadowColor: '#000',
    shadowOpacity: 0.10,
    shadowRadius: 5,
    shadowOffset: { width: 0, height: 2 },
  },

  productImage: {
    width: 115,
    height: 115,
    resizeMode: 'contain',
  },

  productName: {
    fontSize: 17,
    fontWeight: 'bold',
    color: '#263238',
    marginTop: 8,
    textTransform: 'capitalize',
  },

  productNumber: {
    fontSize: 12,
    color: '#9E9E9E',
    marginTop: 3,
  },

  productType: {
    backgroundColor: '#EEEEEE',
    paddingHorizontal: 14,
    paddingVertical: 5,
    borderRadius: 15,
    marginTop: 8,
  },

  productTypeText: {
    fontSize: 12,
    fontWeight: 'bold',
    color: '#555555',
    textTransform: 'capitalize',
  },

  // SCROLL
  scrollContent: {
    paddingBottom: 30,
  },

  // MENSAJE SIN RESULTADOS
  emptyText: {
    fontSize: 16,
    color: '#999999',
    textAlign: 'center',
    marginTop: 40,
  },
  electric: {
  backgroundColor: '#FFF1B8',
  },
  water: {
    backgroundColor: '#CDEBFA',
  },
  fire: {
    backgroundColor: '#FFD8C9',
  },
  grass: {
    backgroundColor: '#D8F0D2',
  },
  ghost: {
    backgroundColor: '#E5D9F7',
  },
  bug: {
    backgroundColor: '#E5EFC8',
  },

});
const COLORES = {
  Eléctrico: styles.electric,
  Agua: styles.water,
  Fuego: styles.fire,
  Planta: styles.grass,
  Fantasma: styles.ghost,
  Bicho: styles.bug,
};
