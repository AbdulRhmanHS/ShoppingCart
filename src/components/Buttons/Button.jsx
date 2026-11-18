import styles from "./buttons.module.css";

export default function ButtonMain({
  type = "main",
  dataTestId,
  text,
  icon,
  fontSize = "0.875rem",
  borderRadius = "1rem",
  paddingBlock = "0.75rem",
  paddingInline = "1.5rem",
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
        paddingBlock: paddingBlock,
        paddingInline: paddingInline,
      }}
      onClick={clickAction}
    >
      {icon && <icon />}
      <span>{text}</span>
    </button>
  );
}
