import { useState, useCallback } from 'react'

export const useList = (initialList = []) => {
  const [list, setList] = useState(initialList)

  const addItem = useCallback((item) => {
    setList((prev) => [...prev, item])
  }, [])

  const checkItem = useCallback((id) => {
    setList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, done: !item.done } : item
      )
    )
  }, [])

  const setItemName = useCallback((id, name) => {
    setList((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, name } : item
      )
    )
  }, [])

  const deleteItem = useCallback((id) => {
    setList((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return {
    list,
    addItem,
    checkItem,
    setItemName,
    deleteItem
  }
}