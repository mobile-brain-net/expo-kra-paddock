import { DefaultTheme, NavigationContainer, type Theme } from "@react-navigation/native";
import { createNativeStackNavigator } from "@react-navigation/native-stack";

import { PaddockStallProvider } from "../paddock/usePaddockStall";
import { PaddockPageScreen } from "../screens/PaddockPageScreen";
import { PaddockRailScreen } from "../screens/PaddockRailScreen";
import { StallListScreen } from "../screens/StallListScreen";
import { paddockColors } from "../theme/paddockTheme";
import type { PaddockStackParamList } from "./paddockTypes";

const Stack = createNativeStackNavigator<PaddockStackParamList>();

const navTheme: Theme = {
  ...DefaultTheme,
  colors: {
    ...DefaultTheme.colors,
    background: paddockColors.field,
    card: paddockColors.field,
    text: paddockColors.navy,
    primary: paddockColors.navy,
    border: paddockColors.field,
    notification: paddockColors.teal,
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
            contentStyle: { backgroundColor: paddockColors.field },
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
