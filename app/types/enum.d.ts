export {
  FormMode,
  Size,
  Notifier,
  Role,
  App,
  Permission,
  UserType,
  RoomType,
  RoomStyle,
  BookingStatus,
  MeetingStatus,
  MeetingInvitationStatus,
  FileType,
};

declare global {
  type FormMode = "add" | "edit";
  type Size =
    | "xs"
    | "sm"
    | "md"
    | "lg"
    | "xl"
    | "2xl"
    | "3xl"
    | "4xl"
    | "5xl"
    | "6xl"
    | "7xl";
  type Notifier =
    | "success"
    | "info"
    | "warning"
    | "error"
    | "delete"
    | "custom";

  type UserType = "internal" | "external";

  type Role = "admin" | "user";

  type AppPage = "home" | "meeting" | "booking" | "stat" | "setting";

  type Permission =
    | "manage_user"
    | "manage_ref_meeting"
    | "manage_ref_booking"
    | "manage_booking"
    | "manage_meeting"
    | "manage_resolution";

  type RoomType =
    | "conference_room"
    | "training_room"
    | "hall"
    | "auditorium"
    | "courtyard"
    | "stadium"
    | "field";

  type ArrangementType = "theater" | "class_room" | "u_shape" | "other";

  type RoomStyle = "flat" | "slope" | "ushape";

  type BookingStatus = "wait" | "approve" | "reject" | "cancel" | "disable";

  type MeetingStatus = "draft" | "waiting" | "ongoing" | "canceled" | "closed";

  type MeetingInvitationStatus = "waiting" | "accepted" | "rejected";

  type FileType =
    | "agenda"
    | "document"
    | "report"
    | "presentation"
    | "other"
    | "follow_up";

  type Votes = "accept" | "reject" | "no_vote";

  type FollowUpType = "comment" | "summary";
  type FollowUpStatus =
    | "acknowledged"
    | "implemented"
    | "urgent"
    | "considered";
}
