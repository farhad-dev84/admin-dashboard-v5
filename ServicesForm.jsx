import { useEffect, useRef, useState } from "react"
import { useServices } from "../context/ServicesContext"

export default function ServicesForm() {
  const { state, dispatch } = useServices()
  const { editingService } = state
  const [title, setTitle] = useState("")
  const inputRef = useRef(null)

  useEffect(() => {
    if (editingService) {
      setTitle(editingService.title)
      inputRef.current.focus()
    }
  }, [editingService])

  function submitHandler(e) {
    e.preventDefault()
    if (!title.trim()) return

    if (editingService) {
      dispatch({
        type: "UPDATE_SERVICE",
        payload: { id: editingService.id, title },
      })
    } else {
      dispatch({
        type: "ADD_SERVICE",
        payload: { id: crypto.randomUUID(), title },
      })
    }
    setTitle("")
  }

  function cancelEdit() {
    dispatch({ type: "START_EDIT", payload: null })
    setTitle("")
  }

  return (
    <form onSubmit={submitHandler} className="mb-3">
      <div className="input-group">
        <input
          ref={inputRef}
          className="form-control"
          placeholder="نام سرویس"
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <button className={`btn ${editingService ? "btn-warning" : "btn-success"}`}>
          {editingService ? "ثبت ویرایش" : "افزودن"}
        </button>
        {editingService && (
          <button type="button" className="btn btn-secondary" onClick={cancelEdit}>
            انصراف
          </button>
        )}
      </div>
    </form>
  )
}
