import { forwardRef, useState } from "react";
import {
  Pressable as RNPressable,
  type PressableProps,
  type View,
} from "react-native";

export const Pressable = forwardRef<View, PressableProps>(function Pressable(
  {
    style,
    children,
    onPressIn,
    onPressOut,
    onHoverIn,
    onHoverOut,
    ...props
  },
  ref,
) {
  const [pressed, setPressed] = useState(false);
  const [hovered, setHovered] = useState(false);
  const state = { pressed, hovered };

  return (
    <RNPressable
      {...props}
      ref={ref}
      cssInterop={false}
      onPressIn={(event) => {
        setPressed(true);
        onPressIn?.(event);
      }}
      onPressOut={(event) => {
        setPressed(false);
        onPressOut?.(event);
      }}
      onHoverIn={(event) => {
        setHovered(true);
        onHoverIn?.(event);
      }}
      onHoverOut={(event) => {
        setHovered(false);
        onHoverOut?.(event);
      }}
      style={typeof style === "function" ? style(state) : style}
    >
      {typeof children === "function" ? children(state) : children}
    </RNPressable>
  );
});
