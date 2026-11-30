// src/utils/loaderControl.js
let _setLoading = null;

export const loader = {
  register(setLoading) {
    _setLoading = setLoading;
  },
  show() {
    if (_setLoading) _setLoading(true);
  },
  hide() {
    if (_setLoading) _setLoading(false);
  },
};
