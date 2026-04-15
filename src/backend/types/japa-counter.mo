import Common "common";

module {
  public type MemberId = Common.MemberId;
  public type Timestamp = Common.Timestamp;

  public type MemberSettings = {
    hapticEnabled : Bool;
    autoSpeed : Float; // japa per second in auto mode
  };

  public type MemberState = {
    id : MemberId;
    var nameHindi : Text;
    var nameEnglish : Text;
    role : Text;
    var japaCount : Nat;
    var weeklyCount : Nat;
    var monthlyCount : Nat;
    var lastResetWeek : Int;
    var lastResetMonth : Int;
    var lastUpdated : Timestamp;
    var settings : MemberSettings;
    var backgroundImage : ?Blob; // per-member custom background
  };

  // Shared (API boundary) version — no var fields, no Blob in list responses
  public type MemberInfo = {
    id : MemberId;
    nameHindi : Text;
    nameEnglish : Text;
    role : Text;
    allTimeCount : Nat;   // = japaCount total
    weeklyCount : Nat;
    monthlyCount : Nat;
    rank : Nat;           // all-time rank
    weeklyRank : Nat;
    monthlyRank : Nat;
    lastUpdated : Timestamp;
    settings : MemberSettings;
  };

  // Manual entry audit log
  public type ManualEntryLog = {
    memberId : MemberId;
    oldCount : Nat;
    newCount : Nat;
    diff : Nat;
    timestamp : Timestamp;
    entryType : Text; // "manual" | "voice" | "auto"
  };

  public type AppGlobals = {
    var logoImage : ?Blob;
  };

  // Chat message for internal team chat
  public type ChatMessage = {
    id : Text;
    senderId : Text;
    senderName : Text;
    content : Text;
    timestamp : Int;
  };
};
