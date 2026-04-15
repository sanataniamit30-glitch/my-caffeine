import Types "../types/japa-counter";
import JapaLib "../lib/japa-counter";
import List "mo:core/List";
import Time "mo:core/Time";

mixin (
  members : List.List<Types.MemberState>,
  globals : Types.AppGlobals,
  auditLog : List.List<Types.ManualEntryLog>,
  chatMessages : List.List<Types.ChatMessage>,
) {
  // Increment japa count for a member by the given amount;
  // also increments weeklyCount, monthlyCount and records lastUpdated
  public func incrementJapa(memberId : Types.MemberId, amount : Nat) : async () {
    let now = Time.now();
    JapaLib.resetWeeklyIfNeeded(members, now);
    JapaLib.resetMonthlyIfNeeded(members, now);
    JapaLib.incrementCount(members, memberId, amount, now);
  };

  // Set japa count directly for a member (manual entry override);
  // logs the diff to the audit log and updates weeklyCount/monthlyCount
  public func setJapa(memberId : Types.MemberId, newCount : Nat) : async () {
    let now = Time.now();
    JapaLib.resetWeeklyIfNeeded(members, now);
    JapaLib.resetMonthlyIfNeeded(members, now);
    JapaLib.setCount(members, memberId, newCount, auditLog, now);
  };

  // Get all members with all-time, weekly, monthly counts and live rankings
  public query func getAllMembers() : async [Types.MemberInfo] {
    JapaLib.getAllMembersRanked(members);
  };

  // Get all members — identical to getAllMembers but also returns weekly/monthly stats
  public query func getAllMembersWithStats() : async [Types.MemberInfo] {
    JapaLib.getAllMembersRanked(members);
  };

  // Update a member's Hindi and English name; returns false if memberId not found
  public func setMemberName(memberId : Types.MemberId, nameHindi : Text, nameEnglish : Text) : async Bool {
    JapaLib.setMemberName(members, memberId, nameHindi, nameEnglish);
  };

  // Update per-member settings (haptic feedback, auto-speed)
  public func updateMemberSettings(
    memberId : Types.MemberId,
    settings : Types.MemberSettings,
  ) : async () {
    JapaLib.updateSettings(members, memberId, settings);
  };

  // Set background image for a member (pass null to clear)
  public func setMemberBackground(memberId : Types.MemberId, image : ?Blob) : async () {
    JapaLib.setBackgroundImage(members, memberId, image);
  };

  // Get background image for a member
  public query func getMemberBackground(memberId : Types.MemberId) : async ?Blob {
    JapaLib.getBackgroundImage(members, memberId);
  };

  // Set global app logo image (pass null to clear)
  public func setAppLogo(image : ?Blob) : async () {
    JapaLib.setLogoImage(globals, image);
  };

  // Get global app logo image
  public query func getAppLogo() : async ?Blob {
    JapaLib.getLogoImage(globals);
  };

  // Get all manual entry audit log entries (admin view — full history)
  public query func getManualEntries() : async [Types.ManualEntryLog] {
    JapaLib.getManualEntries(auditLog);
  };

  // Send a chat message to the internal team chat
  public func sendChatMessage(senderId : Text, senderName : Text, content : Text) : async () {
    let now = Time.now();
    JapaLib.sendChatMessage(chatMessages, senderId, senderName, content, now);
  };

  // Get all chat messages sorted by timestamp ascending
  public query func getChatMessages() : async [Types.ChatMessage] {
    JapaLib.getChatMessages(chatMessages);
  };
};
