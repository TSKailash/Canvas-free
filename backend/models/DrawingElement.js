const mongoose = require('mongoose');

const drawingElementSchema = new mongoose.Schema({
  pageId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'CanvasPage',
    required: true
  },
  type: {
    type: String,
    enum: ['rectangle', 'circle', 'line', 'text', 'arrow', 'image'],
    required: true
  },
  position: {
    x: { type: Number, required: true },
    y: { type: Number, required: true }
  },
  dimensions: {
    width: { type: Number, default: 0 },
    height: { type: Number, default: 0 }
  },
  strokeColor: { type: String, default: '#000000' },
  fillColor:   { type: String, default: '#ffffff' },
  strokeWidth: { type: Number, default: 2 },
  rotation:    { type: Number, default: 0 },
  text:        { type: String, default: '' },
  zIndex:      { type: Number, default: 1 },
  createdAt:   { type: Date, default: Date.now },
  updatedAt:   { type: Date, default: Date.now }
});

module.exports = mongoose.model('DrawingElement', drawingElementSchema);
