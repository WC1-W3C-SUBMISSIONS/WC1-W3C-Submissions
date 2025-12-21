/**
 * WC6 Compiler — Build tooling for Concurrent Web
 * @module compiler
 */
const Compiler = {
  version: '0.1.0',
  compile: async (source, options = {}) => {
    return { compiled: true, source, options, timestamp: Date.now() };
  },
  bundle: async (entries) => {
    return { bundled: true, entries: entries.length };
  },
  watch: (dir, callback) => {
    console.log(`Watching ${dir}...`);
    return { watching: true, dir };
  }
};
export default Compiler;
