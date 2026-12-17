import React from 'react';
import { View, Text, Image, StyleSheet } from 'react-native';
import { colors } from '../data/icons';

// Images are loaded from the assets folder
const images = {
    'ipad.png': require('../../assets/products/ipad.png'),
    'iphone.png': require('../../assets/products/iphone.png'),
    'samsung.png': require('../../assets/products/samsung.png'),
};

const Item = (props) => {
    return(
        <View style={styles.container}>
            <Image source={images[props.item.image]} style={styles.image} />
            <View style={styles.info}>
                <Text style={styles.name}>{props.item.name}</Text>
                <Text style={styles.category}>{props.item.category}</Text>
                <Text style={styles.description}>{props.item.description}</Text>
                <View style={styles.priceBox}>
                    <Text style={styles.price}>{props.item.price}</Text>
                </View>
            </View>
        </View>
    );
}

const styles = StyleSheet.create({
    container: {
        flexDirection: 'row',
        marginBottom: 24,
    },
    image: {
        width: 100,
        height: 120,
        borderRadius: 10,
    },
    info: {
        flex: 1,
        marginLeft: 14,
    },
    name: {
        fontSize: 18,
        fontWeight: 'bold',
        color: colors.text,
    },
    category: {
        fontSize: 13,
        color: colors.accent,
    },
    description: {
        fontSize: 14,
        fontStyle: 'italic',
        color: colors.text,
    },
    priceBox: {
        alignSelf: 'flex-start',
        backgroundColor: colors.primary,
        borderRadius: 12,
        paddingHorizontal: 10,
        paddingVertical: 3,
        marginTop: 8,
    },
    price: {
        color: '#fff',
        fontWeight: 'bold',
    },
});

export default Item;
