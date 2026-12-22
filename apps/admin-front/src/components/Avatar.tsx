import "./Avatar.scss";

interface Props {
  name: string;
}

export function Avatar({ name }: Props) {
  const initial = name.substring(0, 1);

  return <div className="avatar">{initial}</div>;
}
