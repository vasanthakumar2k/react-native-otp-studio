# Changelog

## 1.1.4

- Fix: the app could hang on Android while typing when a blur view was used. A live blur there re-blurs the screen every frame for every box, and the keyboard slide, the caret blink and the cell animations kept it re-drawing. On Android `BlurComponent` is now ignored unless you pass the new `androidBlur` prop (you still get the translucent glass). With `androidBlur` on, the cursor stops blinking and the box scale, entry animation and glow are turned off. iOS is unchanged.
- Test: render stability tests for the glass path.

## 1.1.3

Glass effect redesign. Same props, new look.

- Glass now looks like the iOS dial pad keys: one flat translucent pane with a hairline border. Removed the brighter top rim and the default glass shadow, which showed up as a second tone inside the box.
- Active, error and success boxes get a slightly thicker border; the active box gets a slightly brighter fill.
- Works on every shape (square, rounded, circle, pill, underline) and every input type, on iOS and Android.
- Light glass digits are now white (like the dial pad) with a faint text shadow so they stay readable over bright photos. Pass `textColor` to change it.
- `BlurComponent` is clipped to the box shape on iOS and Android.

## 1.1.2

- Docs: added a Version support table (React, React Native, Node, npm, nvm, Gradle, SDK, iOS and Xcode minimum and maximum versions).

## 1.1.0

Everything new is opt-in. Existing props keep their defaults, so current apps behave the same.

### Added
- `success`, `successColor`, `successCellStyle`: green "code accepted" state with a small pop.
- `onVerify`: optional async verify step. Pauses typing while it runs, never sends the same code twice in a row, and shows success or error from the result.
- `completeDelay`: wait before `onComplete` / `onVerify`.
- `maskDelay`: show the last typed character briefly before masking it.
- `vibrateOnError`: vibrate when `error` turns true (React Native `Vibration`, no dependency).
- `entryAnimation`: `"pop"` or `"fade"` for each typed character.
- `preset`: `"dark"`, `"minimal"`, `"neon"`.
- `OtpResendTimer` component, `useOtpTimer` hook and `formatOtpTime`.
- `isSuccess` in `OtpCellState` for `renderCell`.
- GitHub Actions: CI on every push, publish to npm on version tags.

### Fixed
- Digits now always run left to right on RTL (Arabic, Hebrew, Urdu) devices.
- Typing a character no longer re-renders every box, only the ones that changed.

## 1.0.2

### Fixed
- Glass effect on Android: no more dark inner square from `elevation` showing through the translucent fill. The half-height shine overlay is replaced by a brighter top rim.

## 1.0.0

- First release.
