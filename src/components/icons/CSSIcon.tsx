/* Css 3 by Garuda Technology
Source: https://www.svgrepo.com/svg/452185/css-3/
License: MIT — https://www.svgrepo.com/page/licensing/#MIT
Author/source link: https://github.com/garudatechnologydevelopers/sketch-icons
 Uploaded to: SVG Repo, www.svgrepo.com, Generator: SVG Repo Mixer Tools  */
import { JSX, SVGProps, useId } from "react";

export default function CSSIcon(
  props: JSX.IntrinsicAttributes & SVGProps<SVGSVGElement>,
) {
  const id = useId();
  return (
    <svg
      width={"30px"}
      height={"30px"}
      viewBox={"0 0 32 32"}
      fill={"none"}
      xmlns={"http://www.w3.org/2000/svg"}
      style={{ color: "rgb(0, 0, 0)" }}
      aria-hidden={"true"}
      focusable={"false"}
      {...props}
    >
      <g id={id + "-1"} strokeWidth={"0"} />
      <g id={id + "-2"} strokeLinecap={"round"} strokeLinejoin={"round"} />
      <g id={id + "-3"}>
        <path d={"M6 28L4 3H28L26 28L16 31L6 28Z"} fill={"#1172B8"} />
        <path d={"M26 5H16V29.5L24 27L26 5Z"} fill={"#33AADD"} />
        <path
          d={
            "M19.5 17.5H9.5L9 14L17 11.5H9L8.5 8.5H24L23.5 12L17 14.5H23L22 24L16 26L10 24L9.5 19H12.5L13 21.5L16 22.5L19 21.5L19.5 17.5Z"
          }
          fill={"white"}
        />
      </g>
    </svg>
  );
}
