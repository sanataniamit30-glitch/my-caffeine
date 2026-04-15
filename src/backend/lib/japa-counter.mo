import Types "../types/japa-counter";
import List "mo:core/List";
import Time "mo:core/Time";
import Array "mo:core/Array";
import Nat "mo:core/Nat";
import Int "mo:core/Int";

module {
  // Initialize the fixed 5-member list
  public func initMembers() : List.List<Types.MemberState> {
    let defaultSettings : Types.MemberSettings = { hapticEnabled = true; autoSpeed = 1.0 };
    let list = List.empty<Types.MemberState>();
    list.add({ id = "amit"; var nameHindi = "अमित"; var nameEnglish = "Amit"; role = "Admin"; var japaCount = 0; var weeklyCount = 0; var monthlyCount = 0; var lastResetWeek : Int = 0; var lastResetMonth : Int = 0; var lastUpdated : Types.Timestamp = 0; var settings = defaultSettings; var backgroundImage : ?Blob = null });
    list.add({ id = "kanu"; var nameHindi = "कानू"; var nameEnglish = "Kanu"; role = "Cashier"; var japaCount = 0; var weeklyCount = 0; var monthlyCount = 0; var lastResetWeek : Int = 0; var lastResetMonth : Int = 0; var lastUpdated : Types.Timestamp = 0; var settings = defaultSettings; var backgroundImage : ?Blob = null });
    list.add({ id = "rajveer"; var nameHindi = "राजवीर"; var nameEnglish = "Rajveer"; role = "Manager"; var japaCount = 0; var weeklyCount = 0; var monthlyCount = 0; var lastResetWeek : Int = 0; var lastResetMonth : Int = 0; var lastUpdated : Types.Timestamp = 0; var settings = defaultSettings; var backgroundImage : ?Blob = null });
    list.add({ id = "shankar"; var nameHindi = "शंकर"; var nameEnglish = "Shankar"; role = "Driver"; var japaCount = 0; var weeklyCount = 0; var monthlyCount = 0; var lastResetWeek : Int = 0; var lastResetMonth : Int = 0; var lastUpdated : Types.Timestamp = 0; var settings = defaultSettings; var backgroundImage : ?Blob = null });
    list.add({ id = "lucky"; var nameHindi = "लकी"; var nameEnglish = "Lucky"; role = "Student"; var japaCount = 0; var weeklyCount = 0; var monthlyCount = 0; var lastResetWeek : Int = 0; var lastResetMonth : Int = 0; var lastUpdated : Types.Timestamp = 0; var settings = defaultSettings; var backgroundImage : ?Blob = null });
    list;
  };

  // Compute ISO week number from nanosecond timestamp
  func isoWeek(now : Types.Timestamp) : Int {
    // Days since Unix epoch (Jan 1 1970 was a Thursday, weekday=4)
    let daysSinceEpoch : Int = now / 86_400_000_000_000;
    // ISO week: weeks start Monday. Jan 1 1970 is Thursday (dow=3 in Mon=0 system)
    (daysSinceEpoch + 3) / 7;
  };

  // Compute month-bucket: year*12 + month(0-based) from nanosecond timestamp
  func monthBucket(now : Types.Timestamp) : Int {
    let secondsSinceEpoch : Int = now / 1_000_000_000;
    // Approximate: 365.25 * 24 * 3600 seconds per year
    let year : Int = secondsSinceEpoch / 31_557_600 + 1970;
    let secondsInYear : Int = secondsSinceEpoch - (year - 1970) * 31_557_600;
    let month : Int = secondsInYear / 2_629_800; // ~30.4375 days
    year * 12 + month;
  };

  // Increment japa count for a member by `amount`; also updates weeklyCount, monthlyCount, lastUpdated
  public func incrementCount(
    members : List.List<Types.MemberState>,
    memberId : Types.MemberId,
    amount : Nat,
    now : Types.Timestamp,
  ) {
    let week = isoWeek(now);
    let month = monthBucket(now);
    members.mapInPlace(func(m) {
      if (m.id == memberId) {
        if (m.lastResetWeek != week) {
          m.weeklyCount := 0;
          m.lastResetWeek := week;
        };
        if (m.lastResetMonth != month) {
          m.monthlyCount := 0;
          m.lastResetMonth := month;
        };
        m.japaCount := m.japaCount + amount;
        m.weeklyCount := m.weeklyCount + amount;
        m.monthlyCount := m.monthlyCount + amount;
        m.lastUpdated := now;
      };
      m;
    });
  };

  // Set japa count directly for a member (manual entry); logs diff to auditLog; updates weekly/monthly
  public func setCount(
    members : List.List<Types.MemberState>,
    memberId : Types.MemberId,
    newCount : Nat,
    auditLog : List.List<Types.ManualEntryLog>,
    now : Types.Timestamp,
  ) {
    let week = isoWeek(now);
    let month = monthBucket(now);
    members.mapInPlace(func(m) {
      if (m.id == memberId) {
        let oldCount = m.japaCount;
        let diff = if (newCount >= oldCount) { newCount - oldCount } else { 0 };
        auditLog.add({
          memberId = memberId;
          oldCount = oldCount;
          newCount = newCount;
          diff = diff;
          timestamp = now;
          entryType = "manual";
        });
        if (m.lastResetWeek != week) {
          m.weeklyCount := 0;
          m.lastResetWeek := week;
        };
        if (m.lastResetMonth != month) {
          m.monthlyCount := 0;
          m.lastResetMonth := month;
        };
        if (newCount >= oldCount) {
          m.weeklyCount := m.weeklyCount + diff;
          m.monthlyCount := m.monthlyCount + diff;
        };
        m.japaCount := newCount;
        m.lastUpdated := now;
      };
      m;
    });
  };

  // Update nameHindi and nameEnglish for a member; returns false if not found
  public func setMemberName(
    members : List.List<Types.MemberState>,
    memberId : Types.MemberId,
    nameHindi : Text,
    nameEnglish : Text,
  ) : Bool {
    var found = false;
    members.mapInPlace(func(m) {
      if (m.id == memberId) {
        m.nameHindi := nameHindi;
        m.nameEnglish := nameEnglish;
        found := true;
      };
      m;
    });
    found;
  };

  // Get all members with their counts and computed ranks (sorted by allTimeCount desc)
  public func getAllMembersRanked(
    members : List.List<Types.MemberState>
  ) : [Types.MemberInfo] {
    let arr = members.toArray();
    // Sort by japaCount descending for all-time rank
    let sortedAllTime = arr.sort(func(a, b) {
      if (a.japaCount > b.japaCount) { #less }
      else if (a.japaCount < b.japaCount) { #greater }
      else { #equal }
    });
    // Sort by weeklyCount descending
    let sortedWeekly = arr.sort(func(a, b) {
      if (a.weeklyCount > b.weeklyCount) { #less }
      else if (a.weeklyCount < b.weeklyCount) { #greater }
      else { #equal }
    });
    // Sort by monthlyCount descending
    let sortedMonthly = arr.sort(func(a, b) {
      if (a.monthlyCount > b.monthlyCount) { #less }
      else if (a.monthlyCount < b.monthlyCount) { #greater }
      else { #equal }
    });

    // Build rank lookup by id
    arr.map<Types.MemberState, Types.MemberInfo>(func(m) {
      var allTimeRank : Nat = 1;
      var weeklyRank : Nat = 1;
      var monthlyRank : Nat = 1;
      var i : Nat = 0;
      while (i < sortedAllTime.size()) {
        if (sortedAllTime[i].id == m.id) { allTimeRank := i + 1 };
        i += 1;
      };
      i := 0;
      while (i < sortedWeekly.size()) {
        if (sortedWeekly[i].id == m.id) { weeklyRank := i + 1 };
        i += 1;
      };
      i := 0;
      while (i < sortedMonthly.size()) {
        if (sortedMonthly[i].id == m.id) { monthlyRank := i + 1 };
        i += 1;
      };
      {
        id = m.id;
        nameHindi = m.nameHindi;
        nameEnglish = m.nameEnglish;
        role = m.role;
        allTimeCount = m.japaCount;
        weeklyCount = m.weeklyCount;
        monthlyCount = m.monthlyCount;
        rank = allTimeRank;
        weeklyRank = weeklyRank;
        monthlyRank = monthlyRank;
        lastUpdated = m.lastUpdated;
        settings = m.settings;
      };
    });
  };

  // Update settings for a member
  public func updateSettings(
    members : List.List<Types.MemberState>,
    memberId : Types.MemberId,
    settings : Types.MemberSettings,
  ) {
    members.mapInPlace(func(m) {
      if (m.id == memberId) {
        m.settings := settings;
      };
      m;
    });
  };

  // Set background image blob for a member
  public func setBackgroundImage(
    members : List.List<Types.MemberState>,
    memberId : Types.MemberId,
    image : ?Blob,
  ) {
    members.mapInPlace(func(m) {
      if (m.id == memberId) {
        m.backgroundImage := image;
      };
      m;
    });
  };

  // Get background image blob for a member
  public func getBackgroundImage(
    members : List.List<Types.MemberState>,
    memberId : Types.MemberId,
  ) : ?Blob {
    switch (members.find(func(m) { m.id == memberId })) {
      case (?m) { m.backgroundImage };
      case null { null };
    };
  };

  // Set app-level logo image
  public func setLogoImage(globals : Types.AppGlobals, image : ?Blob) {
    globals.logoImage := image;
  };

  // Get app-level logo image
  public func getLogoImage(globals : Types.AppGlobals) : ?Blob {
    globals.logoImage;
  };

  // Return all manual entry audit log entries (full history, chronological)
  public func getManualEntries(
    auditLog : List.List<Types.ManualEntryLog>
  ) : [Types.ManualEntryLog] {
    auditLog.toArray();
  };

  // Send a chat message; stores it capped at 200 messages (drops oldest if over cap)
  public func sendChatMessage(
    chatMessages : List.List<Types.ChatMessage>,
    senderId : Text,
    senderName : Text,
    content : Text,
    now : Int,
  ) {
    let msgId = senderId # "-" # Int.abs(now).toText();
    chatMessages.add({
      id = msgId;
      senderId = senderId;
      senderName = senderName;
      content = content;
      timestamp = now;
    });
    // Cap at 200: if over limit, keep only the newest 200 entries
    let cap = 200;
    let sz = chatMessages.size();
    if (sz > cap) {
      let newest = chatMessages.sliceToArray(sz - cap, sz);
      chatMessages.clear();
      chatMessages.addAll(newest.values());
    };
  };

  // Get all chat messages sorted by timestamp ascending
  public func getChatMessages(
    chatMessages : List.List<Types.ChatMessage>
  ) : [Types.ChatMessage] {
    let arr = chatMessages.toArray();
    arr.sort(func(a, b) {
      if (a.timestamp < b.timestamp) { #less }
      else if (a.timestamp > b.timestamp) { #greater }
      else { #equal }
    });
  };

  // Auto-reset weeklyCount if we are in a new ISO week; no-op otherwise
  public func resetWeeklyIfNeeded(
    members : List.List<Types.MemberState>,
    now : Types.Timestamp,
  ) {
    let week = isoWeek(now);
    members.mapInPlace(func(m) {
      if (m.lastResetWeek != week) {
        m.weeklyCount := 0;
        m.lastResetWeek := week;
      };
      m;
    });
  };

  // Auto-reset monthlyCount if we are in a new calendar month; no-op otherwise
  public func resetMonthlyIfNeeded(
    members : List.List<Types.MemberState>,
    now : Types.Timestamp,
  ) {
    let month = monthBucket(now);
    members.mapInPlace(func(m) {
      if (m.lastResetMonth != month) {
        m.monthlyCount := 0;
        m.lastResetMonth := month;
      };
      m;
    });
  };
};
