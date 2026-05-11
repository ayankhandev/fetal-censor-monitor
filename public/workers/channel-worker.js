self.onmessage = function (e) {
  const { hexValues } = e.data;
  const results = new Array(hexValues.length);
  for (let i = 0; i < hexValues.length; i++) {
    // Convert 6-character hex string to double (24-bit unsigned integer)
    results[i] = parseInt(hexValues[i], 16);
  }
  self.postMessage({ results });
};
