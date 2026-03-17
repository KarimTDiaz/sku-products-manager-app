
import { Status } from "@/domain/items";
import { useState } from "react";

export const useDecision = (status: Status) => {
    console.log(status);
    const isRejected = status === Status.CLIENT_REJECTED;
    const isApproved = status === Status.APPROVED;

    const initDecision = isRejected ? 'reject' : isApproved ? 'approve' : 'none';

    const [decision, setDecision] = useState<'none' | 'reject' | 'approve'>(initDecision);

    return { decision, setDecision };
};