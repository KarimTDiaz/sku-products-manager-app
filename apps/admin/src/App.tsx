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


firebaseEmulate();
export const App = () => (
  <Admin layout={Layout} dataProvider={baseDataProvider} authProvider={authProvider}>
    <Resource
      name="users"
      list={ListGuesser}
      edit={EditGuesser}
      show={ShowGuesser}
    />
  </Admin>
);




