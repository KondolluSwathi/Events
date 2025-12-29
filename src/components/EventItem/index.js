import './index.css'

const EventItem = props => {
  const {eventDetails, isActive, setActiveEventId} = props
  const {imageUrl, name, location, id} = eventDetails

  const onClickImage = () => {
    setActiveEventId(id)
  }

  const className = isActive ? 'event-image active' : 'event-image'

  return (
    <li className="event-item">
      <button type="button" className="event-button" onClick={onClickImage}>
        <img className={className} src={imageUrl} alt="event" />
      </button>
      <p className="name">{name}</p>
      <p className="location">{location}</p>
    </li>
  )
}

export default EventItem
