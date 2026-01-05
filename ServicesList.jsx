import ServiceItem from "./ServiceItem"

export default function ServicesList({ services }) {
  return (
    <ul className="list-group">
      {services.map(service => (
        <ServiceItem key={service.id} service={service} />
      ))}
    </ul>
  )
}
