export const utils = {
  isAnyInputFocused,
  getNested,
  reactive
};

function isAnyInputFocused() { return ['INPUT', 'TEXTAREA'].includes(document.activeElement.tagName); }

function getNested(obj, path) {
  if (!obj || !path) return undefined; 
  
  const keys = path.split('.');
  return keys.reduce((currentObj, key) => {
    if (currentObj && currentObj.hasOwnProperty(key)) {
      return currentObj[key];
    } else {
      currentObj = undefined;
    }
  }, obj);
}

function reactive(target, onChange) {
  if (typeof target !== 'object' || target === null) return target;

  return new Proxy(target, {
    get(obj, prop) {
      const val = Reflect.get(obj, prop);
      return (typeof val === 'object' && val !== null)
        ? reactive(val, onChange)
        : val;
    },
    set(obj, prop, val) {
      obj[prop] = val;
      onChange();
      return true;
    },
    deleteProperty(obj, prop) {
      delete obj[prop];
      onChange();
      return true;
    }
  });
}