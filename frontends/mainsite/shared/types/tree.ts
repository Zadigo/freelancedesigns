export type MainTree = {
  id: string
  name: string
  initials: string
  title: string
  years: string
  spouse: string
  isHeir: boolean
  children?: MainTree[]
}
