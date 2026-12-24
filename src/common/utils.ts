export const result = (code: number, message: string, data: any = null) => {
  const obj: any = {}
  obj['code'] = code
  obj['message'] = message
  if (data) {
    obj['data'] = data
  }
  return obj
}
