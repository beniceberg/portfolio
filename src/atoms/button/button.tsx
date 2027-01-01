import React, { FunctionComponent, MouseEventHandler } from "react"
import classnames from "classnames"
import PropTypes from "prop-types"

import styles from "./button.module.css"

type ButtonPropType = {
  title: string
  color?: string
  transparant?: Boolean
  onClick: MouseEventHandler
  ariaExpanded?: boolean
  ariaControls?: string
}

const Button: FunctionComponent<ButtonPropType> = ({
  title,
  color = "black",
  transparant,
  onClick,
  ariaExpanded,
  ariaControls,
}) => (
  <button
    type="button"
    className={classnames(styles.button, styles[color], {
      [styles.transparant]: transparant,
    })}
    onClick={onClick}
    aria-expanded={ariaExpanded}
    aria-controls={ariaControls}
  >
    {title}
  </button>
)

Button.propTypes = {
  title: PropTypes.string.isRequired,
  color: PropTypes.string,
  transparant: PropTypes.bool,
  onClick: PropTypes.func.isRequired,
  ariaExpanded: PropTypes.bool,
  ariaControls: PropTypes.string,
}

Button.defaultProps = {
  color: "black",
  transparant: false,
}

export default Button
