export default function ProductCard({ imageURL, title, description, price }) {
  return (
    imageURL && (
      <div>
        <img src={imageURL} alt={"palceholder text"} />
        <h3>{title}</h3>
        <p>{description}</p>
        <span>{price}</span>
      </div>
    )
  );
}
