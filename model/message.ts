import { Schema, model, models, Types, Model } from "mongoose";

/**
 * IMessage represents an anonymous message sent to a user.
 * Sender identity is intentionally not stored.
 */
export interface IMessage {
  _id: Types.ObjectId | string;
  receiverId: Types.ObjectId | string;
  message: string;

  // ✅ AI moderation fields
  status: "approved" | "blocked" | "flagged";
  toxicityScore: number;
  isFlagged: boolean;

  createdAt?: Date;
  updatedAt?: Date;
}

const messageSchema = new Schema<IMessage>(
  {
    // User who will receive the anonymous message
    receiverId: {
      type: Schema.Types.ObjectId,
      ref: "User",
      required: true,
      index: true,
    },

    // Anonymous message content
    message: {
      type: String,
      required: true,
      minlength: [3, "Message must be at least 3 characters long"],
      maxlength: [300, "Message cannot exceed 300 characters"],
      trim: true,
    },

    // ✅ Moderation fields
    status: {
      type: String,
      enum: ["approved", "blocked", "flagged"],
      default: "approved",
      index: true,
    },

    toxicityScore: {
      type: Number,
      default: 0,
      min: 0,
      max: 1,
    },

    isFlagged: {
      type: Boolean,
      default: false,
      index: true,
    },
  },
  {
    timestamps: true,
  }
);

const Message: Model<IMessage> =
  (models.Message as Model<IMessage>) ||
  model<IMessage>("Message", messageSchema);

export default Message;
