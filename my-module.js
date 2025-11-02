/**
 * Merges discontinuous time ranges within a given threshold.
 * 
 * @param {Array<[number, number]>} ranges - Array of [start, end) ranges (unsorted, may overlap)
 * @param {number} threshold - Max gap (in ms) allowed between ranges to still be merged
 * @returns {Array<[number, number]>} - Sorted, non-overlapping merged ranges
 */

const mergeTimeRanges = (ranges, threshold) => {
  if (!Array.isArray(ranges) || ranges.length === 0) return [];

  // Step 1: Sort ranges by start time
  const sorted = [...ranges].sort((a, b) => a[0] - b[0]);

  // Step 2: Initialize the merged array with the first range
  const merged = [sorted[0]];

  // Step 3: Iterate through sorted ranges
  for (let i = 1; i < sorted.length; i++) {
    const prev = merged[merged.length - 1];
    const current = sorted[i];

    // Check the gap between consecutive ranges
    const gap = current[0] - prev[1];

    // Step 4: If ranges overlap or gap <= threshold, merge them
    if (gap <= threshold) {
      prev[1] = Math.max(prev[1], current[1]);
    } else {
      merged.push(current);
    }
  }

  return merged;
};

module.exports = {
  mergeTimeRanges
};
