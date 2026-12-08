import { DefaultTheme, NavigationContainer, type Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { PaddockStallProvider } from "../paddock/usePaddockStall";
import { PaddockPageScreen } from "../screens/PaddockPageScreen";
import { PaddockRailScreen } from "../screens/PaddockRailScreen";
import { StallListScreen } from "../screens/StallListScreen";
import { colors } from "../theme";
import type { PaddockStackParamList } from "./types";

const Stack = createNativeStackNavigator<PaddockStackParamList>();

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: colors.field,
    card: colors.field,
    text: colors.navy,
    primary: colors.navy,
    border: colors.field,
    notification: colors.teal,
  },
};

export function PaddockNavigator() {
  return (
    <PaddockStallProvider>
      <NavigationContainer theme={navTheme}>
        <Stack.Navigator
          initialRouteName="Rail"
          screenOptions={{
            headerShown: false,
            contentStyle: { backgroundColor: colors.field },
          }}
        >
          <Stack.Screen name="Rail" component={PaddockRailScreen} />
          <Stack.Screen name="StallList" component={StallListScreen} />
          <Stack.Screen name="PaddockPage" component={PaddockPageScreen} />
        </Stack.Navigator>
      </NavigationContainer>
    </PaddockStallProvider>
  );
}
