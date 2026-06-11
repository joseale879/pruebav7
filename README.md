# Taller Nav App

Aplicación hecha en React Native + Expo para demostrar componentes básicos, navegación y compatibilidad entre Android e iOS.

## Qué incluye

- Uso de botones
- Dialog o Modal
- Dropdown compatible con Android e iOS
- Calculadora básica
- Scroll Loading
- Navegación con `Stack`, `Bottom Tabs` y `Drawer`

## Cómo se organiza el proyecto

La app está separada por capas para que sea más fácil mantenerla.

### Raíz del proyecto

- `App.js`: punto de entrada de la app.
- `package.json`: dependencias y scripts de ejecución.
- `babel.config.js`: configuración de Babel para Expo.
- `metro.config.js`: configuración del bundler.
- `gesture-handler.js` y `gesture-handler.native.js`: soporte para `react-native-gesture-handler`.
- `reanimated-compat.js`: compatibilidad con `react-native-reanimated`.

### `src/constants`

Archivos con valores compartidos por toda la app.

- `colors.js`: colores base de la interfaz.
- `routes.js`: nombres de pantallas y tabs.

### `src/navigation`

Todo lo relacionado con la navegación.

- `AppNavigator.js`: arma la estructura principal de navegación.
- `navigationStyles.js`: estilos compartidos para headers y tabs.

### `src/components`

Componentes reutilizables de UI.

- `ActionButton.js`: botón para acciones en Home.
- `PrimaryButton.js`: botón principal reutilizable.
- `ScreenBanner.js`: banner superior para pantallas.
- `ScreenCard.js`: contenedor visual reutilizable.
- `ScreenSection.js`: sección con título y contenido.

#### `src/components/navigation`

Componentes reutilizables específicos de navegación.

- `HeaderButton.js`: botones del header.
- `DrawerHeader.js`: encabezado del drawer.
- `DrawerItem.js`: item individual del drawer.
- `DrawerPanel.js`: drawer lateral completo.

### `src/styles`

Estilos compartidos y estilos por pantalla.

- `sharedScreenStyles.js`: base común para varias pantallas.
- `HomeScreenStyles.js`: estilos de Home y Scroll.
- `ProfileScreenStyles.js`: estilos del perfil / dropdown.
- `ConfigScreenStyles.js`: estilos de la calculadora.
- `DetailScreenStyles.js`: estilos de detalle.

### `src/screens`

Carpeta principal de pantallas. Aquí hay dos tipos de archivos:

- wrappers simples como `HomeScreen.js`, `ProfileScreen.js`, `ConfigScreen.js`, `DetailScreen.js`
- implementación real dentro de subcarpetas como `home/`, `profile/`, `config/`, `detail/`, `scroll/`

Esto se hizo para que `AppNavigator` siga importando pantallas estables, mientras la lógica real queda más ordenada adentro.

#### Pantallas raíz

- `HomeScreen.js`: exporta la pantalla real de Home.
- `ProfileScreen.js`: exporta la pantalla real de Perfil.
- `ConfigScreen.js`: exporta la pantalla real de Configuración.
- `DetailScreen.js`: exporta la pantalla real de Detalle.
- `ScrollScreen.js`: exporta la pantalla real de Scroll Loading.

#### `src/screens/home`

Pantalla principal de inicio.

- `HomeScreen.js`: pantalla real de Home.
- `components/HomeHero.js`: banner principal.
- `components/HomeActionsSection.js`: sección con acciones.
- `components/HomeItemsList.js`: lista reusable para elementos.
- `components/HomeModal.js`: modal informativo.
- `hooks/useInfiniteItems.js`: lógica del scroll loading.

#### `src/screens/profile`

Pantalla del dropdown.

- `ProfileScreen.js`: pantalla real de Perfil.
- `components/LanguageSelectorCard.js`: tarjeta principal del dropdown.
- `components/LanguageDropdownModal.js`: modal con opciones en Android.
- `constants/languageOptions.js`: opciones del selector.
- `hooks/useLanguageSelection.js`: lógica de selección.

#### `src/screens/config`

Pantalla de calculadora.

- `ConfigScreen.js`: pantalla real de Configuración.
- `components/CalculatorCard.js`: interfaz de calculadora.
- `components/OperationButton.js`: botón por operación.
- `hooks/useCalculator.js`: lógica de cálculo.

#### `src/screens/detail`

Pantalla de detalle de navegación.

- `DetailScreen.js`: pantalla real de Detalle.
- `components/DetailInfoCard.js`: card superior de información.
- `components/DetailHighlightsList.js`: lista de puntos clave.
- `components/DetailActions.js`: botón de volver.
- `constants/detailHighlights.js`: textos del detalle.
- `hooks/useDetailNavigation.js`: lógica de retorno.

#### `src/screens/scroll`

Pantalla separada para la lista con carga progresiva.

- `ScrollScreen.js`: pantalla real de Scroll Loading.

## Navegación

La navegación está armada con:

- `NavigationContainer`
- `Stack Navigator`
- `Bottom Tabs`
- `Drawer Layout`

### Flujo principal

- `Home`
- `Perfil`
- `Calculadora`
- `Scroll`
- `Detalle` se abre desde `Home`

## Compatibilidad

La app está pensada para funcionar en:

- Android
- iOS

En `Perfil`, el selector cambia según plataforma:

- en iOS usa `Picker`
- en Android usa un modal desplegable

## Scripts

```bash
npm start
npm run android
npm run ios
npm run web
```

## Nota de estructura

La app usa wrappers en `src/screens/*.js` para mantener rutas limpias en `AppNavigator`, mientras la implementación real vive en subcarpetas más organizadas.

