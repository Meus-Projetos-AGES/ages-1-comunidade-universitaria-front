export const getFormDataByObject = (object: unknown) => {
  const fd = new FormData()

  Object.entries(object).forEach(([key, value]) => {
    if (value === null || value === undefined) return
    if (Array.isArray(value)) {
      value.forEach((v, i) => {
        fd.append(`${key}[${i}]`, v as string | File)
      })
      return
    }
    fd.append(key, value as string | File)
  })

  return fd
}
