import * as React from 'react';
import { Button } from 'react-native-paper';

const MyComponent = () => (
  <Button icon="camera" mode="contained-tonal" onPress={() => console.log('Pressed')}>
  </Button>
);

export default MyComponent;