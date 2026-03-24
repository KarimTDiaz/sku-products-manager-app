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
import { ItemsList, VideoShow } from "./resources/items";
import { adminTheme } from "./theme";


firebaseEmulate();


export const App = () => (
  <Admin layout={Layout} theme={adminTheme} dataProvider={baseDataProvider} authProvider={authProvider}>
    <Resource
      name="requests"
      list={RequestsList}
      show={ShowRequest}
    />
    <Resource
      name="items"
      list={ItemsList}
      show={VideoShow}
    />
    <Resource
      name="users"
      list={ListGuesser}
      edit={EditGuesser}
      show={ShowGuesser}
    />
  </Admin>
);




