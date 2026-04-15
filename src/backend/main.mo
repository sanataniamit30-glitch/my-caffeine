import Types "types/japa-counter";
import JapaLib "lib/japa-counter";
import JapaApi "mixins/japa-counter-api";

import List "mo:core/List";




actor {
  let members = JapaLib.initMembers();
  let globals : Types.AppGlobals = { var logoImage = null };
  let auditLog = List.empty<Types.ManualEntryLog>();
  let chatMessages = List.empty<Types.ChatMessage>();

  include JapaApi(members, globals, auditLog, chatMessages);
};
