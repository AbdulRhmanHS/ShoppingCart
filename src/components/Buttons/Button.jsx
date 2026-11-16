import styles from "./buttons.module.css";

export default function ButtonMain({
  type = "main",
  dataTestId,
  text,
  icon,
  fontSize = "0.875rem",
  borderRadius = "1rem",
  clickAction,
}) {
  return (
    <button
      data-testid={dataTestId}
      className={
        type === "main"
          ? styles.mainBtn
          : type === "secondary"
            ? styles.secondaryBtn
            : styles.tertiaryBtn
      }
      style={{
        fontSize: fontSize,
        borderRadius: borderRadius,
      }}
      onClick={clickAction}
    >
      {icon && <icon />}
      <span>{text}</span>
    </button>
  );
}
