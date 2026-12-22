const Event = require('./../models/eventModel');




exports.getAllEvents = async (req, res) => {
    try {
        console.log(req.query);

        const features = new APIFeatures(Event.find(), req.query).filter().sort().limitFields().paginate();

        const events = await features.query;

        res.status(200).json({
            status: 'success',
            results: events.length,
            data: {
                events,
            },
        });
    } catch (err) {
        res.status(400).json({
            status: 'fail',
            message: err
        });
    }
};


const getEvent = async (req, res, next) => {
  try {
    const event = await Event.findOne({ slug: req.params.slug.toLowerCase() });
    if (!event) {
      return res.status(404).json({
        status: 'fail',
        message: 'No event found with that slug',
      });
    }
    res.status(200).json({
      status: 'success',
      data: { event },
    });
  } catch (err) {
    next(err);
  }
};

exports.createEvent = async (req, res) => {
    try {
        const newEvent = await Event.create(req.body);
        res.status(201).json({
            status: 'success',
            data: {
                event: newEvent,
            },
        });
    } catch (err) {
        res.status(400).json({
            status: 'failed',
            message: err
        });
    }
};