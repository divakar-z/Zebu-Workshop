const KEY = 'zebu.registrations'

function read() {
  try {
    return JSON.parse(localStorage.getItem(KEY) || '[]')
  } catch {
    return []
  }
}

function write(list) {
  localStorage.setItem(KEY, JSON.stringify(list))
}

export const registrationsApi = {
  list() {
    return read()
  },
  add(entry) {
    const list = read()
    const record = {
      id: `r_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
      createdAt: new Date().toISOString(),
      ...entry,
    }
    write([record, ...list])
    return record
  },
  remove(id) {
    write(read().filter((r) => r.id !== id))
  },
  clear() {
    write([])
  },
}
