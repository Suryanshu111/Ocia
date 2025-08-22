import type { SVGProps } from "react";

export function Logo(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 256 256"
      width="1em"
      height="1em"
      {...props}
    >
      <path fill="none" d="M0 0h256v256H0z" />
      <path
        fill="currentColor"
        d="M128 24a104 104 0 0 0-91.8 153.7 103.9 103.9 0 0 0 183.6 0A104 104 0 0 0 128 24Zm0 192a88 88 0 1 1 88-88 88.1 88.1 0 0 1-88 88Z"
      />
      <path
        fill="currentColor"
        d="M168 112a40 40 0 0 1-80 0 8 8 0 0 1 16 0 24 24 0 1 0 24-24 8 8 0 0 1 0-16 40 40 0 0 1 40 40Z"
      />
    </svg>
  );
}
