const TAGS = {
  body: "p",
  h1: "h1",
  h2: "h2",
};

const VARIANTS_CLASS = {
  body: "m-0 text-neutral-text text-sm leading-[120%]",
  h1: "m-0 text-neutral-text text-4xl leading-[120%]",
  h2: "m-0 text-neutral-text text-2xl font-bold",
};

export const Typography = ({ variant, children }) => {
  const Component = TAGS[variant] || TAGS.body;
  const className = VARIANTS_CLASS[variant] || VARIANTS_CLASS.body;

  return <Component className={className}>{children}</Component>;
};
