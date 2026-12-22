const mongoose = require('mongoose');

const eventSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'An event must have a title'],
      trim: true,
      maxlength: [120, 'Title must be 120 characters or fewer'],
    },
    slug: {
      type: String,
      unique: true,
      lowercase: true,
      index: true,
    },
    summary: {
      type: String,
      trim: true,
      maxlength: [300, 'Summary must be 300 characters or fewer'],
    },
    description: {
      type: String,
      trim: true,
    },

    // Schedule & lifecycle
    eventDate: {
      type: Date,
      required: [true, 'Event date is required'],
    },
    startTime: {
      type: String, // e.g. "06:30" (24h local time)
      required: [true, 'Start time is required'],
    },
    checkInMinutesBefore: {
      type: Number,
      default: 15,
      min: 0,
    },
    status: {
      type: String,
      enum: ['draft', 'published', 'cancelled', 'completed'],
      default: 'draft',
    },

    // Run specs
    distanceKm: {
      type: Number,
      required: [true, 'Distance in km is required'],
      min: [0.5, 'Distance must be at least 0.5 km'],
    },
    paceGroup: {
      type: String,
      enum: ['easy', 'tempo', 'interval', 'social', 'all-paces'],
      default: 'social',
    },
    targetPaceMinPerKm: {
      type: String, // e.g. "5:30 - 6:00"
      trim: true,
    },

    // Meeting point & route (GeoJSON for map/radius queries)
    meetingPoint: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [longitude, latitude]
        required: true,
      },
      label: {
        type: String,
        required: true,
        trim: true,
      },
      address: String,
    },
    routeUrl: String, // Strava / GPX / Google Maps link

    // Capacity & pricing
    maxParticipants: {
      type: Number,
      required: true,
      min: 1,
    },
    registeredCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    isFree: {
      type: Boolean,
      default: true,
    },
    feeInr: {
      type: Number,
      default: 0,
      min: 0,
    },

    // Lightweight cafe collaboration hook (no separate Cafe collection required yet)
    cafeCollab: {
      isEnabled: {
        type: Boolean,
        default: false,
      },
      cafeId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'Cafe', // add later when you model cafes
        default: null,
      },
      cafeName: {
        type: String,
        trim: true,
      },
      finishAtCafe: {
        type: Boolean,
        default: true,
      },
      perkSummary: {
        type: String, // e.g. "15% off espresso + pastry for finishers"
        trim: true,
      },
    },

    // Media & requirements
    coverImage: String,
    requirements: {
      hydrationRequired: { type: Boolean, default: true },
      reflectiveGearRequired: { type: Boolean, default: false },
      notes: String,
    },
  },
  {
    timestamps: true,
    toJSON: { virtuals: true },
    toObject: { virtuals: true },
  }
);

// eventSchema.index({ eventDate: 1, status: 1 });
// eventSchema.index({ 'meetingPoint.coordinates': '2dsphere' });

// eventSchema.virtual('spotsRemaining').get(function spotsRemaining() {
//   return Math.max(0, this.maxParticipants - this.registeredCount);
// });

// eventSchema.pre('validate', function generateSlug(next) {
//   if (this.title && !this.slug) {
//     this.slug = this.title
//       .toLowerCase()
//       .replace(/[^a-z0-9]+/g, '-')
//       .replace(/(^-|-$)/g, '');
//   }
//   next();
// });

const Event = mongoose.model('Event', eventSchema);
module.exports = Event;