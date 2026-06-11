export default function useDetailNavigation(navigation, homeRoute) {
  const goBack = () => {
    if (navigation.canGoBack()) {
      navigation.goBack();
      return;
    }

    navigation.navigate(homeRoute);
  };

  return {
    goBack,
  };
}
