export function resultOf(sample, stats, products, converged, maxResidual) {
  return { value:sample.mean, standardError:sample.standardError(), probes:stats.probes,
    steps:stats.steps, seed:stats.seed, products, converged, maxResidual };
}
