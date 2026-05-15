import React, { useState } from 'react';
import { View, Text, TextInput, TouchableOpacity, FlatList, StyleSheet } from 'react-native';

const nomes = [
  'Ana', 'Bruno', 'Carlos', 'Diana', 'Eduardo', 
  'Fernanda', 'Gustavo', 'Helena', 'Igor', 'Juliana'
];

export default function App() {
  const [posts, setPosts] = useState([]);
  const [newPostText, setNewPostText] = useState('');

  const handleCreatePost = () => {
    if (newPostText.trim() === '') return;
    const nomeAleatorio = nomes[Math.floor(Math.random() * nomes.length)];
    const novoPost = {
      id: Date.now().toString(),
      text: newPostText,
      likes: 0,
      comments: 0,
      nome: nomeAleatorio,
    };
    setPosts([novoPost, ...posts]);
    setNewPostText('');
  };

  const handleLike = (id) => {
    setPosts(
      posts.map(post =>
        post.id === id ? { ...post, likes: post.likes + 1 } : post
      )
    );
  };

  const handleComment = (id) => {
    setPosts(
      posts.map(post =>
        post.id === id ? { ...post, comments: post.comments + 1 } : post
      )
    );
  };

  const handleApagarTudo = () => {
    setPosts([]);
  };

  return (
    <View style={styles.container}>
      <Text style={styles.header}>Mini Blog com Perfil</Text>

      <TouchableOpacity style={styles.deleteAllButton} onPress={handleApagarTudo}>
        <Text style={styles.deleteAllText}>Apagar Tudo</Text>
      </TouchableOpacity>

      <Text style={styles.subHeader}>Criar Mini Post</Text>
      <View style={styles.newPostContainer}>
        {/* Perfil do usuário */}
        <View style={styles.profileIcon}>
          <Text style={styles.profileInitial}>{'?'}</Text>
        </View>
        {/* Texto do input mais compacto */}
        <TextInput
          style={styles.input}
          placeholder="Digite sua frase..."
          placeholderTextColor="#ccc"
          value={newPostText}
          onChangeText={setNewPostText}
        />
      </View>
      <TouchableOpacity style={styles.button} onPress={handleCreatePost}>
        <Text style={styles.buttonText}>Publicar</Text>
      </TouchableOpacity>

      {/* Lista de posts */}
      <FlatList
        data={posts}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.postContainer}>
            <View style={styles.postHeader}>
              <View style={styles.profileIconSmall}>
                <Text style={styles.profileInitial}>{item.nome.charAt(0)}</Text>
              </View>
              <Text style={styles.nomePerfilPost}>{item.nome}</Text>
            </View>
            <Text style={styles.postText}>{item.text}</Text>
            <View style={styles.interactions}>
              <TouchableOpacity onPress={() => handleLike(item.id)}>
                <Text style={styles.interactionText}>👍 {item.likes}</Text>
              </TouchableOpacity>
              <TouchableOpacity onPress={() => handleComment(item.id)}>
                <Text style={styles.interactionText}>💬 {item.comments}</Text>
              </TouchableOpacity>
            </View>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.emptyText}>Sem posts ainda.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000',
    padding: 20,
  },
  header: {
    fontSize: 24,
    fontWeight: 'bold',
    color: '#fff',
    marginBottom: 10,
    textAlign: 'center',
  },
  subHeader: {
    fontSize: 20,
    color: '#fff',
    marginBottom: 10,
  },
  deleteAllButton: {
    backgroundColor: '#b22222',
    padding: 10,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  deleteAllText: {
    color: '#fff',
    fontSize: 16,
    fontWeight: 'bold',
  },
  newPostContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  profileIcon: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#333',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  profileInitial: {
    color: '#fff',
    fontWeight: 'bold',
    fontSize: 18,
  },
  input: {
    flex: 1,
    backgroundColor: '#222',
    paddingVertical: 8,
    paddingHorizontal: 12,
    borderRadius: 8,
    color: '#fff',
    fontSize: 14, // tamanho do texto mais discreto
    height: 40, // altura fixa menor
  },
  button: {
    backgroundColor: '#dc143c',
    padding: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginBottom: 20,
  },
  buttonText: {
    color: '#fff',
    fontSize: 16,
  },
  postContainer: {
    backgroundColor: '#222',
    padding: 15,
    borderRadius: 10,
    marginBottom: 15,
  },
  postHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    marginBottom: 10,
  },
  profileIconSmall: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: '#555',
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 10,
  },
  nomePerfilPost: {
    color: '#fff',
    fontSize: 14,
    fontWeight: 'bold',
  },
  postText: {
    color: '#fff',
    fontSize: 16,
    marginBottom: 10,
  },
  interactions: {
    flexDirection: 'row',
    justifyContent: 'space-around',
  },
  interactionText: {
    color: '#fff',
    fontSize: 16,
  },
  emptyText: {
    color: '#ccc',
    textAlign: 'center',
    marginTop: 50,
  },
});