import React from 'react';
import {View, Text, ScrollView, TouchableOpacity, StyleSheet} from 'react-native';
import Item from '../components/Item';
import {categories, colors} from '../data/icons';
import data from '../data/data.json';

const Home = () => (
  <View style={styles.screen}>
    <View style={styles.header}>
      <Text style={styles.headerTitle}>Home</Text>
    </View>
    <ScrollView contentContainerStyle={styles.content}>
      <ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {categories.map(c => (
          <View key={c.id} style={styles.category}>
            <View style={styles.circle}>
              <Text style={styles.glyph}>{c.glyph}</Text>
            </View>
            <Text style={styles.categoryName}>{c.name}</Text>
          </View>
        ))}
      </ScrollView>

      <Text style={styles.title}>Most popular products</Text>
      {data.popularproducts.map(p => (
        <Item key={p.id} item={p} />
      ))}

      <TouchableOpacity style={styles.button}>
        <Text style={styles.buttonText}>View More</Text>
      </TouchableOpacity>
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  screen: {flex: 1, backgroundColor: colors.background},
  header: {backgroundColor: colors.primary, padding: 16},
  headerTitle: {color: '#fff', fontSize: 22, fontWeight: 'bold'},
  content: {padding: 16},
  category: {alignItems: 'center', marginRight: 24},
  circle: {
    width: 64,
    height: 64,
    borderRadius: 32,
    backgroundColor: colors.primary,
    alignItems: 'center',
    justifyContent: 'center',
  },
  glyph: {color: colors.accent, fontSize: 24},
  categoryName: {marginTop: 6, color: colors.text},
  title: {fontSize: 22, fontWeight: 'bold', marginVertical: 20},
  button: {
    backgroundColor: colors.accent,
    borderRadius: 8,
    padding: 16,
    alignItems: 'center',
  },
  buttonText: {color: '#fff', fontWeight: 'bold', fontSize: 16},
});

export default Home;
