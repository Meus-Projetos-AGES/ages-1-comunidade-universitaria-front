import * as React from 'react';
import { Searchbar } from 'react-native-paper';
import { View, StyleSheet } from 'react-native';

const SearchBarComponent = () => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const onChangeSearch = query => setSearchQuery(query);

  return (
    <View style={styles.searchInput}>
      <Searchbar
        style={styles.input}
        placeholder='Pesquise por Nome...'
        onChangeText={onChangeSearch}
        value={searchQuery}
        inputStyle={styles.inputText}>
      </Searchbar>
    </View>
  );
};

const styles = StyleSheet.create({
    input:{
      width: "95%",
      height: 45
    },

    searchInput:{
    },

    inputText:{
      marginTop: -6,
      marginLeft: -4,
      fontSize: 14
    }
})

export default SearchBarComponent;