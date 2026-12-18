export const APPLICATION_STATUES= [
    "applied", "interview", "offer", "rejected", "no_respose"
] as const;
export type ApplicationStatus= (typeof APPLICATION_STATUES)[number];