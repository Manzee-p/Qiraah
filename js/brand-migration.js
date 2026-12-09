(function () {
  const migrateKeys = (storage) => {
    for (let i = 0; i < storage.length; i += 1) {
      const oldKey = storage.key(i);
      if (!oldKey || !oldKey.toLowerCase().startsWith('tartil')) continue;
      const newKey = `qiraah${oldKey.slice(6)}`;
      if (storage.getItem(newKey) === null) {
        storage.setItem(newKey, storage.getItem(oldKey));
      }
    }
  };

  try {
    migrateKeys(window.localStorage);
    migrateKeys(window.sessionStorage);
  } catch (error) {
    // Storage may be unavailable in private browsing contexts.
  }
})();
