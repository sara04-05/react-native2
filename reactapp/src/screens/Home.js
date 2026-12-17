import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import Item from '../components/Item';
import { categories, colors } from '../data/icons';
import data from '../data/data.json';

const Home = ({navigation}) => {
    return(
        <View style={styles.container}>
            <ScrollView contentContainerStyle={styles.content}>
                <ScrollView horizontal>
                    {categories.map((category) => (
                        <View key={category.id} style={styles.category}>
                            <View style={styles.circle}>
                                <Text style={styles.glyph}>{category.glyph}</Text>
                            </View>
                            <Text>{category.name}</Text>
                        </View>
                    ))}
                </ScrollView>

                <Text style={styles.title}>Most popular products</Text>

                {data.popularproducts.map((product) => (
                    <Item key={product.id} item={product} />
                ))}

                <TouchableOpacity style={styles.button}>
                    <Text style={styles.buttonText}>View More</Text>
                </TouchableOpacity>
            </ScrollView>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flex: 1,
        backgroundColor: colors.background,
    },
    content: {
        padding: 16,
    },
    category: {
        alignItems: 'center',
        marginRight: 24,
    },
    circle: {
        width: 64,
        height: 64,
        borderRadius: 32,
        backgroundColor: colors.primary,
        alignItems: 'center',
        justifyContent: 'center',
        marginBottom: 6,
    },
    glyph: {
        color: colors.accent,
        fontSize: 24,
    },
    title: {
        fontSize: 22,
        fontWeight: 'bold',
        marginVertical: 20,
    },
    button: {
        backgroundColor: colors.accent,
        borderRadius: 8,
        padding: 16,
        alignItems: 'center',
    },
    buttonText: {
        color: '#fff',
        fontWeight: 'bold',
        fontSize: 16,
    },
});

export default Home;
