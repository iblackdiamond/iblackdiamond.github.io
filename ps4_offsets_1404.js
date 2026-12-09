/**
 * BLACKDIAMOND / PS4 Firmware 14.04
 * Offset verification manifest (NOT an exploit).
 * Source reference: ps4_offsets_1402.js (FW 14.02 only).
 * No addresses are asserted valid for FW 14.04.
 * Do not substitute 14.02 offsets or enable a payload launcher.
 */
(function (root) {
  'use strict';
  var manifest = {
    project: 'BLACKDIAMOND nexHEN',
    firmware: '14.04',
    sourceFirmware: '14.02',
    status: 'UNVERIFIED',
    exploitReady: false,
    sourceBinaryHash: null,
    offsets: {
      wk_POP_RDI_RET: null,
      wk_POP_RSI_RET: null,
      wk_POP_RDX_RET: null,
      wk_POP_RAX_RET: null,
      wk_LEAVE_RET: null,
      wk_POP_RCX_RET: null,
      wk_expm1_builtin: null
    },
    notes: 'All 14.04 offsets require verification against an authentic 14.04 WebKit binary.'
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = manifest;
  else root.BLACKDIAMOND_FW_1404 = manifest;
}(this));
