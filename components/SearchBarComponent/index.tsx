import * as React from 'react';
import { Searchbar } from 'react-native-paper';
import { View, StyleSheet } from 'react-native';

const SearchBarComponent = () => {
  const [searchQuery, setSearchQuery] = React.useState('');

  const onChangeSearch = query => setSearchQuery(query);

  return (
    <Searchbar
      placeholder="Pesquise por nome..."
      style={styles.input}
      onChangeText={onChangeSearch}
      value={searchQuery}
    />
  );
};

const styles = StyleSheet.create({
    input:{
        height:50,
        color: "#000"
    }
})

export default SearchBarComponent;