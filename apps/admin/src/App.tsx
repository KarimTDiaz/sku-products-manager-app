import {
  Admin,
  Resource,
  ListGuesser,
  EditGuesser,
  ShowGuesser,
} from "react-admin";
import { Layout } from "./Layout";
import { authProvider, baseDataProvider } from "./providers/firebaseDataProvider";
import { firebaseEmulate } from "./providers/firebaseConfig";
import { RequestsList, ShowRequest } from "./resources/requests";
import { ItemsList } from "./resources/items";


firebaseEmulate();


export const App = () => (
  <Admin layout={Layout} dataProvider={baseDataProvider} authProvider={authProvider}>
    <Resource
      name="requests"
      list={RequestsList}
      show={ShowRequest}
    />
    <Resource
      name="items"
      list={ItemsList}
      show={ShowGuesser}
    />
    <Resource
      name="users"
      list={ListGuesser}
      edit={EditGuesser}
      show={ShowGuesser}
    />
  </Admin>
);




