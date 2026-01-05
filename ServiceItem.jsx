import { useServices } from "../context/ServicesContext"

export default function ServiceItem({ service }) {
  const { dispatch } = useServices()

  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <span>{service.title}</span>
      <div>
        <button
          className="btn btn-sm btn-warning me-2"
          onClick={() => dispatch({ type: "START_EDIT", payload: service })}
        >
          ویرایش
        </button>
        <button
          className="btn btn-sm btn-danger"
          onClick={() => dispatch({ type: "DELETE_SERVICE", payload: service.id })}
        >
          حذف
        </button>
      </div>
    </li>
  )
}
