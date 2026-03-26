import { Status } from "@/domain/items";
import { useEffect, useState } from "react";

function statusToDecision(status: Status): 'none' | 'reject' | 'approve' {
    if (status === Status.CLIENT_REJECTED) return 'reject';
    if (status === Status.APPROVED) return 'approve';
    return 'none';
}

export const useDecision = (status: Status) => {
    const [decision, setDecision] = useState<'none' | 'reject' | 'approve'>(() =>
        statusToDecision(status),
    );

    useEffect(() => {
        setDecision(statusToDecision(status));
    }, [status]);

    return { decision, setDecision };
};