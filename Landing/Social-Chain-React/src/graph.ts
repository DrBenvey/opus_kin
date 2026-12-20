import {edges, type Id} from './data'

export function neighbors(id: Id): Id[] {
  return edges.flatMap(([a,b]) => a === id ? [b] : b === id ? [a] : [])
}
