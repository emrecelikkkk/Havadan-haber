/* Pure wind-data normalization shared by the UI and tests. */
(function (root) {
  'use strict';
  function finite(value) {
    if (value === null || value === undefined || value === '') return null;
    const n = Number(value);
    return Number.isFinite(n) ? n : null;
  }
  function direction(value) {
    const n = finite(value);
    return n === null ? null : ((n % 360) + 360) % 360;
  }
  function firstDefined(object, keys) {
    for (const key of keys) {
      if (object && object[key] !== null && object[key] !== undefined) return object[key];
    }
    return null;
  }
  function readWindData(current, hourly, index) {
    current = current || {};
    hourly = hourly || {};
    const at = (base) => {
      const values = firstDefined(hourly, [base + '_best_match', base]);
      return Array.isArray(values) ? finite(values[index]) : null;
    };
    const from10 = direction(firstDefined(current, ['wind_direction_10m_best_match', 'wind_direction_10m']));
    const from80 = direction(at('wind_direction_80m'));
    const speed10 = finite(firstDefined(current, ['wind_speed_10m_best_match', 'wind_speed_10m']));
    const gust10 = finite(firstDefined(current, ['wind_gusts_10m_best_match', 'wind_gusts_10m']));
    const speed80 = at('wind_speed_80m');
    return {
      speed10m: speed10,
      gust10m: gust10,
      from10mDeg: from10,
      to10mDeg: from10 === null ? null : (from10 + 180) % 360,
      speed80m: speed80,
      from80mDeg: from80,
      to80mDeg: from80 === null ? null : (from80 + 180) % 360,
      calm: speed10 !== null && speed10 < 1
    };
  }
  root.readWindData = readWindData;
  if (typeof module !== 'undefined' && module.exports) module.exports = { readWindData };
})(typeof globalThis !== 'undefined' ? globalThis : this);
