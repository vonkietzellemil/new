import { EVENTS } from "../core/constants.js";

export class GestureManager {
  constructor(events){
    this.events = events;

    this.startX = 0;
    this.startY = 0;
    this.currentX = 0;
    this.currentY = 0;
    this.startTime = 0;
    this.longPressTimer = null;
    this.isPanning = false;
    this.active = false;

    this.setupListeners();
  }

  setupListeners(){
    window.addEventListener('pointerdown', this.handleStart);
    window.addEventListener('pointermove', this.handleMove);
    window.addEventListener('pointerup', this.handleUp);
  }
  
  handleStart(evt){
    this.startX = evt.clientX;
    this.startY = evt.clientY;
    this.startTime = performance.now();

    this.events.emit(EVENTS.INPUT_START, {
      x: evt.clientX,
      y: evt.clientY,
      time: this.startTime
    });
  };
  handleMove(evt){
    if (!this.active) return;

    const dx = evt.clientX - this.startX;
    const dy = evt.clientY - this.startY;

    if (!this.isPanning) {
      const distance = Math.hypot(dx, dy);

      if (distance < PAN_THRESHOLD) {
        return;
      }

      this.isPanning = true;

      this.events.emit(EVENTS.PAN_START, {
        x: evt.clientX,
        y: evt.clientY,
        dx,
        dy
      });
    }

    this.events.emit(EVENTS.PAN_MOVE, {
      x: evt.clientX,
      y: evt.clientY,
      dx,
      dy
    });
  }
  handleUp(evt){
    if (!this.active) return;

    const dx = evt.clientX - this.startX;
    const dy = evt.clientY - this.startY;
    const dt = performance.now() - this.startTime;

    if (this.isPanning) {
      this.events.emit(EVENTS.PAN_END, {
        x: evt.clientX,
        y: evt.clientY,
        dx,
        dy,
        dt
      });
    }

    this.active = false;
    this.isPanning = false;
  }
}

// recognizers
class SwipeRecognizer {
  constructor(events, behaviour) {
    events.on(EVENTS.INPUT_END, this.handleEnd);
  }

  handleEnd({ dx, dt }){
    if (Math.abs(dx) > 80 && dt < 300) {
      this.events.emit(dx > 0 ? "swiperight" : "swipeleft");
    }
  }
}


// features/ behaviours
class PagesBack {
  constructor(events) {
    events.on(EVENTS.INPUT_END, this.handleEnd);
  }

  handleEnd({ dx, dt }){
    if (Math.abs(dx) > 80 && dt < 300) {
      this.events.emit(dx > 0 ? "swiperight" : "swipeleft");
    }
  }
}



// pointerdown
//     ↓
// INPUT_START
//     ↓
// pointermove
//     ↓
// "Has moved far enough to be a pan?"
//     ↓ yes
// PAN_START
//     ↓
// PAN_MOVE ──────┐
// PAN_MOVE       │ continuous
// PAN_MOVE       │
// PAN_MOVE ──────┘
//     ↓
// pointerup
//     ↓
// PAN_END
//     ↓
// Was it fast/far enough?
//     ↓ yes
// SWIPE_LEFT / SWIPE_RIGHT