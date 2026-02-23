export const firestoreModelConverter = {
    toFirestore(creative) {
        return creative;
    },
    fromFirestore(snapshot, options) {
        const data = snapshot.data(options);
        return {
            id: snapshot.id,
            _ref: snapshot.ref,
            ...data
        };
    }
};

/* export const creativeConverter = {
    toFirestore(creative) {
        return creative;
    },
    fromFirestore(snapshot, options) {
        const data = firestoreModelConverter.fromFirestore(snapshot, options);
        return {
            ...data,
            ...data.ad
        };
    }
}; */
