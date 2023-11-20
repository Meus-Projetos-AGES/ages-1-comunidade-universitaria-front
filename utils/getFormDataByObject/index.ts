export const getFormDataByObject = (object: unknown) => {
  const formData = new FormData()

  Object.entries(object).forEach((entry) => {
    formData.append(entry[0], entry[1] as string)
    console.log(entry[0], entry[1])
  })

  return formData
}
