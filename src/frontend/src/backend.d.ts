import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type MemberId = string;
export type Timestamp = bigint;
export interface ManualEntryLog {
    memberId: MemberId;
    entryType: string;
    oldCount: bigint;
    diff: bigint;
    newCount: bigint;
    timestamp: Timestamp;
}
export interface ChatMessage {
    id: string;
    content: string;
    timestamp: bigint;
    senderName: string;
    senderId: string;
}
export interface MemberInfo {
    id: MemberId;
    allTimeCount: bigint;
    monthlyCount: bigint;
    nameHindi: string;
    rank: bigint;
    role: string;
    lastUpdated: Timestamp;
    nameEnglish: string;
    settings: MemberSettings;
    weeklyRank: bigint;
    weeklyCount: bigint;
    monthlyRank: bigint;
}
export interface MemberSettings {
    autoSpeed: number;
    hapticEnabled: boolean;
}
export interface backendInterface {
    getAllMembers(): Promise<Array<MemberInfo>>;
    getAllMembersWithStats(): Promise<Array<MemberInfo>>;
    getAppLogo(): Promise<Uint8Array | null>;
    getChatMessages(): Promise<Array<ChatMessage>>;
    getManualEntries(): Promise<Array<ManualEntryLog>>;
    getMemberBackground(memberId: MemberId): Promise<Uint8Array | null>;
    incrementJapa(memberId: MemberId, amount: bigint): Promise<void>;
    sendChatMessage(senderId: string, senderName: string, content: string): Promise<void>;
    setAppLogo(image: Uint8Array | null): Promise<void>;
    setJapa(memberId: MemberId, newCount: bigint): Promise<void>;
    setMemberBackground(memberId: MemberId, image: Uint8Array | null): Promise<void>;
    setMemberName(memberId: MemberId, nameHindi: string, nameEnglish: string): Promise<boolean>;
    updateMemberSettings(memberId: MemberId, settings: MemberSettings): Promise<void>;
}
