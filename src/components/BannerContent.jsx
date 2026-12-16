
const BannerContent = ({title, content}) => {
  return (
    <div className="banner__content">
        <h2>{title}</h2>
        <p>{content}</p>
        <div className="buttons">
            <button>Play</button>
            <button>More Info</button>
        </div>
    </div>
  )
}

export default BannerContent