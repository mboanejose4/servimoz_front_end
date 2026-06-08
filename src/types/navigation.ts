export type RootStackParamList = {
    Login: undefined;
    Register: undefined;
    Home: undefined;
};

// Extendendo o tipo global para o uso do useNavigation
declare global {
    namespace ReactNavigation {
        interface RootParamList extends RootStackParamList { }
    }
}