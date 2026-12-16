import test from 'node:test';
import assert from 'node:assert/strict';
import {
  HOUSE_JOURNEY_CHAPTERS,
  clamp01,
  computeCameraFrameState,
} from './houseScrollLogic';

test('HOUSE_JOURNEY_CHAPTERS covers full 0..1 progress continuously across 10 chapters', () => {
  assert.equal(HOUSE_JOURNEY_CHAPTERS.length, 10);
  assert.equal(HOUSE_JOURNEY_CHAPTERS[0].startProgress, 0);
  assert.equal(
    HOUSE_JOURNEY_CHAPTERS[HOUSE_JOURNEY_CHAPTERS.length - 1].endProgress,
    1
  );

  for (let i = 1; i < HOUSE_JOURNEY_CHAPTERS.length; i++) {
    assert.equal(
      HOUSE_JOURNEY_CHAPTERS[i].startProgress,
      HOUSE_JOURNEY_CHAPTERS[i - 1].endProgress
    );
  }
});

test('clamp01 bounds inputs safely', () => {
  assert.equal(clamp01(-0.5), 0);
  assert.equal(clamp01(1.4), 1);
  assert.equal(clamp01(Number.NaN), 0);
  assert.equal(clamp01(0.42), 0.42);
});

test('computeCameraFrameState transitions smoothly through entrance portal and rooms', () => {
  const start = computeCameraFrameState(0);
  assert.equal(start.chapterIndex, 0);
  assert.equal(start.primaryImageKey, 'exterior');
  assert.equal(start.portalOpenAmount, 0);

  const portal = computeCameraFrameState(0.35);
  assert.equal(portal.chapterIndex, 3);
  assert.equal(portal.primaryImageKey, 'entranceLiving');
  assert.ok(portal.portalOpenAmount > 0.5);

  const livingRoomLate = computeCameraFrameState(0.5);
  assert.equal(livingRoomLate.chapterIndex, 4);
  assert.equal(livingRoomLate.primaryImageKey, 'entranceLiving');
  assert.equal(livingRoomLate.blendFactor, 0);

  const kitchen = computeCameraFrameState(0.58);
  assert.equal(kitchen.chapterIndex, 5);
  assert.equal(kitchen.primaryImageKey, 'kitchenDining');

  const end = computeCameraFrameState(1);
  assert.equal(end.chapterIndex, 9);
  assert.equal(end.primaryImageKey, 'exterior');
  assert.equal(end.scale, 1);
});

test('computeCameraFrameState prepares crossfade near chapter image boundary', () => {
  const boundary = computeCameraFrameState(0.295);
  assert.equal(boundary.primaryImageKey, 'exterior');
  assert.equal(boundary.secondaryImageKey, 'entranceLiving');
  assert.ok(boundary.blendFactor > 0.3 && boundary.blendFactor <= 1);
});
