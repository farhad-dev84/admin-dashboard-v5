import { useServices } from "../context/ServicesContext"
import useDebounce from "../hooks/useDebounce"
import ServicesForm from "../components/ServicesForm"
import ServicesList from "../components/ServicesList"

export default function Services() {
  const { state, dispatch } = useServices()
  const { services, search, filter } = state
  const debouncedSearch = useDebounce(search, 300)

  const filteredServices = services.filter(service => {
    const matchSearch = service.title.toLowerCase().includes(debouncedSearch.toLowerCase())
    if (filter === "long") return matchSearch && service.title.length > 10
    if (filter === "short") return matchSearch && service.title.length <= 10
    return matchSearch
  })

  return (
    <div className="container my-4">
      <h2>مدیریت سرویس‌ها</h2>

      <div className="row mb-3">
        <div className="col">
          <div className="card p-2 text-center">کل سرویس‌ها: {services.length}</div>
        </div>
        <div className="col">
          <div className="card p-2 text-center">نتایج جستجو: {filteredServices.length}</div>
        </div>
      </div>

      <input
        className="form-control mb-2"
        placeholder="جستجو..."
        value={search}
        onChange={e => dispatch({ type: "SET_SEARCH", payload: e.target.value })}
      />

      <select
        className="form-select mb-3"
        value={filter}
        onChange={e => dispatch({ type: "SET_FILTER", payload: e.target.value })}
      >
        <option value="all">همه</option>
        <option value="long">نام بلند</option>
        <option value="short">نام کوتاه</option>
      </select>

      <ServicesForm />
      {filteredServices.length === 0 ? <p>موردی یافت نشد</p> : <ServicesList services={filteredServices} />}
    </div>
  )
}
