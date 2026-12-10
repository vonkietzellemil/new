export const utils = {
  isAnyInputFocused,
  getNested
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