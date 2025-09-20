import {createNativeStackNavigator} from '@react-navigation/native-stack'
import {Home} from '../screens/Home/Home'
import {Skills} from '../screens/Skills/Skills'
import {StackParamList} from './types'

const {Navigator, Screen} = createNativeStackNavigator<StackParamList>()

export function StackRoutes(){
    return( 
        <Navigator screenOptions={{headerShown: false}}>
            <Screen
            name='home'
            component={Home}
            />
            <Screen
            name='skills'
            component={Skills}
            />
        </Navigator>
    )
}

