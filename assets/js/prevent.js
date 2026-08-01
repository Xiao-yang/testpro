// throttle function
// 节流的思想是，无论事件触发频率多高，都按照一定的频率执行事件。
export function throttle(func, delay) {
  let throttling = false;
  return function() {
    const context = this;
    const args = arguments;
    if (!throttling) {
      throttling = true;
      func.apply(context, args);
      setTimeout(() => {
        throttling = false;
      }, delay);
    }
  };
}
// debounce function
// 防抖的思想是，当事件触发后，等待一段时间，如果这段时间内没有再次触发该事件，则执行该事件。如果在等待时间内再次触发了事件，则重新计时。
export function debounce(func, delay) {
  let timer;
  return function() {
    const context = this;
    const args = arguments;
    clearTimeout(timer);
    timer = setTimeout(() => {
      func.apply(context, args);
    }, delay);
  };
}