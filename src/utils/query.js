export function buildQueryObject(searchParams){
  return Object.fromEntries(searchParams instanceof URLSearchParams ? searchParams.entries() : Object.entries(searchParams))
}
