/* LPN Field AI — Offline IndexedDB Storage Layer (with localStorage fallback) */
(function (root) {
  'use strict';

  var DB_NAME = 'lpn_field_ai_db';
  var DB_VERSION = 1;
  var STORE_FEATURES = 'features';
  var STORE_SETTINGS = 'settings';
  var LS_FALLBACK_FEATURES = 'lpn_field_ai_features_fb';
  var LS_FALLBACK_SETTINGS = 'lpn_field_ai_settings_fb';

  var _db = null;
  var _useFallback = false;

  function openDb() {
    if (_db) return Promise.resolve(_db);
    if (_useFallback || typeof indexedDB === 'undefined') {
      _useFallback = true;
      return Promise.resolve(null);
    }
    return new Promise(function (resolve) {
      try {
        var req = indexedDB.open(DB_NAME, DB_VERSION);
        req.onupgradeneeded = function (ev) {
          var db = ev.target.result;
          if (!db.objectStoreNames.contains(STORE_FEATURES)) {
            db.createObjectStore(STORE_FEATURES, { keyPath: 'id' });
          }
          if (!db.objectStoreNames.contains(STORE_SETTINGS)) {
            db.createObjectStore(STORE_SETTINGS, { keyPath: 'key' });
          }
        };
        req.onsuccess = function (ev) {
          _db = ev.target.result;
          resolve(_db);
        };
        req.onerror = function () {
          _useFallback = true;
          resolve(null);
        };
      } catch (_err) {
        _useFallback = true;
        resolve(null);
      }
    });
  }

  function lsRead(key, def) {
    try {
      var raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : def;
    } catch (_e) {
      return def;
    }
  }

  function lsWrite(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
      return true;
    } catch (_e) {
      return false;
    }
  }

  function saveFeature(feature) {
    if (!feature || !feature.id) {
      return Promise.reject(new Error('Feature thiếu trường id'));
    }
    return openDb().then(function (db) {
      if (!db) {
        var arr = lsRead(LS_FALLBACK_FEATURES, []);
        var idx = arr.findIndex(function (x) { return x.id === feature.id; });
        if (idx >= 0) arr[idx] = feature;
        else arr.push(feature);
        lsWrite(LS_FALLBACK_FEATURES, arr);
        return feature;
      }
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_FEATURES, 'readwrite');
        tx.objectStore(STORE_FEATURES).put(feature);
        tx.oncomplete = function () { resolve(feature); };
        tx.onerror = function () { reject(tx.error || new Error('Lỗi lưu IndexedDB')); };
      });
    });
  }

  function getAllFeatures() {
    return openDb().then(function (db) {
      if (!db) {
        return lsRead(LS_FALLBACK_FEATURES, []);
      }
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_FEATURES, 'readonly');
        var req = tx.objectStore(STORE_FEATURES).getAll();
        req.onsuccess = function () {
          var list = req.result || [];
          list.sort(function (a, b) {
            var ta = (a.properties && a.properties.createdAt) || '';
            var tb = (b.properties && b.properties.createdAt) || '';
            return tb.localeCompare(ta);
          });
          resolve(list);
        };
        req.onerror = function () { resolve([]); };
      });
    });
  }

  function deleteFeature(id) {
    return openDb().then(function (db) {
      if (!db) {
        var arr = lsRead(LS_FALLBACK_FEATURES, []).filter(function (x) { return x.id !== id; });
        lsWrite(LS_FALLBACK_FEATURES, arr);
        return true;
      }
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_FEATURES, 'readwrite');
        tx.objectStore(STORE_FEATURES).delete(id);
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function clearAll() {
    return openDb().then(function (db) {
      if (!db) {
        lsWrite(LS_FALLBACK_FEATURES, []);
        return true;
      }
      return new Promise(function (resolve, reject) {
        var tx = db.transaction(STORE_FEATURES, 'readwrite');
        tx.objectStore(STORE_FEATURES).clear();
        tx.oncomplete = function () { resolve(true); };
        tx.onerror = function () { reject(tx.error); };
      });
    });
  }

  function getSetting(key, defaultValue) {
    return openDb().then(function (db) {
      if (!db) {
        var obj = lsRead(LS_FALLBACK_SETTINGS, {});
        return (key in obj) ? obj[key] : defaultValue;
      }
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_SETTINGS, 'readonly');
        var req = tx.objectStore(STORE_SETTINGS).get(key);
        req.onsuccess = function () {
          resolve(req.result ? req.result.value : defaultValue);
        };
        req.onerror = function () { resolve(defaultValue); };
      });
    });
  }

  function setSetting(key, value) {
    return openDb().then(function (db) {
      if (!db) {
        var obj = lsRead(LS_FALLBACK_SETTINGS, {});
        obj[key] = value;
        lsWrite(LS_FALLBACK_SETTINGS, obj);
        return value;
      }
      return new Promise(function (resolve) {
        var tx = db.transaction(STORE_SETTINGS, 'readwrite');
        tx.objectStore(STORE_SETTINGS).put({ key: key, value: value });
        tx.oncomplete = function () { resolve(value); };
        tx.onerror = function () { resolve(value); };
      });
    });
  }

  root.LPN_DB = {
    init: openDb,
    saveFeature: saveFeature,
    getAllFeatures: getAllFeatures,
    deleteFeature: deleteFeature,
    clearAll: clearAll,
    getSetting: getSetting,
    setSetting: setSetting,
    isFallback: function () { return _useFallback; }
  };
}(typeof self !== 'undefined' ? self : this));
