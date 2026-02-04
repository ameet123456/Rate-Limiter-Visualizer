export function createRateLimiter(limit, windowMs) {
  let requests = [];

  function cleanup(now) {
    const cutoff = now - windowMs;
    while (requests.length && requests[0] < cutoff) {
      requests.shift();
    }
  }

  function attempt(now) {
    cleanup(now);
    if (requests.length >= limit) {
      return false;
    }
    requests.push(now);
    return true;
  }

  function tick(now) {
    cleanup(now);
  }

  function getRequests(now) {
    cleanup(now);
    return [...requests];
  }

  function getRemaining(now) {
    cleanup(now);
    return limit - requests.length;
  }

  function getCooldownMs(now) {
    cleanup(now);
    if (requests.length < limit) return 0;
    return requests[0] + windowMs - now;
  }

  function reset() {
    requests = [];
  }

  return {
    attempt,
    tick,
    getRequests,
    getRemaining,
    getCooldownMs,
    reset,
  };
}
