import React, { useState } from 'react';
import { View, Switch, Text, StyleSheet } from 'react-native';

const MyToggleSwitch = () => {
  const [isDarkMode, setIsDarkMode] = useState(false);

  const toggleSwitch = () => setIsDarkMode(previousState => !previousState);

  return (
    <View
      style={[
        styles.container,
        { backgroundColor: isDarkMode ? '#121212' : '#ffffff' }, // Dark vs Light background
      ]}
    >
      <Text
        style={[
          styles.label,
          { color: isDarkMode ? '#ffffff' : '#000000' }, // Dark vs Light text
        ]}
      >
       
      </Text>
      <Switch
        trackColor={{ false: '#767577', true: '#81b0ff' }}
        thumbColor={isDarkMode ? '#f5dd4b' : '#f4f3f4'}
        ios_backgroundColor="#3e3e3e"
        onValueChange={toggleSwitch}
        value={isDarkMode}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, // full screen background
    flexDirection: 'column',
   
    justifyContent: 'right',
    padding: 20,
  },
  label: {
    marginRight: 10,
    fontSize: 18,
  },
});

export default MyToggleSwitch;
