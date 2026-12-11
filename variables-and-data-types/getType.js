const getType = (v) =>
  Object.prototype.toString.call(v).slice(8, -1).toLowerCase();

getType(null); // 'null'
getType([]); // 'array'
getType(new Date()); // 'date'
getType(NaN); // 'number'
getType(/a/); // 'regexp'
