import {edges, type Id} from './data'

export function neighbors(id: Id): Id[] {
  return edges.flatMap(([a,b]) => a === id ? [b] : b === id ? [a] : [])
}

// В демо ребро можно пройти в обе стороны. Первый найденный путь — кратчайший.
export function findPath(from: Id, to: Id): Id[] {
  const queue: Id[][] = [[from]]
  const seen = new Set<Id>([from])
  for (const path of queue) {
    const current = path[path.length - 1]
    if (current === to) return path
    for (const next of neighbors(current)) {
      if (seen.has(next)) continue
      seen.add(next)
      queue.push([...path, next])
    }
  }
  return []
}
