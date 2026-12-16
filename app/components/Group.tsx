import styles from './Group.module.css'

/**
 * Drafted by Caliper from the Figma frame “Group 2” (version 2433667456200651924).
 * https://www.figma.com/design/hJiRX0eTmeRPRkXeXWiVot/?node-id=34-27
 * A starting point: check it against the design and finish it before it ships.
 */
export function Group() {
  return (
    <div className={styles.root}>
      <div className={styles["rectangle-6"]} aria-hidden="true" data-figma="Rectangle 6" />
      <div className={styles["ellipse-2"]} aria-hidden="true" data-figma="Ellipse 2" />
      <p className={styles["up45-abcd"]}>{"UP45ABCD"}</p>
      <p className={styles["shahid-ayan"]}>{"Shahid Ayan"}</p>
      <p className={styles["pick-up"]}>{"Pick-up"}</p>
      <p className={styles.tolichowki}>{"Tolichowki"}</p>
      <p className={styles.destination}>{"Destination"}</p>
      <p className={styles.mughalpura}>{"Mughalpura"}</p>
      <div className={styles.vector} aria-hidden="true" data-figma="Vector" />
      <div className={styles["rectangle-7"]} aria-hidden="true" data-figma="Rectangle 7" />
      <p className={styles.rate}>{"RATE"}</p>
    </div>
  )
}
