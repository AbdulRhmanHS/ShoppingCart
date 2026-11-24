import styles from "./buttons.module.css";

export default function ButtonMain({
  type = "main",
  dataTestId,
  text,
  icon: IconComponent,
  iconPlacement = "start",
  iconSize = 18,
  fontSize = "0.875rem",
  borderRadius = "1rem",
  paddingBlock = "0.75rem",
  paddingInline = "1.5rem",
  pointerEvents = "auto",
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
        flexDirection: iconPlacement === "end" ? "row-reverse" : "row",
        pointerEvents: pointerEvents,
      }}
      onClick={clickAction}
    >
      {IconComponent && <IconComponent size={iconSize} />}
      <span>{text}</span>
    </button>
  );
}
