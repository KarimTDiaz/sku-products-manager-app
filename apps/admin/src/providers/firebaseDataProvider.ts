import {
  FirebaseDataProvider,
  FirebaseAuthProvider,
} from "react-admin-firebase";
import { getFirebaseConfig } from "./firebaseConfig";
import { addRevisionMethodsBasedOnSingleResource } from "@react-admin/ra-history";
import type { DataProvider } from "react-admin";

const config = getFirebaseConfig();

// All options are optional
const options = {
  // Enable logging of react-admin-firebase
  logging: false,
  // Authentication persistence, defaults to 'session', options are 'session' | 'local' | 'none'
  persistence: "local" as "local",
  // NOTE: Hides 'deleted' records from list views unless overridden by filtering for {deleted: true}
  // Adds 'deleted' meta field for non-destructive deleting functionality
  softDelete: true,
  // Disable the metadata; 'createdate', 'lastupdate', 'createdby', 'updatedby'
  disableMeta: false,
  renameMetaFields: {
    created_at: "createdAt", // default: 'createdate'
    created_by: "createdBy", // default: 'createdby'
    updated_at: "updatedAt", // default: 'lastupdate'
    updated_by: "updatedBy", // default: 'updatedby'
  },
  watch: [],
  associateUsersById: true,
  metaFieldCasing: "camel" as "camel",
  useFileNamesInStorage: false,
  // Prevents document from getting the ID field added as a property
  dontAddIdFieldToDoc: true,
};

export const authProvider = FirebaseAuthProvider(config, options);
export const baseDataProvider = FirebaseDataProvider(config, options);

const dataProviderWithRevisions = addRevisionMethodsBasedOnSingleResource(
  baseDataProvider,
  { resourceName: "revisions" },
);

/**
 * Seeds a "V1" revision the first time an item is saved from the admin: snapshot of
 * Firestore *before* that save (e.g. data produced by Cloud Functions). After that,
 * SimpleFormWithRevision keeps adding revisions for each save as usual.
 */
export const dataProvider: DataProvider = {
  ...dataProviderWithRevisions,
  update: async (resource, params) => {
    if (resource === "items") {
      const id = String(params.id);
      const { data: revisions = [] } = await dataProviderWithRevisions.getRevisions(
        resource,
        { recordId: id },
      );
      if (revisions.length === 0) {
        const { data: recordBeforeFirstEdit } =
          await dataProviderWithRevisions.getOne(resource, { id });
        await dataProviderWithRevisions.addRevision(resource, {
          recordId: id,
          data: recordBeforeFirstEdit,
          authorId: "",
          message: "V1 — Initial state (before first saved edit)",
          description: "",
        });
      }
    }
    return dataProviderWithRevisions.update(resource, params);
  },
};
