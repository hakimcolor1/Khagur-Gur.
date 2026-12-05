"use client";

// SweetAlert2 presets. The colours and fonts for these popups are set in globals.css.

import Swal from "sweetalert2";

/** Small message at the top of the screen that disappears by itself. */
export const toast = Swal.mixin({
  toast: true,
  position: "top",
  showConfirmButton: false,
  timer: 2200,
  timerProgressBar: true,
});

/** Normal popup in the middle of the screen. Confirm button sits on the right. */
export const dialog = Swal.mixin({
  reverseButtons: true,
});
