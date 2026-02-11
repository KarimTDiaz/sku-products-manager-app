import {
  Admin,
  Resource,
  ListGuesser,
  EditGuesser,
  ShowGuesser,
} from "react-admin";
import { Layout } from "./Layout";
import { firebaseEmulate } from "./providers/firebaseConfig";

firebaseEmulate();

export const App = () => (
  <Admin layout={Layout}>
    <Resource
      name="requests"
      list={ListGuesser}
      edit={EditGuesser}
      show={ShowGuesser}
    />
    <Resource name="mediaout" list={ListGuesser} edit={EditGuesser} show={ShowGuesser} />
    <Resource name="skuitems" list={ListGuesser} edit={EditGuesser} show={ShowGuesser} />
  </Admin>
);
