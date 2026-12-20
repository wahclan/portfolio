import { useRef } from "react";
import { useDecode, useInView } from "../../lib/hooks";

// Screen readers get the real text; the scrambling copy is decorative.
const DecodeText = ({ text, className = "", duration = 900, as: Tag = "span" }) => {
  const ref = useRef(null);
  const inView = useInView(ref);
  const shown = useDecode(text, { duration, start: inView });
  return (
    <Tag ref={ref} className={className}>
      <span className='sr-only'>{text}</span>
      <span aria-hidden='true'>{shown}</span>
    </Tag>
  );
};

export default DecodeText;
