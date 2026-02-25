import {
  Admin,
  Resource,
  ListGuesser,
  EditGuesser,
  ShowGuesser,
  nanoLightTheme, nanoDarkTheme
} from "react-admin";
import { Layout } from "./Layout";
import { authProvider, baseDataProvider } from "./providers/firebaseDataProvider";
import { firebaseEmulate } from "./providers/firebaseConfig";
import { RequestsList } from "./resources/requests";
import { ItemsList } from "./resources/items";


firebaseEmulate();


export const App = () => (
  <Admin layout={Layout} dataProvider={baseDataProvider} authProvider={authProvider} theme={nanoLightTheme} darkTheme={nanoDarkTheme}>
    <Resource
      name="requests"
      list={RequestsList}
      show={ShowGuesser}
    />
    <Resource
      name="items"
      list={ItemsList}
    />
    <Resource
      name="users"
      list={ListGuesser}
      edit={EditGuesser}
      show={ShowGuesser}
    />
  </Admin>
);




